// src/pages/Market.jsx
import React, { useEffect, useState } from "react";
import fetchListings from "../utils/fetchListings";
import { db } from "../services/firebase";
import { doc, getDoc } from "firebase/firestore";

function Market() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sellerInfo, setSellerInfo] = useState({});

  useEffect(() => {
    const loadListings = async () => {
      const data = await fetchListings(); // Fetch ALL listings
      setListings(data);
      // Fetch seller info for each listing
      const info = {};
      await Promise.all(
        data.map(async (listing) => {
          if (listing.createdBy && !info[listing.createdBy]) {
            try {
              const snap = await getDoc(doc(db, "users", listing.createdBy));
              if (snap.exists()) {
                info[listing.createdBy] = snap.data();
              }
            } catch {}
          }
        })
      );
      setSellerInfo(info);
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
              <div style={{ marginTop: 8, fontSize: 13, color: '#555' }}>
                {sellerInfo[listing.createdBy] ? (
                  <>
                    <div>Seller: <strong>{sellerInfo[listing.createdBy].name || 'Unknown'}</strong></div>
                    <div style={{ fontSize: 12 }}>{sellerInfo[listing.createdBy].email}</div>
                  </>
                ) : (
                  <div>Seller: ...</div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Market;
