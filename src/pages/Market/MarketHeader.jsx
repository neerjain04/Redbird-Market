// MarketHeader.jsx
// Header component with title and subtitle

import React from 'react';
import { styles } from './styles';

const MarketHeader = () => {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>Marketplace</h1>
      <p style={styles.subtitle}>
        Discover items from your Illinois State University community
      </p>
    </header>
  );
};

export default MarketHeader;