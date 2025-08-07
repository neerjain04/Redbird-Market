// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../services/firebase";
import fetchListings from "../utils/fetchListings";

function Welcome() {
  const [listings, setListings] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const user = auth.currentUser;
  const navigate = useNavigate();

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

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>Welcome to Redbird Market</h1>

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

      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Filter by category"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          style={styles.input}
        />
      </div>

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
