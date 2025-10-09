
// Welcome.jsx
// Landing page for the app. Shows a welcome message, login/signup buttons, and a filterable list of all listings.

import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../services/firebase";
import fetchListings from "../utils/fetchListings";

import ListingCard from "../components/ListingCard";
import ListingFilters from "../components/ListingFilters";

function Welcome() {
  // State for all listings, filters, search, sort, and loading
  const [listings, setListings] = useState([]);
  const [filters, setFilters] = useState({ category: "", minPrice: "", maxPrice: "" });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [allListings, setAllListings] = useState([]);
  const [loading, setLoading] = useState(true);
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

  // Get current user state (App.js handles auth state changes)
  const user = auth.currentUser;

  // Fetch all listings, with filters and sort
  useEffect(() => {
    const loadListings = async () => {
      const data = await fetchListings({
        category: filters.category || null,
        minPrice: filters.minPrice ? Number(filters.minPrice) : null,
        maxPrice: filters.maxPrice ? Number(filters.maxPrice) : null,
        ...sortParams,
      });
      setListings(data);
      setAllListings(data);
      setLoading(false);
    };
    loadListings();
  }, [filters, sortParams]);

  // Filter listings by search (title only, case-insensitive)
  const filteredListings = search
    ? allListings.filter((l) =>
        l.title && l.title.toLowerCase().includes(search.toLowerCase())
      )
    : listings;

  // Render welcome, login/signup, filters, and listing cards
  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>Welcome to Redbird Market</h1>

      {/* Show login/signup buttons if not verified (includes no user or unverified user) */}
      {(!user || !user.emailVerified) && (
        <div style={{ marginBottom: "2rem" }}>
          <button onClick={() => navigate("/login")} style={styles.button}>
            Login
          </button>
          <button onClick={() => navigate("/signup")} style={styles.button}>
            Signup
          </button>
        </div>
      )}

      {/* Reusable ListingFilters component for guests */}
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

      {/* Show all listings, filtered by search/category/price/sort */}
      {loading ? (
        <p>Loading listings...</p>
      ) : filteredListings.length === 0 ? (
        <p>No listings found.</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
          {filteredListings.map((listing) => (
            <ListingCard key={listing.id} listing={{ ...listing }} />
          ))}
        </div>
      )}
    </div>
  );
}

// Inline styles for Welcome page
const styles = {
  button: {
    margin: "0 10px",
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
    backgroundColor: "#990000",
    color: "white",
    border: "none",
    borderRadius: "5px"
  },
  input: {
    padding: "10px",
    width: "200px",
    fontSize: "16px"
  }
};

export default Welcome;
