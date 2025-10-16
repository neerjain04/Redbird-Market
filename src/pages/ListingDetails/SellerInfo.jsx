// SellerInfo.jsx
// Component for displaying seller information - Modernized

import React from 'react';
import { COLORS, LAYOUT, CARD_STYLES } from '../../constants';

// Modern SVG Icons
const UserIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const ShieldCheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <polyline points="9,12 12,15 22,6"></polyline>
  </svg>
);

const StarIcon = ({ filled = false }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"></polygon>
  </svg>
);

const SellerInfo = ({ seller }) => {
  if (!seller) return null;

  // Mock seller rating and verification status (you can replace with real data)
  const sellerRating = seller.rating || 4.8;
  const totalRatings = seller.totalRatings || 23;
  const isVerified = seller.isVerified !== false; // Default to verified for ISU students

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < 5; i++) {
      stars.push(
        <StarIcon 
          key={i} 
          filled={i < fullStars || (i === fullStars && hasHalfStar)} 
        />
      );
    }
    return stars;
  };

  return (
    <div style={modernStyles.sellerSection}>
      <h3 style={modernStyles.sectionTitle}>Seller Information</h3>
      
      <div style={modernStyles.sellerCard}>
        {/* Seller Avatar & Basic Info */}
        <div style={modernStyles.sellerHeader}>
          <div style={modernStyles.avatarContainer}>
            <div style={modernStyles.avatar}>
              <UserIcon />
            </div>
            {isVerified && (
              <div style={modernStyles.verifiedBadge}>
                <ShieldCheckIcon />
              </div>
            )}
          </div>
          
          <div style={modernStyles.sellerDetails}>
            <div style={modernStyles.sellerName}>
              {seller.name || 'RedBird Student'}
            </div>
            <div style={modernStyles.sellerEmail}>
              {seller.email}
            </div>
            {isVerified && (
              <div style={modernStyles.verificationStatus}>
                <ShieldCheckIcon />
                <span>Verified ISU Student</span>
              </div>
            )}
          </div>
        </div>

        {/* Seller Rating */}
        <div style={modernStyles.ratingSection}>
          <div style={modernStyles.ratingDisplay}>
            <div style={modernStyles.stars}>
              {renderStars(sellerRating)}
            </div>
            <div style={modernStyles.ratingText}>
              <span style={modernStyles.ratingNumber}>{sellerRating}</span>
              <span style={modernStyles.ratingCount}>({totalRatings} reviews)</span>
            </div>
          </div>
        </div>

        {/* Seller Stats */}
        <div style={modernStyles.statsSection}>
          <div style={modernStyles.statsGrid}>
            <div style={modernStyles.statItem}>
              <span style={modernStyles.statNumber}>{seller.totalSales || 12}</span>
              <span style={modernStyles.statLabel}>Items Sold</span>
            </div>
            <div style={modernStyles.statItem}>
              <span style={modernStyles.statNumber}>{seller.responseTime || '< 1h'}</span>
              <span style={modernStyles.statLabel}>Response Time</span>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div style={modernStyles.trustSection}>
          <div style={modernStyles.trustIndicators}>
            <div style={modernStyles.trustItem}>
              ✓ ISU Email Verified
            </div>
            <div style={modernStyles.trustItem}>
              ✓ Active Since 2024
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Modern styles
const modernStyles = {
  sellerSection: {
    paddingBottom: LAYOUT.spacing.lg,
    borderBottom: `1px solid ${COLORS.border}`,
  },
  sectionTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: COLORS.text.primary,
    marginBottom: LAYOUT.spacing.lg,
  },
  
  // Seller Card
  sellerCard: {
    backgroundColor: COLORS.grayLight,
    borderRadius: LAYOUT.borderRadius.lg,
    padding: LAYOUT.spacing.xl,
    border: `1px solid ${COLORS.border}`,
  },
  
  // Seller Header
  sellerHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: LAYOUT.spacing.lg,
    marginBottom: LAYOUT.spacing.lg,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: '60px',
    height: '60px',
    backgroundColor: COLORS.primary,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: COLORS.white,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: '-2px',
    right: '-2px',
    width: '20px',
    height: '20px',
    backgroundColor: COLORS.success,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: COLORS.white,
    border: `2px solid ${COLORS.white}`,
  },
  sellerDetails: {
    flex: 1,
  },
  sellerName: {
    fontSize: '1.125rem',
    fontWeight: '600',
    color: COLORS.text.primary,
    marginBottom: LAYOUT.spacing.xs,
  },
  sellerEmail: {
    fontSize: '0.875rem',
    color: COLORS.text.secondary,
    marginBottom: LAYOUT.spacing.sm,
  },
  verificationStatus: {
    display: 'flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.xs,
    color: COLORS.success,
    fontSize: '0.75rem',
    fontWeight: '600',
  },
  
  // Rating Section
  ratingSection: {
    marginBottom: LAYOUT.spacing.lg,
    paddingBottom: LAYOUT.spacing.md,
    borderBottom: `1px solid ${COLORS.border}`,
  },
  ratingDisplay: {
    display: 'flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.md,
  },
  stars: {
    display: 'flex',
    gap: '2px',
    color: COLORS.accent,
  },
  ratingText: {
    display: 'flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.xs,
  },
  ratingNumber: {
    fontSize: '1rem',
    fontWeight: '600',
    color: COLORS.text.primary,
  },
  ratingCount: {
    fontSize: '0.875rem',
    color: COLORS.text.secondary,
  },
  
  // Stats Section
  statsSection: {
    marginBottom: LAYOUT.spacing.lg,
    paddingBottom: LAYOUT.spacing.md,
    borderBottom: `1px solid ${COLORS.border}`,
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: LAYOUT.spacing.lg,
  },
  statItem: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: LAYOUT.spacing.xs,
  },
  statNumber: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: '0.75rem',
    color: COLORS.text.secondary,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  
  // Trust Section
  trustSection: {},
  trustIndicators: {
    display: 'flex',
    flexDirection: 'column',
    gap: LAYOUT.spacing.sm,
  },
  trustItem: {
    fontSize: '0.875rem',
    color: COLORS.success,
    fontWeight: '500',
  },
};

export default SellerInfo;