// Market.jsx
// Main marketplace component with search, filtering, and listing display

import React from 'react';
import ListingFilters from '../../components/ListingFilters';
import { styles } from './styles';
import useMarket from './useMarket';
import MarketHeader from './MarketHeader';
import ListingsGrid from './ListingsGrid';
import EmptyState from './EmptyState';
import LoadingState from './LoadingState';

const Market = React.memo(() => {
  const {
    listings,
    loading,
    filters,
    setFilters,
    search,
    setSearch,
    sort,
    setSort
  } = useMarket();

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <MarketHeader />
        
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

        {/* Main Content Area */}
        {loading ? (
          <LoadingState />
        ) : listings.length === 0 ? (
          <EmptyState />
        ) : (
          <ListingsGrid listings={listings} />
        )}
      </div>
    </div>
  );
});

Market.displayName = 'Market';

export default Market;