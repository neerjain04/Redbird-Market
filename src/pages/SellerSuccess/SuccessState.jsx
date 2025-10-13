// src/pages/SellerSuccess/SuccessState.jsx
import React from 'react';
import { sellerSuccessStyles } from './styles';
import FeaturesList from './FeaturesList';

const SuccessState = () => {
  return (
    <div style={{...sellerSuccessStyles.statusContent, ...{className: 'success'}}}>
      <div style={sellerSuccessStyles.successAnimation}>
        <div style={sellerSuccessStyles.successIcon}>✓</div>
      </div>
      <h2 style={sellerSuccessStyles.title}>Welcome to RedBird Market!</h2>
      <p style={sellerSuccessStyles.description}>
        Your seller account is now active. You can start listing items and receiving payments.
      </p>
      <FeaturesList />
      <div style={sellerSuccessStyles.redirectNotice}>
        <span style={sellerSuccessStyles.redirectIcon}>🚀</span>
        <span>Redirecting to create your first listing...</span>
      </div>
    </div>
  );
};

export default SuccessState;