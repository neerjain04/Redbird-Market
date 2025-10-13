// src/pages/Welcome/HeroSection.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { welcomeStyles } from './styles';

const HeroSection = ({ user }) => {
  const navigate = useNavigate();

  return (
    <section style={welcomeStyles.hero}>
      <div style={welcomeStyles.heroContent}>
        <h1 style={welcomeStyles.heroTitle}>Welcome to RedBird Market</h1>
        <p style={welcomeStyles.heroSubtitle}>
          The official marketplace for Illinois State University students, faculty, and staff.
          Buy and sell items safely within our campus community.
        </p>

        {/* Show login/signup buttons if not verified */}
        {(!user || !user.emailVerified) && (
          <div style={welcomeStyles.authButtons}>
            <button 
              onClick={() => navigate('/login')} 
              style={welcomeStyles.primaryButton}
            >
              Sign In
            </button>
            <button 
              onClick={() => navigate('/signup')} 
              style={welcomeStyles.secondaryButton}
            >
              Create Account
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroSection;