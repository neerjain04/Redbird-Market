import React from "react";

/**
 * ListingFilters component
 * Reusable filter/search/sort UI for listings.
 * Props:
 *   filters: { category, minPrice, maxPrice }
 *   setFilters: function to update filters
 *   search: search string
 *   setSearch: function to update search
 *   sort: sort string
 *   setSort: function to update sort
 *   showSearch: boolean (show search bar)
 *   showSort: boolean (show sort dropdown)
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
  return (
    <div style={{ width: '100%', marginBottom: 28 }}>
      {showSearch && (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
          <input
            type="text"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: '10px 18px',
              borderRadius: 8,
              border: '1.5px solid #d50032',
              fontSize: 17,
              width: 340,
              outline: 'none',
              textAlign: 'center',
            }}
          />
        </div>
      )}
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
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

        {showSort && (
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{ padding: '8px 16px', borderRadius: 6, border: '1.5px solid #d50032', fontSize: 16 }}
          >
            <option value="newest">Newest</option>
            <option value="priceLow">Price: Low → High</option>
            <option value="priceHigh">Price: High → Low</option>
          </select>
        )}
      </div>
    </div>
  );
}

export default ListingFilters;
