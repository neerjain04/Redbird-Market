// src/pages/Welcome/FeaturesSection.jsx
import React from 'react';
import { welcomeStyles } from './styles';
import { ShieldCheckIcon, TrendingUpIcon, UsersIcon } from '../../components/Icons';

const FeaturesSection = () => {
  return (
    <section style={welcomeStyles.featuresSection}>
      <div style={welcomeStyles.featuresContent}>
        <div style={welcomeStyles.featuresGrid}>
          <div style={welcomeStyles.featureCard}>
            <div style={welcomeStyles.featureIcon}>
              <ShieldCheckIcon size={40} color="white" />
            </div>
            <h3 style={welcomeStyles.featureTitle}>Secure & Trusted</h3>
            <p style={welcomeStyles.featureDescription}>
              Verified ISU community members only. Safe transactions with built-in protection.
            </p>
          </div>
          
          <div style={welcomeStyles.featureCard}>
            <div style={welcomeStyles.featureIcon}>
              <TrendingUpIcon size={40} color="white" />
            </div>
            <h3 style={welcomeStyles.featureTitle}>Fair Pricing</h3>
            <p style={welcomeStyles.featureDescription}>
              Just 5% platform fee. More money in your pocket, better deals for everyone.
            </p>
          </div>
          
          <div style={welcomeStyles.featureCard}>
            <div style={welcomeStyles.featureIcon}>
              <UsersIcon size={40} color="white" />
            </div>
            <h3 style={welcomeStyles.featureTitle}>Campus Community</h3>
            <p style={welcomeStyles.featureDescription}>
              Connect with fellow RedBirds. Local pickup, campus-wide convenience.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;