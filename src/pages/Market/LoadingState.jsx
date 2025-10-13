// LoadingState.jsx
// Loading state component for Market

import React from 'react';
import { styles } from './styles';

const LoadingState = () => {
  return (
    <div style={styles.loadingContainer}>
      <div style={styles.loadingSpinner} />
      <p style={styles.loadingText}>Loading marketplace items...</p>
    </div>
  );
};

export default LoadingState;