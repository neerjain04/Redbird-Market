// SoldBanner.jsx
// Component for displaying sold status banner

import React from 'react';
import { styles } from './styles';

const SoldBanner = ({ listing }) => {
  if (listing.status !== 'sold') return null;

  return (
    <div style={styles.soldBanner}>
      <span style={{ fontSize: '1.2rem' }}>✅</span>
      SOLD - This item is no longer available
    </div>
  );
};

export default SoldBanner;