
// Home.jsx
// Displays a welcome message, user profile summary, and the three most recent listings.

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../services/firebase";
import { doc, getDoc } from "firebase/firestore";
import fetchListings from "../utils/fetchListings";

function Home() {
  const navigate = useNavigate();
  const [recentListings, setRecentListings] = useState([]); // Most recent listings
  const [userData, setUserData] = useState(null);           // Current user profile
  const [loadingListings, setLoadingListings] = useState(true);
  const [loadingProfile, setLoadingProfile] = useState(true);

  // Fetch the three most recent listings on mount
  useEffect(() => {
    const loadRecent = async () => {
      const data = await fetchListings();
      setRecentListings(data.slice(0, 3));
      setLoadingListings(false);
    };
    loadRecent();
  }, []);

  // Fetch current user profile info on mount
  useEffect(() => {
    const fetchProfile = async () => {
      const user = auth.currentUser;
      if (user) {
        const userRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
          setUserData(docSnap.data());
        }
      }
      setLoadingProfile(false);
    };
    fetchProfile();
  }, []);

  // Render welcome, profile, and recent listings
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Welcome to Redbird Market</h1>

      {/* Show user profile summary if logged in */}
      {!loadingProfile && userData && (
        <div style={{
          margin: "30px auto",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "20px",
          maxWidth: "400px"
        }}>
          <img
            src={userData.profilePic || "/default-avatar.png"}
            alt="Profile"
            style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover" }}
          />
          <h2>{userData.name}</h2>
          <p>{userData.email}</p>
        </div>
      )}

      {/* Show three most recent listings */}
      <h2 style={{ marginTop: "2rem" }}>Recently Posted</h2>
      {loadingListings ? (
        <p>Loading...</p>
      ) : recentListings.length === 0 ? (
        <p>No listings yet.</p>
      ) : (
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
          {recentListings.map((listing) => (
            <div
              key={listing.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "10px",
                margin: "10px",
                width: "200px",
                textAlign: "left"
              }}
            >
              <h3>{listing.title}</h3>
              <p>{listing.description}</p>
              <strong>${listing.price}</strong>
              <br />
              <small>Category: {listing.category}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
