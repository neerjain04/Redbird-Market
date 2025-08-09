import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../services/firebase";
import { doc, getDoc } from "firebase/firestore";
import fetchListings from "../utils/fetchListings";

function Home() {
  const navigate = useNavigate();
  const [recentListings, setRecentListings] = useState([]);
  const [userData, setUserData] = useState(null);
  const [loadingListings, setLoadingListings] = useState(true);
  const [loadingProfile, setLoadingProfile] = useState(true);

  // Fetch recent listings
  useEffect(() => {
    const loadRecent = async () => {
      const data = await fetchListings();
      setRecentListings(data.slice(0, 3)); // Only show 3 most recent
      setLoadingListings(false);
    };

    loadRecent();
  }, []);

  // Fetch profile info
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

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Welcome to Redbird Market 🛒</h1>

      {/* Profile Section */}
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

      {/* Recent Listings Section */}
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
