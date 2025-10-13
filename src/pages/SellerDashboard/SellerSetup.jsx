// src/components/SellerDashboard/SellerSetup.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { PAGE_STYLES } from '../../constants';
import { setupStyles } from './styles';

const SellerSetup = () => {
  return (
    <div style={PAGE_STYLES.container}>
      <div style={setupStyles.heroSection}>
        <div style={setupStyles.iconContainer}>
          <div style={setupStyles.rocketIcon}>🚀</div>
        </div>
        
        <h1 style={setupStyles.title}>Welcome to RedBird Market</h1>
        <p style={setupStyles.subtitle}>Start selling to the ISU community today</p>
        
        <div style={setupStyles.benefitsGrid}>
          <div style={setupStyles.benefitCard}>
            <div style={setupStyles.benefitIcon}>💰</div>
            <h3 style={setupStyles.benefitTitle}>Earn Money</h3>
            <p style={setupStyles.benefitText}>Turn your unused items into cash</p>
          </div>
          <div style={setupStyles.benefitCard}>
            <div style={setupStyles.benefitIcon}>🎓</div>
            <h3 style={setupStyles.benefitTitle}>Student-Friendly</h3>
            <p style={setupStyles.benefitText}>Built specifically for ISU community</p>
          </div>
          <div style={setupStyles.benefitCard}>
            <div style={setupStyles.benefitIcon}>🔒</div>
            <h3 style={setupStyles.benefitTitle}>Secure Payments</h3>
            <p style={setupStyles.benefitText}>Safe transactions via Stripe</p>
          </div>
        </div>

        <div style={setupStyles.setupCard}>
          <h2 style={setupStyles.setupTitle}>Complete Seller Setup</h2>
          <p style={setupStyles.setupText}>
            Set up your seller account to start earning money from your listings. 
            The process takes less than 5 minutes and you'll be ready to sell!
          </p>
          <Link to="/seller-onboarding" style={setupStyles.setupButton}>
            <span style={setupStyles.buttonText}>Complete Setup</span>
            <span style={setupStyles.buttonArrow}>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SellerSetup;