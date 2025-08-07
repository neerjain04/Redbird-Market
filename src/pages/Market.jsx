// src/pages/Market.jsx
import React, { useEffect, useState } from "react";
import fetchListings from "../utils/fetchListings";

function Market() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadListings = async () => {
      const data = await fetchListings(); // Fetch ALL listings
      setListings(data);
      setLoading(false);
    };

    loadListings();
  }, []);

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Marketplace</h1>

      {loading ? (
        <p>Loading listings...</p>
      ) : listings.length === 0 ? (
        <p>No listings found.</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
          {listings.map((listing) => (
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
              <p><strong>${listing.price}</strong></p>
              <small>Category: {listing.category}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Market;
