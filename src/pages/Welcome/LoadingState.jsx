// src/pages/Welcome/LoadingState.jsx
import React from 'react';
import { welcomeStyles } from './styles';

const LoadingState = () => {
  return (
    <div style={welcomeStyles.loadingContainer}>
      <div style={welcomeStyles.loadingSpinner} />
      <p style={welcomeStyles.loadingText}>Loading marketplace items...</p>
    </div>
  );
};

export default LoadingState;