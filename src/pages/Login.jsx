
import React, { useState, useRef, useEffect } from "react";
import { auth, db } from "../services/firebase";
import { signInWithEmailAndPassword, signOut, sendEmailVerification } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from "firebase/firestore";

console.log("🔧 Login component - Firebase Auth instance:", auth.app.options.projectId);
async function safeGetDoc(ref, retries = 2) {
  for (let i = 0; i <= retries; i++) {
    try {
      return await getDoc(ref);
    } catch (e) {
      const transient = (e.code === 'unavailable') || (e.message || '').includes('offline');
      if (!transient || i === retries) throw e;
      await new Promise(r => setTimeout(r, 400 * (i + 1)));
    }
  }
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [unverifiedUser, setUnverifiedUser] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [cooldown, setCooldown] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const lastErrorRef = useRef(0);
  const navigate = useNavigate();

  useEffect(() => {
    // Remove automatic redirect - let App.js handle routing based on auth state
  }, [navigate]);
  const handleLogin = async () => {
    if (loggingIn) return; // Prevent double submission
    
    console.log("🔑 Login attempt started", { email, passwordLength: password.length });
    try {
      setLoggingIn(true);
      setErrorMsg("");
      
      if (!email.endsWith("@ilstu.edu")) {
        console.log("❌ Email validation failed:", email);
        setErrorMsg("Only ISU emails are allowed.");
        return;
      }

      console.log("🔐 Attempting Firebase auth...");
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      console.log("✅ Firebase auth successful:", { uid: user.uid, email: user.email, verified: user.emailVerified });

      if (!user.emailVerified) {
        console.log("📧 Email not verified, signing out");
        setUnverifiedUser(user);
        setErrorMsg("Please verify your email before logging in.");
        await signOut(auth);
        navigate("/login");
        return;
      }
      
      console.log("📄 Fetching user profile...");
      const userRef = doc(db, "users", user.uid);
      let userSnap = null;
      if (navigator.onLine !== false) {
        try {
          userSnap = await safeGetDoc(userRef);
        } catch (e) {
          // Profile fetch failed, continue without profile doc
        }
      }

      if (!userSnap || !userSnap.exists()) {
        console.log("👤 Creating new user profile...");
        try {
          const userData = {
            name: user.displayName || user.email.split('@')[0], // Fallback to email username
            email: user.email,
            joinedAt: serverTimestamp(),
            lastLogin: serverTimestamp(),
            profilePic: user.photoURL || ""
          };
          console.log("📝 User data to create:", userData);
          await setDoc(userRef, userData);
          console.log("✅ User profile created successfully");
        } catch (createError) {
          console.error("❌ Failed to create user profile:", createError);
          throw createError; // Re-throw to trigger the main catch block
        }
      } else {
        console.log("👤 Updating existing user profile...");
        await updateDoc(userRef, {
          lastLogin: serverTimestamp()
        });
        console.log("✅ User profile updated");
      }

      console.log("🚀 Navigating to market...");
      // Navigate to market after successful login
      // Don't navigate immediately - let the route guards handle it
      // The login route will automatically redirect to /market when isVerified becomes true
      console.log("✅ Login complete - waiting for auth state to update and trigger redirect");
      
      // Fallback: if route guards don't redirect within 2 seconds, force navigation
      setTimeout(() => {
        console.log("🔍 Checking auth state after 2 seconds:");
        console.log("  - auth.currentUser:", auth.currentUser ? {
          uid: auth.currentUser.uid,
          email: auth.currentUser.email, 
          emailVerified: auth.currentUser.emailVerified
        } : "null");
        console.log("  - Current path:", window.location.pathname);
        
        if (window.location.pathname === '/login') {
          console.log("🔄 Route guards didn't redirect, forcing navigation to market");
          navigate("/market");
        }
      }, 2000);

    } catch (error) {
      console.error("❌ Login failed:", error);
      const now = Date.now();
      let msg = error?.message || "Login failed.";
      const code = error?.code || "";
      
      console.log("Error details:", { code, message: msg, stack: error?.stack });
      
      if (msg.includes("client is offline") || code === "unavailable" || code === "auth/network-request-failed") {
        msg = "Network issue reaching the database. Check your connection, disable aggressive ad/privacy blocking (Brave Shields), or try again.";
      } else if (code === 'permission-denied') {
        msg = "Permission denied while fetching profile. Try logging out and back in.";
      } else if (code === 'auth/wrong-password') {
        msg = "Incorrect password. Please try again.";
      } else if (code === 'auth/user-not-found') {
        msg = "No account found with this email. Please sign up first.";
      } else if (code === 'auth/invalid-email') {
        msg = "Invalid email format.";
      } else if (code === 'auth/too-many-requests') {
        msg = "Too many failed attempts. Please try again later.";
      }
      
      if (now - lastErrorRef.current > 3000) {
        setErrorMsg(msg);
        lastErrorRef.current = now;
      }
    } finally {
      setLoggingIn(false);
    }
  };

  const resendVerification = async () => {
    if (!unverifiedUser || cooldown) return;

    try {
      await sendEmailVerification(unverifiedUser);
      alert("Verification email sent! Please check your inbox.");
      setCooldown(true);
      setTimeout(() => setCooldown(false), 60000);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Login</h1>
      <input
        type="email"
        placeholder="ISU Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      /><br /><br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /><br /><br />
      <button 
        onClick={handleLogin} 
        disabled={loggingIn}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: loggingIn ? '#ccc' : '#990000',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: loggingIn ? 'not-allowed' : 'pointer'
        }}
      >
        {loggingIn ? 'Logging in...' : 'Login'}
      </button>
      {errorMsg && (
        <div style={{ marginTop: 16, color: '#d50032', fontWeight: 500, maxWidth: 420, marginInline: 'auto' }}>
          {errorMsg}
          {navigator.onLine === false && (
            <div style={{ fontSize: 12, marginTop: 4 }}>Browser reports you are offline.</div>
          )}
        </div>
      )}

      {unverifiedUser && (
        <div style={{ marginTop: "15px" }}>
          <p style={{ color: "red" }}>Your email is not verified.</p>
          <p style={{ fontSize: "12px", color: "gray" }}>
            The verification email may take a few minutes. Please check your spam folder.
          </p>
          <button onClick={resendVerification} disabled={cooldown}>
            {cooldown ? "Please wait..." : "Resend Verification Email"}
          </button>
        </div>
      )}

      <p>
        Don’t have an account?{" "}
        <span
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate("/signup")}
        >
          Create new account
        </span>
      </p>
    </div>
  );
}

export default Login;
