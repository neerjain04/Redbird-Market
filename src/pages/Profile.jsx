
// Profile.jsx
// Displays the current user's profile information and allows navigation to edit profile.

import React, { useEffect, useState } from "react";
import { auth, db } from "../services/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function Profile() {
  // State for user profile data
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  // Fetch user profile info on mount and poll for updates
  useEffect(() => {
    const load = async () => {
      const user = auth.currentUser;
      if (!user) return navigate("/login");
      const snap = await getDoc(doc(db, "users", user.uid));
      if (snap.exists()) setUserData(snap.data());
      else setUserData({ name: user.displayName || "New User", email: user.email });
    };
    load();
    // Poll for profile updates every 3 seconds
    const interval = setInterval(load, 3000);
    return () => clearInterval(interval);
  }, [navigate]);

  if (!userData) return <p style={{ textAlign: "center" }}>Loading...</p>;

  // Render user profile card
  return (
    <div style={wrap}>
      <div style={card}>
        <img
          src={userData.profilePic || "/default-avatar.png"}
          alt="profile"
          style={avatar}
        />
        <h2 style={{ margin: "10px 0 4px" }}>{userData.name}</h2>
        <p style={{ margin: 0, color: "#555" }}>{userData.email}</p>
        {userData.joinedAt?.toDate && (
          <small style={{ margin: 10, color: "#777" }}>
            Joined: {userData.joinedAt.toDate().toLocaleDateString()}
          </small>
        )}
        <button style={btn} onClick={() => navigate("/edit-profile")}>Edit Profile</button>
      </div>
    </div>
  );
}

// Inline styles for profile card
const wrap = { display: "flex", justifyContent: "center", padding: "2rem" };
const card = { border: "1px solid #ddd", borderRadius: 8, padding: 20, maxWidth: 420, textAlign: "center" };
const avatar = { width: 96, height: 96, borderRadius: "50%", objectFit: "cover" };
const btn = { marginTop: 16, padding: "10px 16px", border: "none", background: "#990000", color: "#fff", borderRadius: 6, cursor: "pointer" };

export default Profile;
