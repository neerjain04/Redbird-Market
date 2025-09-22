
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


  // Modern, spacious profile card
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh", background: "#f9f6f7" }}>
      <div style={{
        width: 520,
        maxWidth: "96vw",
        background: "#fff",
        borderRadius: 20,
        boxShadow: "0 4px 32px rgba(213,0,50,0.10)",
        padding: "40px 36px 32px 36px",
        textAlign: "center",
        border: "2px solid #d50032"
      }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <img
            src={userData.profilePic || "/default-avatar.png"}
            alt="profile"
            style={{ width: 120, height: 120, borderRadius: "50%", objectFit: "cover", border: "3px solid #d50032", marginBottom: 18, background: "#fafafa" }}
          />
          <h2 style={{ margin: "0 0 8px 0", fontWeight: 700, fontSize: 28, color: "#d50032" }}>{userData.name}</h2>
          <p style={{ margin: 0, color: "#444", fontSize: 17 }}>{userData.email}</p>
          {userData.joinedAt?.toDate && (
            <small style={{ margin: 12, color: "#777", fontSize: 15 }}>
              Joined: {userData.joinedAt.toDate().toLocaleDateString()}
            </small>
          )}
          <button
            style={{
              marginTop: 24,
              padding: "12px 28px",
              border: "none",
              background: "#d50032",
              color: "#fff",
              borderRadius: 8,
              fontWeight: 700,
              fontSize: 18,
              cursor: "pointer",
              letterSpacing: 1,
              boxShadow: "0 2px 8px rgba(213,0,50,0.08)"
            }}
            onClick={() => navigate("/edit-profile")}
          >
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
