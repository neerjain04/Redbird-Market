
// ViewMyListings.jsx
// Displays all listings created by the currently logged-in user.
// Allows editing or deleting each listing.

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../services/firebase";
import fetchListings from "../utils/fetchListings";
import ListingCard from "../components/ListingCard";
import ListingFilters from "../components/ListingFilters";
import { deleteDoc, doc } from "firebase/firestore";

function ViewMyListings() {
  const [myListings, setMyListings] = useState([]); // User's listings
  const [loading, setLoading] = useState(true);    // Loading state
  const [filters, setFilters] = useState({ category: "", minPrice: "", maxPrice: "" });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [allListings, setAllListings] = useState([]); // For client-side search
  const navigate = useNavigate();

  // Map sort option to Firestore orderBy/orderDir
  const getSortParams = () => {
    switch (sort) {
      case "priceLow":
        return { orderBy: "price", orderDir: "asc" };
      case "priceHigh":
        return { orderBy: "price", orderDir: "desc" };
      case "newest":
      default:
        return { orderBy: "createdAt", orderDir: "desc" };
    }
  };

  // Fetch all listings created by the current user, with filters/sort
  useEffect(() => {
    const loadMyListings = async () => {
      const user = auth.currentUser;
      if (!user) {
        alert("You must be logged in to view your listings.");
        return navigate("/login");
      }
      const sortParams = getSortParams();
      // Fetch only listings created by the current user, with filters
      const listings = await fetchListings({
        userId: user.uid,
        category: filters.category || null,
        minPrice: filters.minPrice ? Number(filters.minPrice) : null,
        maxPrice: filters.maxPrice ? Number(filters.maxPrice) : null,
        ...sortParams,
      });
      setMyListings(listings);
      setAllListings(listings);
      setLoading(false);
    };
    loadMyListings();
  }, [navigate, filters, sort]);

  // Filter listings by search (title only, case-insensitive)
  const filteredListings = search
    ? allListings.filter((l) =>
        l.title && l.title.toLowerCase().includes(search.toLowerCase())
      )
    : myListings;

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

  // Render user's listings with edit and delete options, plus filters/search/sort
  return (
    <div style={{ padding: "2rem" }}>
  <h1 style={{ color: '#d50032', fontWeight: 700, fontSize: 36, marginBottom: 24, textAlign: 'center' }}>Your Listings</h1>
      <ListingFilters
        filters={filters}
        setFilters={setFilters}
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
        showSearch={true}
        showSort={true}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center', width: '100%' }}>
      {filteredListings.length === 0 ? (
        <div style={{ color: '#888', fontSize: 20, marginTop: 40 }}>No listings found.</div>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
          {filteredListings.map((listing) => (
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
    </div>
  );
      
}

export default ViewMyListings;
