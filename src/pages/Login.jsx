
import React, { useState, useRef, useEffect } from "react";
import { auth, db } from "../services/firebase";
import { signInWithEmailAndPassword, signOut, sendEmailVerification } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from "firebase/firestore";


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
    
    try {
      setLoggingIn(true);
      setErrorMsg("");
      
      if (!email.endsWith("@ilstu.edu")) {
        setErrorMsg("Only ISU emails are allowed.");
        return;
      }

      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      if (!user.emailVerified) {
        setUnverifiedUser(user);
        setErrorMsg("Please verify your email before logging in.");
        await signOut(auth);
        navigate("/login");
        return;
      }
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
        try {
          const userData = {
            name: user.displayName || user.email.split('@')[0],
            email: user.email,
            joinedAt: serverTimestamp(),
            lastLogin: serverTimestamp(),
            profilePic: user.photoURL || ""
          };
          await setDoc(userRef, userData);
        } catch (createError) {
          throw createError;
        }
      } else {
        await updateDoc(userRef, {
          lastLogin: serverTimestamp()
        });
      }

      // Fallback: if route guards don't redirect within 2 seconds, force navigation
      setTimeout(() => {
        if (window.location.pathname === '/login') {
          navigate("/market");
        }
      }, 2000);

    } catch (error) {
      const now = Date.now();
      let msg = error?.message || "Login failed.";
      const code = error?.code || "";
      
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
