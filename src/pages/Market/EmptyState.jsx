// EmptyState.jsx
// Component for displaying no results state

import React from 'react';
import { styles } from './styles';

const EmptyState = () => {
  return (
    <div style={styles.emptyState}>
      <h3 style={styles.emptyTitle}>No items found</h3>
      <p style={styles.emptyText}>
        Try adjusting your search criteria or check back later for new listings.
      </p>
    </div>
  );
};

export default EmptyState;