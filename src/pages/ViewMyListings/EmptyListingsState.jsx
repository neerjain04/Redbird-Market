// EmptyListingsState.jsx
// Component for displaying no listings state

import React from 'react';
import { styles } from './styles';

const EmptyListingsState = () => {
  return (
    <div style={styles.emptyState}>
      No listings found. Create your first listing to get started!
    </div>
  );
};

export default EmptyListingsState;