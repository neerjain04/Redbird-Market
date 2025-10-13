// src/pages/SellerSuccess/ErrorState.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { sellerSuccessStyles } from './styles';

const ErrorState = ({ error }) => {
  const navigate = useNavigate();

  return (
    <div style={{...sellerSuccessStyles.statusContent, ...{className: 'error'}}}>
      <span style={sellerSuccessStyles.errorIcon}>❌</span>
      <h2 style={sellerSuccessStyles.title}>Setup Verification Failed</h2>
      <p style={sellerSuccessStyles.description}>
        There was an issue verifying your seller account setup.
      </p>
      {error && (
        <p style={sellerSuccessStyles.errorDetail}>{error}</p>
      )}
      <button 
        onClick={() => navigate('/profile')}
        style={sellerSuccessStyles.retryButton}
        onMouseEnter={(e) => {
          e.target.style.background = sellerSuccessStyles.retryButton[':hover'].background;
          e.target.style.transform = sellerSuccessStyles.retryButton[':hover'].transform;
        }}
        onMouseLeave={(e) => {
          e.target.style.background = sellerSuccessStyles.retryButton.background;
          e.target.style.transform = 'none';
        }}
      >
        Go to Profile
      </button>
    </div>
  );
};

export default ErrorState;