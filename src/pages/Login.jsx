import React, { useState } from "react";
import { auth, db } from "../services/firebase";
import { signInWithEmailAndPassword, signOut, sendEmailVerification } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from "firebase/firestore";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [unverifiedUser, setUnverifiedUser] = useState(null);
  const [cooldown, setCooldown] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      if (!email.endsWith("@ilstu.edu")) {
        alert("Only ISU emails are allowed.");
        return;
      }

      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      if (!user.emailVerified) {
        setUnverifiedUser(user);
        alert("Please verify your email before logging in.");
        await signOut(auth);
        navigate("/login");
        return;
      }

      console.log("Auth ready, running Firestore query...");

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
        console.log("New user created:", user.email);
      } else {
        await updateDoc(userRef, {
          lastLogin: serverTimestamp()
        });
        console.log("Updated last login for:", user.email);
      }

      alert(`Welcome, ${user.email}`);
      navigate("/market");

    } catch (error) {
      console.error("Firestore/Login Error:", error);
      alert(error.message);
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
      <button onClick={handleLogin}>Login</button>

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
