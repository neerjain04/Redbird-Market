// ImageGallery.jsx
// Component for displaying and navigating listing images

import React from 'react';
import { styles } from './styles';

const ImageGallery = ({ images, imgIndex, onPrevious, onNext, onSelectImage }) => {
  if (!images || images.length === 0) {
    return (
      <div style={styles.noImagesPlaceholder}>
        <span>No images</span>
      </div>
    );
  }

  return (
    <div style={styles.imageSection}>
      {/* Main image display */}
      <div style={styles.imageContainer}>
        <img
          src={images[imgIndex]}
          alt={`listing-img-${imgIndex}`}
          style={styles.mainImage}
        />
        
        {/* Navigation arrows (only show if multiple images) */}
        {images.length > 1 && (
          <>
            <button
              onClick={onPrevious}
              style={{ ...styles.navigationButton, ...styles.prevButton }}
              aria-label="Previous image"
            >
              &lt;
            </button>
            <button
              onClick={onNext}
              style={{ ...styles.navigationButton, ...styles.nextButton }}
              aria-label="Next image"
            >
              &gt;
            </button>
          </>
        )}
      </div>
      
      {/* Image thumbnails */}
      <div style={styles.thumbnailContainer}>
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`thumb-${i}`}
            style={{
              ...styles.thumbnail,
              ...(imgIndex === i ? styles.thumbnailActive : styles.thumbnailInactive)
            }}
            onClick={() => onSelectImage(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;