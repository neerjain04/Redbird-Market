import React, { useEffect, useState, useMemo } from "react";
import fetchListings from "../utils/fetchListings";
import ListingCard from "../components/ListingCard";
import ListingFilters from "../components/ListingFilters";

// Market.jsx
// Displays the main marketplace with filters and a grid of listing cards.

const Market = React.memo(() => {
  // State for listings, filter options, search, and sort
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: "",
    minPrice: "",
    maxPrice: "",
  });
  const [search, setSearch] = useState(""); // Search bar state
  const [allListings, setAllListings] = useState([]); // For client-side search
  const [sort, setSort] = useState("newest"); // Sort option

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

  // Fetch listings whenever filters or sort change
  useEffect(() => {
    const loadListings = async () => {
      setLoading(true);
      try {
        const data = await fetchListings({
          category: filters.category || null,
          minPrice: filters.minPrice ? Number(filters.minPrice) : null,
          maxPrice: filters.maxPrice ? Number(filters.maxPrice) : null,
          ...sortParams,
        });
        setListings(data);
        setAllListings(data); // Save unfiltered for search
      } catch (error) {
        console.error("Error loading listings:", error);
        setListings([]);
        setAllListings([]);
      } finally {
        setLoading(false);
      }
    };
    loadListings();
  }, [filters, sortParams]);

  // Filter listings by search (title only, case-insensitive)
  const filteredListings = search
    ? allListings.filter((l) =>
        l.title && l.title.toLowerCase().includes(search.toLowerCase())
      )
    : listings;


  return (
    <div style={{ maxWidth: 1200, margin: '40px auto', padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1 style={{ color: '#d50032', fontWeight: 700, fontSize: 36, marginBottom: 24, textAlign: 'center' }}>Marketplace</h1>

      {/* Reusable ListingFilters component */}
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

      {/* Listings grid */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center', width: '100%' }}>
        {loading ? (
          <div style={{ color: '#666', fontSize: 18, marginTop: 40 }}>Loading listings...</div>
        ) : filteredListings.length === 0 ? (
          <div style={{ color: '#888', fontSize: 20, marginTop: 40 }}>No listings found.</div>
        ) : (
          filteredListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))
        )}
      </div>
    </div>
  );
});

export default Market;
