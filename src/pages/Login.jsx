
// Login.jsx
// Handles user login, email verification, and user document creation in Firestore.

import React, { useState, useRef, useEffect } from "react";
import { auth, db } from "../services/firebase";
import { signInWithEmailAndPassword, signOut, sendEmailVerification } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from "firebase/firestore";

// Helper: retry Firestore getDoc for transient offline/unavailable errors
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
  // State for email, password, unverified user, and resend cooldown
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [unverifiedUser, setUnverifiedUser] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const lastErrorRef = useRef(0);
  const navigate = useNavigate();
  // Redirect authenticated & verified users away from login
  useEffect(() => {
    if (auth.currentUser && auth.currentUser.emailVerified) {
      navigate('/market');
    }
  }, [navigate]);
  const [cooldown, setCooldown] = useState(false);
  // navigate already defined above

  // Handle login and user verification
  const handleLogin = async () => {
    try {
      setErrorMsg("");
      // Only allow ISU emails
      if (!email.endsWith("@ilstu.edu")) {
        setErrorMsg("Only ISU emails are allowed.");
        return;
      }

      // Sign in with Firebase Auth
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Require email verification
      if (!user.emailVerified) {
        setUnverifiedUser(user);
        setErrorMsg("Please verify your email before logging in.");
        await signOut(auth);
        navigate("/login");
        return;
      }

      // Create or update user document in Firestore
      const userRef = doc(db, "users", user.uid);
      let userSnap = null;
      if (navigator.onLine !== false) {
        try {
          userSnap = await safeGetDoc(userRef);
        } catch (e) {
          console.warn('Profile fetch failed, continuing without profile doc.', e);
        }
      }

      if (!userSnap || !userSnap.exists()) {
        await setDoc(userRef, {
          name: user.displayName,
          email: user.email,
          joinedAt: serverTimestamp(),
          lastLogin: serverTimestamp(),
          profilePic: user.photoURL || ""
        });
      } else {
        await updateDoc(userRef, {
          lastLogin: serverTimestamp()
        });
      }

      navigate("/market");

    } catch (error) {
      console.error("Firestore/Login Error:", error);
      const now = Date.now();
      // Friendly mapping
      let msg = error?.message || "Login failed.";
      const code = error?.code || "";
      if (msg.includes("client is offline") || code === "unavailable" || code === "auth/network-request-failed") {
        msg = "Network issue reaching the database. Check your connection, disable aggressive ad/privacy blocking (Brave Shields), or try again.";
      } else if (code === 'permission-denied') {
        msg = "Permission denied while fetching profile. Try logging out and back in.";
      }
      // Debounce duplicate identical errors within 3s
      if (now - lastErrorRef.current > 3000) {
        setErrorMsg(msg);
        lastErrorRef.current = now;
      }
    }
  };

  // Resend email verification to unverified users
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

  // Render login form and verification prompts
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>SAMPLEEEELogin</h1>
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
      <button onClick={handleLogin}>Login</button>
      {errorMsg && (
        <div style={{ marginTop: 16, color: '#d50032', fontWeight: 500, maxWidth: 420, marginInline: 'auto' }}>
          {errorMsg}
          {navigator.onLine === false && (
            <div style={{ fontSize: 12, marginTop: 4 }}>Browser reports you are offline.</div>
          )}
        </div>
      )}

      {/* Show verification prompt if user is unverified */}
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
