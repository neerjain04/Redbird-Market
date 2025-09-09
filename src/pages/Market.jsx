// src/pages/Market.jsx

import React, { useEffect, useState } from "react";
import fetchListings from "../utils/fetchListings";
import { db } from "../services/firebase";
import { doc, getDoc } from "firebase/firestore";
import ListingCard from "../components/ListingCard";

function Market() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sellerInfo, setSellerInfo] = useState({});

  useEffect(() => {
    const loadListings = async () => {
      const data = await fetchListings();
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
            <ListingCard key={listing.id} listing={{...listing, seller: sellerInfo[listing.createdBy]}} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Market;
