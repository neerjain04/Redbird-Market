// src/pages/SellerSuccess/VerifyingState.jsx
import React from 'react';
import { sellerSuccessStyles } from './styles';

const VerifyingState = () => {
  return (
    <div style={sellerSuccessStyles.statusContent}>
      <div style={sellerSuccessStyles.loadingSpinner}></div>
      <h2 style={sellerSuccessStyles.title}>Verifying Your Seller Account...</h2>
      <p style={sellerSuccessStyles.description}>
        Please wait while we confirm your setup with Stripe.
      </p>
    </div>
  );
};

export default VerifyingState;