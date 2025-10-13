// ListingInfo.jsx
// Component for displaying listing title, price, category, and description

import React from 'react';
import { styles } from './styles';

const ListingInfo = ({ listing }) => {
  return (
    <div>
      <h2 style={styles.title}>{listing.title}</h2>
      
      <strong style={styles.price}>${listing.price}</strong>
      
      <div style={styles.category}>
        <span style={styles.categoryLabel}>Category:</span> {listing.category}
      </div>
      
      <div style={styles.descriptionContainer}>
        <span style={styles.descriptionLabel}>Description:</span>
        <p style={styles.description}>{listing.description}</p>
      </div>
    </div>
  );
};

export default ListingInfo;