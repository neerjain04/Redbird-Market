import React from 'react';
import { styles } from './styles';

const OnboardingHeader = () => {
  return (
    <div style={styles.header}>
      <h1 style={styles.headerTitle}>Seller Account Setup</h1>
      <p style={styles.headerSubtitle}>
        Set up your seller account to start earning money on RedBird Market
      </p>
    </div>
  );
};

export default OnboardingHeader;