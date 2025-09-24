import React, { useEffect, useState } from "react";
import fetchListings from "../utils/fetchListings";
import ListingCard from "../components/ListingCard";

// Market.jsx
// Displays the main marketplace with filters and a grid of listing cards.

function Market() {
  // State for listings, filter options, and search
  const [listings, setListings] = useState([]);
  const [filters, setFilters] = useState({
    category: "",
    minPrice: "",
    maxPrice: "",
  });
  const [search, setSearch] = useState(""); // Search bar state
  const [allListings, setAllListings] = useState([]); // For client-side search

  // Fetch listings whenever filters change
  useEffect(() => {
    const loadListings = async () => {
      const data = await fetchListings({
        category: filters.category || null,
        minPrice: filters.minPrice ? Number(filters.minPrice) : null,
        maxPrice: filters.maxPrice ? Number(filters.maxPrice) : null,
      });
      setListings(data);
      setAllListings(data); // Save unfiltered for search
    };
    loadListings();
  }, [filters]);

  // Filter listings by search (title only, case-insensitive)
  const filteredListings = search
    ? allListings.filter((l) =>
        l.title && l.title.toLowerCase().includes(search.toLowerCase())
      )
    : listings;

  return (
    <div style={{ maxWidth: 1200, margin: '40px auto', padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1 style={{ color: '#d50032', fontWeight: 700, fontSize: 36, marginBottom: 24, textAlign: 'center' }}>Marketplace</h1>

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          marginBottom: 18,
          padding: '10px 18px',
          borderRadius: 8,
          border: '1.5px solid #d50032',
          fontSize: 17,
          width: 340,
          outline: 'none',
          textAlign: 'center',
        }}
      />

      {/* Filters section */}
      <div style={{ marginBottom: 28, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
        <select
          value={filters.category}
          onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
          style={{ padding: '8px 16px', borderRadius: 6, border: '1.5px solid #d50032', fontSize: 16 }}
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Furniture">Furniture</option>
          <option value="Books">Books</option>
          <option value="Clothing">Clothing</option>
        </select>

        <input
          type="number"
          placeholder="Min Price"
          value={filters.minPrice}
          onChange={(e) => setFilters((f) => ({ ...f, minPrice: e.target.value }))}
          style={{ padding: '8px 12px', borderRadius: 6, border: '1.5px solid #d50032', fontSize: 16 }}
        />

        <input
          type="number"
          placeholder="Max Price"
          value={filters.maxPrice}
          onChange={(e) => setFilters((f) => ({ ...f, maxPrice: e.target.value }))}
          style={{ padding: '8px 12px', borderRadius: 6, border: '1.5px solid #d50032', fontSize: 16 }}
        />
      </div>

      {/* Listings grid */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center', width: '100%' }}>
        {filteredListings.length === 0 ? (
          <div style={{ color: '#888', fontSize: 20, marginTop: 40 }}>No listings found.</div>
        ) : (
          filteredListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))
        )}
      </div>
    </div>
  );
}

export default Market;
