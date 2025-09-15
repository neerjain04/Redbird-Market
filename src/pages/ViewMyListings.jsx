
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

      const listings = await fetchListings({ createdBy: user.uid });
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
            <div key={listing.id} style={{ position: "relative" }}>
              <ListingCard listing={listing} />
              <div style={{ position: "absolute", top: 10, right: 10, zIndex: 2 }}>
                {/* Edit button navigates to the edit page for this listing */}
                <button onClick={e => { e.stopPropagation(); navigate(`/edit-listing/${listing.id}`); }}>Edit</button>{" "}
                {/* Delete button removes the listing */}
                <button onClick={e => { e.stopPropagation(); handleDelete(listing.id); }} style={{ color: "red" }}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewMyListings;
