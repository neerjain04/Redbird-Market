import React from "react";
import { SearchIcon } from './Icons';
import { COLORS, LAYOUT, TYPOGRAPHY } from '../constants';

/**
 * Modern ListingFilters component with professional design
 * Reusable filter/search/sort UI for listings.
 */
function ListingFilters({
  filters,
  setFilters,
  search,
  setSearch,
  sort,
  setSort,
  showSearch = true,
  showSort = true,
}) {
  const containerStyle = {
    width: '100%',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: `${LAYOUT.spacing.xl} ${LAYOUT.spacing.lg}`,
    backgroundColor: COLORS.white,
    borderRadius: LAYOUT.borderRadius.xl,
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.06)',
    border: `1px solid ${COLORS.border}`,
  };

  const searchContainerStyle = {
    position: 'relative',
    maxWidth: '500px',
    margin: `0 auto ${LAYOUT.spacing.xl} auto`,
  };

  const searchInputStyle = {
    width: '100%',
    padding: '16px 20px 16px 50px',
    fontSize: '16px',
    border: `2px solid ${COLORS.border}`,
    borderRadius: LAYOUT.borderRadius.lg,
    outline: 'none',
    transition: 'all 0.2s ease',
    backgroundColor: COLORS.grayLight,
    color: COLORS.text.primary,
    fontWeight: '400',
  };

  const searchIconStyle = {
    position: 'absolute',
    left: '16px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: COLORS.text.muted,
    pointerEvents: 'none',
  };

  const filtersGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: LAYOUT.spacing.lg,
    alignItems: 'end',
  };

  const inputGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: LAYOUT.spacing.xs,
  };

  const labelStyle = {
    ...TYPOGRAPHY.caption,
    color: COLORS.text.secondary,
    fontWeight: '600',
    fontSize: '14px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  };

  const inputStyle = {
    padding: '14px 16px',
    fontSize: '16px',
    border: `2px solid ${COLORS.border}`,
    borderRadius: LAYOUT.borderRadius.md,
    outline: 'none',
    transition: 'all 0.2s ease',
    backgroundColor: COLORS.white,
    color: COLORS.text.primary,
    fontWeight: '400',
  };

  const selectStyle = {
    ...inputStyle,
    cursor: 'pointer',
    appearance: 'none',
    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
    backgroundPosition: 'right 12px center',
    backgroundRepeat: 'no-repeat',
    backgroundSize: '16px',
    paddingRight: '40px',
  };

  return (
    <div style={containerStyle}>
      {showSearch && (
        <div style={searchContainerStyle}>
          <div style={searchIconStyle}>
            <SearchIcon size={20} />
          </div>
          <input
            type="text"
            placeholder="Search by title, description, or keywords..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={searchInputStyle}
            onFocus={(e) => {
              e.target.style.borderColor = COLORS.primary;
              e.target.style.backgroundColor = COLORS.white;
              e.target.style.boxShadow = `0 0 0 3px ${COLORS.primary}20`;
            }}
            onBlur={(e) => {
              e.target.style.borderColor = COLORS.border;
              e.target.style.backgroundColor = COLORS.grayLight;
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>
      )}

      <div style={filtersGridStyle}>
        <div style={inputGroupStyle}>
          <label style={labelStyle}>Category</label>
          <select
            value={filters.category}
            onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
            style={selectStyle}
            onFocus={(e) => {
              e.target.style.borderColor = COLORS.primary;
              e.target.style.boxShadow = `0 0 0 3px ${COLORS.primary}20`;
            }}
            onBlur={(e) => {
              e.target.style.borderColor = COLORS.border;
              e.target.style.boxShadow = 'none';
            }}
          >
            <option value="">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Furniture">Furniture</option>
            <option value="Books">Books</option>
            <option value="Clothing">Clothing</option>
            <option value="Sports">Sports & Recreation</option>
            <option value="Home">Home & Garden</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>Min Price</label>
          <input
            type="number"
            placeholder="$0"
            value={filters.minPrice}
            onChange={(e) => setFilters((f) => ({ ...f, minPrice: e.target.value }))}
            style={inputStyle}
            onFocus={(e) => {
              e.target.style.borderColor = COLORS.primary;
              e.target.style.boxShadow = `0 0 0 3px ${COLORS.primary}20`;
            }}
            onBlur={(e) => {
              e.target.style.borderColor = COLORS.border;
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>Max Price</label>
          <input
            type="number"
            placeholder="$999+"
            value={filters.maxPrice}
            onChange={(e) => setFilters((f) => ({ ...f, maxPrice: e.target.value }))}
            style={inputStyle}
            onFocus={(e) => {
              e.target.style.borderColor = COLORS.primary;
              e.target.style.boxShadow = `0 0 0 3px ${COLORS.primary}20`;
            }}
            onBlur={(e) => {
              e.target.style.borderColor = COLORS.border;
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>

        {showSort && (
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Sort By</label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              style={selectStyle}
              onFocus={(e) => {
                e.target.style.borderColor = COLORS.primary;
                e.target.style.boxShadow = `0 0 0 3px ${COLORS.primary}20`;
              }}
              onBlur={(e) => {
                e.target.style.borderColor = COLORS.border;
                e.target.style.boxShadow = 'none';
              }}
            >
              <option value="newest">Newest First</option>
              <option value="priceLow">Price: Low to High</option>
              <option value="priceHigh">Price: High to Low</option>
              <option value="alphabetical">Alphabetical</option>
            </select>
          </div>
        )}
      </div>
    </div>
  );
}

export default ListingFilters;
