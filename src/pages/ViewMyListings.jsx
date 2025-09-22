
// ViewMyListings.jsx
// Displays all listings created by the currently logged-in user.
// Allows editing or deleting each listing.

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../services/firebase";
import fetchListings from "../utils/fetchListings";
import ListingCard from "../components/ListingCard";
import { deleteDoc, doc } from "firebase/firestore";

function ViewMyListings() {
  const [myListings, setMyListings] = useState([]); // User's listings
  const [loading, setLoading] = useState(true);    // Loading state
  const navigate = useNavigate();

  // Fetch all listings created by the current user
  useEffect(() => {
    const loadMyListings = async () => {
      const user = auth.currentUser;
      if (!user) {
        alert("You must be logged in to view your listings.");
        return navigate("/login");
      }

  // Fetch only listings created by the current user
  const listings = await fetchListings({ userId: user.uid });
  setMyListings(listings);
  setLoading(false);
    };
    loadMyListings();
  }, [navigate]);

  // Delete a listing by ID
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this listing?")) {
      try {
        await deleteDoc(doc(db, "listings", id));
        setMyListings((prev) => prev.filter((listing) => listing.id !== id));
      } catch (error) {
        console.error("Error deleting listing:", error);
        alert("Failed to delete listing.");
      }
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading your listings...</p>;

  // Render user's listings with edit and delete options
  return (
    <div style={{ padding: "2rem" }}>
      <h2>Your Listings</h2>
      {myListings.length === 0 ? (
        <p>No listings found.</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
          {myListings.map((listing) => (
            <div key={listing.id} style={{ marginBottom: 32, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <ListingCard listing={listing} />
              <div style={{
                display: "flex",
                gap: 16,
                marginTop: 10,
                justifyContent: "center"
              }}>
                <button
                  onClick={e => { e.stopPropagation(); navigate(`/edit-listing/${listing.id}`); }}
                  style={{
                    background: "#d50032",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    padding: "7px 18px",
                    fontWeight: 600,
                    fontSize: 15,
                    boxShadow: "0 2px 8px rgba(213,0,50,0.08)",
                    cursor: "pointer",
                    transition: "background 0.2s",
                  }}
                  onMouseOver={e => e.currentTarget.style.background = '#b71c1c'}
                  onMouseOut={e => e.currentTarget.style.background = '#d50032'}
                >
                  Edit
                </button>
                <button
                  onClick={e => { e.stopPropagation(); handleDelete(listing.id); }}
                  style={{
                    background: "#fff",
                    color: "#d50032",
                    border: "2px solid #d50032",
                    borderRadius: 6,
                    padding: "7px 18px",
                    fontWeight: 600,
                    fontSize: 15,
                    boxShadow: "0 2px 8px rgba(213,0,50,0.08)",
                    cursor: "pointer",
                    transition: "background 0.2s, color 0.2s",
                  }}
                  onMouseOver={e => { e.currentTarget.style.background = '#d50032'; e.currentTarget.style.color = '#fff'; }}
                  onMouseOut={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#d50032'; }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewMyListings;
