
// Login.jsx
// Handles user login, email verification, and user document creation in Firestore.

import React, { useState } from "react";
import { auth, db } from "../services/firebase";
import { signInWithEmailAndPassword, signOut, sendEmailVerification } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from "firebase/firestore";

function Login() {
  // State for email, password, unverified user, and resend cooldown
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [unverifiedUser, setUnverifiedUser] = useState(null);
  const [cooldown, setCooldown] = useState(false);
  const navigate = useNavigate();

  // Handle login and user verification
  const handleLogin = async () => {
    try {
      // Only allow ISU emails
      if (!email.endsWith("@ilstu.edu")) {
        alert("Only ISU emails are allowed.");
        return;
      }

      // Sign in with Firebase Auth
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Require email verification
      if (!user.emailVerified) {
        setUnverifiedUser(user);
        alert("Please verify your email before logging in.");
        await signOut(auth);
        navigate("/login");
        return;
      }

      // Create or update user document in Firestore
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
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

      alert(`Welcome, ${user.email}`);
      navigate("/market");

    } catch (error) {
      console.error("Firestore/Login Error:", error);
      alert(error.message);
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
      <button onClick={handleLogin}>Login</button>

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
