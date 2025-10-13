// MyListingsHeader.jsx
// Header component for ViewMyListings page

import React from 'react';
import { styles } from './styles';

const MyListingsHeader = () => {
  return (
    <div style={styles.header}>
      <h1 style={styles.title}>Your Listings</h1>
    </div>
  );
};

export default MyListingsHeader;