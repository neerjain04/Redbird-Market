
import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../services/firebase";
import fetchListings from "../utils/fetchListings";
import { COLORS, LAYOUT, TYPOGRAPHY, BUTTON_STYLES, LOADING_STYLES } from "../constants";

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
    <div style={styles.container}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Welcome to RedBird Market</h1>
          <p style={styles.heroSubtitle}>
            The official marketplace for Illinois State University students, faculty, and staff.
            Buy and sell items safely within our campus community.
          </p>

          {/* Show login/signup buttons if not verified */}
          {(!user || !user.emailVerified) && (
            <div style={styles.authButtons}>
              <button 
                onClick={() => navigate("/login")} 
                style={{...BUTTON_STYLES.primary, marginRight: LAYOUT.spacing.md}}
              >
                Sign In
              </button>
              <button 
                onClick={() => navigate("/signup")} 
                style={BUTTON_STYLES.secondary}
              >
                Create Account
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Marketplace Section */}
      <section style={styles.marketplace}>
        <div style={styles.marketplaceContent}>
          <h2 style={styles.sectionTitle}>Browse Marketplace</h2>
          
          {/* Filters */}
          <div style={styles.filtersContainer}>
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
                Try adjusting your search or filter criteria to find what you're looking for.
              </p>
            </div>
          ) : (
            <div style={styles.listingsGrid}>
              {filteredListings.map((listing) => (
                <ListingCard key={listing.id} listing={{ ...listing }} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

// Modern styles for Welcome page
const styles = {
  container: {
    minHeight: '80vh',
    backgroundColor: COLORS.white,
  },
  hero: {
    backgroundColor: COLORS.grayLight,
    padding: `${LAYOUT.spacing.xxxl} ${LAYOUT.containerPadding}`,
    textAlign: 'center',
  },
  heroContent: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  heroTitle: {
    ...TYPOGRAPHY.heading1,
    fontSize: '3rem',
    marginBottom: LAYOUT.spacing.lg,
    color: COLORS.primary,
  },
  heroSubtitle: {
    ...TYPOGRAPHY.body,
    fontSize: '1.25rem',
    color: COLORS.text.secondary,
    marginBottom: LAYOUT.spacing.xl,
    lineHeight: 1.6,
  },
  authButtons: {
    display: 'flex',
    justifyContent: 'center',
    gap: LAYOUT.spacing.md,
    flexWrap: 'wrap',
  },
  marketplace: {
    padding: `${LAYOUT.spacing.xxxl} ${LAYOUT.containerPadding}`,
  },
  marketplaceContent: {
    maxWidth: LAYOUT.maxWidth,
    margin: '0 auto',
  },
  sectionTitle: {
    ...TYPOGRAPHY.heading2,
    textAlign: 'center',
    marginBottom: LAYOUT.spacing.xl,
  },
  filtersContainer: {
    marginBottom: LAYOUT.spacing.xl,
  },
  listingsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: LAYOUT.spacing.lg,
    padding: LAYOUT.spacing.md,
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

export default Welcome;
