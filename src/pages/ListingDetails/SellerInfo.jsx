// SellerInfo.jsx
// Component for displaying seller information

import React from 'react';
import { styles } from './styles';

const SellerInfo = ({ seller }) => {
  if (!seller) return null;

  return (
    <div style={styles.sellerContainer}>
      <div>
        <span style={styles.sellerName}>Seller:</span> {seller.name || 'Unknown'}
      </div>
      <div style={styles.sellerEmail}>{seller.email}</div>
    </div>
  );
};

export default SellerInfo;