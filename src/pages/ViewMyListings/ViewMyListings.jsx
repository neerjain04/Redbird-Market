// ViewMyListings.jsx
// Main component for viewing and managing user's listings

import React from 'react';
import ListingFilters from '../../components/ListingFilters';
import { styles } from './styles';
import useMyListings from './useMyListings';
import MyListingsHeader from './MyListingsHeader';
import MyListingsGrid from './MyListingsGrid';
import EmptyListingsState from './EmptyListingsState';
import LoadingState from './LoadingState';

const ViewMyListings = () => {
  const {
    listings,
    loading,
    filters,
    setFilters,
    search,
    setSearch,
    sort,
    setSort,
    handleDelete,
    handleEdit
  } = useMyListings();

  if (loading) {
    return <LoadingState />;
  }

  return (
    <div style={styles.container}>
      <MyListingsHeader />
      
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

      <div style={styles.content}>
        {listings.length === 0 ? (
          <EmptyListingsState />
        ) : (
          <MyListingsGrid
            listings={listings}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
};

export default ViewMyListings;