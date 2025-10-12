
// ViewMyListings.jsx
// Displays all listings created by the currently logged-in user.
// Allows editing or deleting each listing.

import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../services/firebase";
import fetchListings from "../utils/fetchListings";
import ListingCard from "../components/ListingCard";
import ListingFilters from "../components/ListingFilters";
import { deleteDoc, doc } from "firebase/firestore";
import { COLORS, LAYOUT, TYPOGRAPHY, BUTTON_STYLES, PAGE_STYLES, LOADING_STYLES } from "../constants";

function ViewMyListings() {
  const [myListings, setMyListings] = useState([]); // User's listings
  const [loading, setLoading] = useState(true);    // Loading state
  const [filters, setFilters] = useState({ category: "", minPrice: "", maxPrice: "" });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [allListings, setAllListings] = useState([]); // For client-side search
  const navigate = useNavigate();

  // Map sort option to Firestore orderBy/orderDir
  const sortParams = useMemo(() => {
    switch (sort) {
      case "priceLow":
        return { orderBy: "price", orderDir: "asc" };
      case "priceHigh":
        return { orderBy: "price", orderDir: "desc" };
      case "newest":
      default:
        return { orderBy: "createdAt", orderDir: "desc" };
    }
  }, [sort]);

  // Fetch all listings created by the current user, with filters/sort
  useEffect(() => {
    const loadMyListings = async () => {
      const user = auth.currentUser;
      if (!user) {
        alert("You must be logged in to view your listings.");
        return navigate("/login");
      }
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
  }, [navigate, filters, sortParams]);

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
        alert("Failed to delete listing.");
      }
    }
  };

  if (loading) return (
    <div style={LOADING_STYLES.container}>
      <div style={LOADING_STYLES.spinner}></div>
      <div style={LOADING_STYLES.text}>Loading your listings...</div>
    </div>
  );

  // Render user's listings with edit and delete options, plus filters/search/sort
  return (
    <div style={PAGE_STYLES.container}>
      <div style={PAGE_STYLES.header}>
        <h1 style={TYPOGRAPHY.heading1}>Your Listings</h1>
      </div>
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
      <div style={PAGE_STYLES.content}>
        {filteredListings.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: LAYOUT.spacing.xxxl,
            color: COLORS.text.secondary,
            fontSize: '18px'
          }}>
            No listings found. Create your first listing to get started!
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: LAYOUT.spacing.xl,
            marginTop: LAYOUT.spacing.lg
          }}>
            {filteredListings.map((listing) => (
              <div key={listing.id} style={{
                display: 'flex',
                flexDirection: 'column',
                gap: LAYOUT.spacing.md
              }}>
                <ListingCard listing={listing} />
                <div style={{
                  display: 'flex',
                  gap: LAYOUT.spacing.md,
                  justifyContent: 'center'
                }}>
                  <button
                    onClick={e => { e.stopPropagation(); navigate(`/edit-listing/${listing.id}`); }}
                    style={{
                      ...BUTTON_STYLES.primary,
                      padding: '8px 20px',
                      fontSize: '14px'
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={e => { e.stopPropagation(); handleDelete(listing.id); }}
                    style={{
                      ...BUTTON_STYLES.secondary,
                      padding: '8px 20px',
                      fontSize: '14px'
                    }}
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
