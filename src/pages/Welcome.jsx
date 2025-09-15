
// Welcome.jsx
// Landing page for the app. Shows a welcome message, login/signup buttons, and a filterable list of all listings.

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../services/firebase";
import fetchListings from "../utils/fetchListings";

function Welcome() {
  // State for all listings, category filter, and loading indicator
  const [listings, setListings] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const user = auth.currentUser;
  const navigate = useNavigate();

  // Fetch all listings, optionally filtered by category
  useEffect(() => {
    const loadListings = async () => {
      const data = await fetchListings(
        categoryFilter ? { category: categoryFilter } : {}
      );
      setListings(data);
      setLoading(false);
    };
    loadListings();
  }, [categoryFilter]);

  // Render welcome, login/signup, filter, and listing cards
  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>Welcome to Redbird Market</h1>

      {/* Show login/signup buttons if not logged in */}
      {!user && (
        <div style={{ marginBottom: "2rem" }}>
          <button onClick={() => navigate("/login")} style={styles.button}>
            Login
          </button>
          <button onClick={() => navigate("/signup")} style={styles.button}>
            Signup
          </button>
        </div>
      )}

      {/* Category filter input */}
      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Filter by category"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          style={styles.input}
        />
      </div>

      {/* Show all listings, filtered by category */}
      {loading ? (
        <p>Loading listings...</p>
      ) : listings.length === 0 ? (
        <p>No listings found.</p>
      ) : (
        <div style={styles.listingContainer}>
          {listings.map((listing) => (
            <div key={listing.id} style={styles.card}>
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
  },
  listingContainer: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center"
  },
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "10px",
    margin: "10px",
    width: "200px",
    textAlign: "left"
  }
};

export default Welcome;
