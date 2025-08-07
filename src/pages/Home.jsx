import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import fetchListings from "../utils/fetchListings";

function Home() {
  const navigate = useNavigate();
  const [recentListings, setRecentListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRecent = async () => {
      const data = await fetchListings();
      setRecentListings(data.slice(0, 3)); // Only show 3 most recent
      setLoading(false);
    };

    loadRecent();
  }, []);

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Welcome to Redbird Market 🛒</h1>
      <h2>Recently Posted</h2>
      {loading ? (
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

const buttonStyle = {
  margin: "0 10px",
  padding: "10px 20px",
  fontSize: "16px",
  borderRadius: "6px",
  border: "none",
  backgroundColor: "#007BFF",
  color: "white",
  cursor: "pointer"
};

export default Home;
