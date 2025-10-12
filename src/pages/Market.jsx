import React, { useEffect, useState, useMemo } from "react";
import fetchListings from "../utils/fetchListings";
import ListingCard from "../components/ListingCard";
import ListingFilters from "../components/ListingFilters";
import { COLORS, LAYOUT, TYPOGRAPHY, LOADING_STYLES } from "../constants";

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
    <div style={styles.container}>
      <div style={styles.content}>
        <header style={styles.header}>
          <h1 style={styles.title}>Marketplace</h1>
          <p style={styles.subtitle}>
            Discover items from your Illinois State University community
          </p>
        </header>
        
        <div style={styles.filtersSection}>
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
        </div>

        {/* Listings Grid */}
        {loading ? (
          <div style={LOADING_STYLES.container}>
            <div style={LOADING_STYLES.spinner} />
            <p style={LOADING_STYLES.text}>Loading marketplace items...</p>
          </div>
        ) : filteredListings.length === 0 ? (
          <div style={styles.emptyState}>
            <h3 style={styles.emptyTitle}>No items found</h3>
            <p style={styles.emptyText}>
              Try adjusting your search criteria or check back later for new listings.
            </p>
          </div>
        ) : (
          <div style={styles.listingsGrid}>
            {filteredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
});

const styles = {
  container: {
    minHeight: '80vh',
    backgroundColor: COLORS.white,
  },
  content: {
    maxWidth: LAYOUT.maxWidth,
    margin: '0 auto',
    padding: `${LAYOUT.spacing.xxxl} ${LAYOUT.containerPadding}`,
  },
  header: {
    textAlign: 'center',
    marginBottom: LAYOUT.spacing.xxxl,
  },
  title: {
    ...TYPOGRAPHY.heading1,
    color: COLORS.primary,
    marginBottom: LAYOUT.spacing.md,
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    fontSize: '1.125rem',
    color: COLORS.text.secondary,
    marginBottom: 0,
  },
  filtersSection: {
    marginBottom: LAYOUT.spacing.xl,
  },
  listingsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: LAYOUT.spacing.lg,
    marginTop: LAYOUT.spacing.lg,
  },
  emptyState: {
    textAlign: 'center',
    padding: LAYOUT.spacing.xxxl,
  },
  emptyTitle: {
    ...TYPOGRAPHY.heading3,
    color: COLORS.text.secondary,
    marginBottom: LAYOUT.spacing.md,
  },
  emptyText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text.muted,
    maxWidth: '400px',
    margin: '0 auto',
  },
};

export default Market;
