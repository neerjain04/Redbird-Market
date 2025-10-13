// ImageManager.jsx  
// Component for handling image upload, preview, and removal

import React from 'react';
import { styles } from './styles';

const ImageManager = ({ previews, onRemoveImage, onNewImages }) => {
  const handleFileChange = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onNewImages(files);
    }
  };

  return (
    <div style={styles.imageUploadContainer}>
      <label style={styles.imageUploadLabel}>
        Images (up to 10)
      </label>
      
      <input
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        style={styles.imageUploadInput}
      />
      
      <div style={styles.imageUploadHint}>
        Add new images or remove existing ones below.
      </div>
      
      {previews.length > 0 && (
        <div style={styles.imagePreviewContainer}>
          {previews.map((src, index) => (
            <ImagePreview
              key={index}
              src={src}
              onRemove={() => onRemoveImage(src)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const ImagePreview = ({ src, onRemove }) => {
  const getImageSrc = (src) => {
    return typeof src === 'string' ? src : URL.createObjectURL(src);
  };

  return (
    <div style={styles.imagePreviewItem}>
      <img
        src={getImageSrc(src)}
        alt="preview"
        style={styles.imagePreview}
      />
      <button
        type="button"
        onClick={onRemove}
        style={styles.removeImageButton}
        aria-label="Remove image"
      >
        &#10005;
      </button>
    </div>
  );
};

export default ImageManager;