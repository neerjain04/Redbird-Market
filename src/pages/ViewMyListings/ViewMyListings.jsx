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
    handleEdit,
    handleMarkSold,
    handleViewDetails,
    handleContactBuyer,
    handleArchive
  } = useMyListings();

  if (loading) {
    return <LoadingState />;
  }

  return (
    <div style={styles.pageContainer}>
      <div style={styles.contentWrapper}>
        <MyListingsHeader />
        
        {listings.length > 0 && (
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
        )}

        <div style={styles.mainContent}>
          {listings.length === 0 ? (
            <EmptyListingsState />
          ) : (
            <>
              <div style={styles.statsBar}>
                <span style={styles.statsText}>
                  {listings.length} {listings.length === 1 ? 'listing' : 'listings'} found
                </span>
              </div>
              <MyListingsGrid
                listings={listings}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onMarkSold={handleMarkSold}
                onViewDetails={handleViewDetails}
                onContactBuyer={handleContactBuyer}
                onArchive={handleArchive}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ViewMyListings;