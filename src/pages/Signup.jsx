
// Signup.jsx
// Handles user registration, validation, and email verification for new accounts.

import React, { useState, useEffect } from "react";
import { auth } from "../services/firebase";
import { createUserWithEmailAndPassword, sendEmailVerification, signOut, updateProfile } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function Signup() {
  // State for form fields
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  // If already logged in (should be rare if email unverified), redirect away
  useEffect(() => {
    const u = auth.currentUser;
    if (u && u.emailVerified) {
      navigate('/market');
    }
  }, [navigate]);

  // Handle signup and validation
  const handleSignup = async () => {
    // Only allow ISU emails
    if (!email.endsWith("@ilstu.edu")) {
      alert("Only ISU emails are allowed.");
      return;
    }
    // Passwords must match
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    // Password must be at least 8 characters and contain a number
    if (password.length < 8 || !/\d/.test(password)) {
      alert("Password must be at least 8 characters and contain a number.");
      return;
    }

    try {
      // Create the account in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, {
        displayName: `${firstName} ${lastName}`
      });

      // Send verification email with actionCodeSettings
      const actionCodeSettings = {
        url: "https://redbird-market.web.app/login",
        handleCodeInApp: true,
      };
      await sendEmailVerification(userCredential.user, actionCodeSettings);

      // Immediately sign the user out so they can't log in without verifying
      await signOut(auth);

      // Redirect back to login
      navigate("/login");

      alert(
        "Account created successfully! Please check your email for a verification link before logging in."
      );
    } catch (error) {
      alert(error.message);
    }
  };

  // Render signup form
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Create Account</h1>
      <input
        type="text"
        placeholder="First Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        style={{ marginRight: "10px", maxWidth: "180px" }}
      />
      <input
        type="text"
        placeholder="Last Name"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
        style={{ marginLeft: "10px", maxWidth: "180px" }}
      /><br /><br />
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
      <input
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      /><br /><br />
      <button onClick={handleSignup}>Sign Up</button>
      <p
        style={{ cursor: "pointer", color: "blue" }}
        onClick={() => navigate("/login")}
      >
        Logging in?
      </p>
    </div>
  );
}

export default Signup;
