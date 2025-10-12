import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../services/firebase";
import { COLORS, LAYOUT, TYPOGRAPHY, CARD_STYLES } from "../constants";
import PurchaseButton from "./PurchaseButton";

function ListingCard({ listing, user }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (auth.currentUser) {
      navigate(`/listing/${listing.id}`);
    }
  };

  // State for current image index
  const [imgIndex, setImgIndex] = useState(0);

  // Handlers for image navigation
  const showPrev = (e) => {
    e.stopPropagation();
    setImgIndex((prev) => prev > 0 ? prev - 1 : listing.images.length - 1);
  };
  const showNext = (e) => {
    e.stopPropagation();
    setImgIndex((prev) => prev < listing.images.length - 1 ? prev + 1 : 0);
  };

  return (
    <div
      style={{
        ...CARD_STYLES.base,
        width: '100%',
        maxWidth: '320px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
      }}
      onClick={handleClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
      }}
    >
      {/* Image Section */}
      {listing.images && listing.images.length > 0 && (
        <div style={styles.imageContainer}>
          <img
            src={listing.images[imgIndex]}
            alt={listing.title}
            style={styles.image}
          />
          
          {/* Image Navigation */}
          {listing.images.length > 1 && (
            <>
              <button
                onClick={showPrev}
                style={{...styles.navButton, left: LAYOUT.spacing.sm}}
                aria-label="Previous image"
              >
                ←
              </button>
              <button
                onClick={showNext}
                style={{...styles.navButton, right: LAYOUT.spacing.sm}}
                aria-label="Next image"
              >
                →
              </button>
              
              {/* Image Indicators */}
              <div style={styles.indicators}>
                {listing.images.map((_, index) => (
                  <div
                    key={index}
                    style={{
                      ...styles.indicator,
                      backgroundColor: index === imgIndex ? COLORS.primary : COLORS.gray,
                    }}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Content Section */}
      <div style={styles.content}>
        {/* Title and Description */}
        <div style={styles.header}>
          <h3 style={styles.title}>{listing.title}</h3>
          {listing.description && (
            <p style={styles.description}>
              {listing.description.slice(0, 80)}...
            </p>
          )}
        </div>

        {/* Price and Category */}
        <div style={styles.priceSection}>
          <span style={styles.price}>${listing.price}</span>
          <span style={styles.category}>{listing.category}</span>
        </div>

        {/* Seller Info */}
        {listing.seller && (
          <div style={styles.sellerInfo}>
            <div style={styles.sellerName}>
              {listing.seller.name || 'Anonymous Seller'}
            </div>
          </div>
        )}

        {/* Actions */}
        <div style={styles.actions}>
          <PurchaseButton listing={listing} compact={true} />
        </div>
      </div>
    </div>
  );
}

const styles = {
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: '200px',
    backgroundColor: COLORS.grayLight,
    overflow: 'hidden',
    borderRadius: '12px 12px 0 0',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  navButton: {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    border: 'none',
    borderRadius: '50%',
    width: '32px',
    height: '32px',
    cursor: 'pointer',
    fontSize: '14px',
    color: COLORS.text.primary,
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.2s ease',
    zIndex: 2,
  },
  indicators: {
    position: 'absolute',
    bottom: LAYOUT.spacing.sm,
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: LAYOUT.spacing.xs,
    zIndex: 2,
  },
  indicator: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    transition: 'all 0.2s ease',
  },
  content: {
    padding: CARD_STYLES.padding.md,
    display: 'flex',
    flexDirection: 'column',
    gap: LAYOUT.spacing.md,
  },
  header: {
    marginBottom: LAYOUT.spacing.sm,
  },
  title: {
    ...TYPOGRAPHY.heading3,
    fontSize: '1.125rem',
    marginBottom: LAYOUT.spacing.xs,
    lineHeight: 1.3,
  },
  description: {
    ...TYPOGRAPHY.caption,
    color: COLORS.text.secondary,
    marginBottom: 0,
    lineHeight: 1.4,
  },
  priceSection: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: LAYOUT.spacing.sm,
  },
  price: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: COLORS.primary,
  },
  category: {
    fontSize: '0.75rem',
    color: COLORS.text.muted,
    backgroundColor: COLORS.grayLight,
    padding: `${LAYOUT.spacing.xs} ${LAYOUT.spacing.sm}`,
    borderRadius: '12px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  sellerInfo: {
    marginBottom: LAYOUT.spacing.sm,
  },
  sellerName: {
    fontSize: '0.875rem',
    color: COLORS.text.secondary,
    fontWeight: '500',
  },
  actions: {
    marginTop: 'auto',
  },
};

export default ListingCard;
