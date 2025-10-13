// src/pages/SellerSuccess/FeaturesList.jsx
import React from 'react';
import { sellerSuccessStyles } from './styles';

const FeaturesList = () => {
  const features = [
    {
      icon: '$',
      text: 'Direct bank deposits'
    },
    {
      icon: '⚡',
      text: 'Sales dashboard'
    },
    {
      icon: '⚫',
      text: 'Secure payments'
    }
  ];

  return (
    <div style={sellerSuccessStyles.successFeatures}>
      {features.map((feature, index) => (
        <div key={index} style={sellerSuccessStyles.featureItem}>
          <span style={sellerSuccessStyles.featureIcon}>{feature.icon}</span>
          <span>{feature.text}</span>
        </div>
      ))}
    </div>
  );
};

export default FeaturesList;