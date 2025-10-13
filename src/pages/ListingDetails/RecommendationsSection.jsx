// RecommendationsSection.jsx
// Component for displaying recommended listings

import React from 'react';
import { styles } from './styles';

const RecommendationsSection = () => {
  // Placeholder for recommended listings
  const placeholderRecommendations = [1, 2, 3];

  return (
    <div style={styles.recommendationsSection}>
      <h3 style={styles.recommendationsTitle}>Other Recommendations</h3>
      
      <div style={styles.recommendationsGrid}>
        {placeholderRecommendations.map(i => (
          <div key={i} style={styles.recommendationCard}>
            <div style={styles.recommendationImage} />
            <div style={styles.recommendationTitle}>
              Recommended Listing {i}
            </div>
            <div style={styles.recommendationCategory}>Category</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendationsSection;