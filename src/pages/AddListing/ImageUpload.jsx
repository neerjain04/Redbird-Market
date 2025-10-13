// src/pages/AddListing/ImageUpload.jsx
import React, { useRef } from 'react';
import { addListingStyles } from './styles';

const ImageUpload = ({ 
  files, 
  setFiles, 
  previews, 
  setPreviews, 
  error, 
  setError, 
  loading 
}) => {
  const dropRef = useRef();

  const handleFiles = (e) => {
    setError("");
    const selected = Array.from(e.target.files || []);
    if (files.length + selected.length > 10) {
      setError("You can upload up to 10 images.");
      return;
    }
    setFiles(prev => [...prev, ...selected]);
    setPreviews(prev => [...prev, ...selected.map(file => URL.createObjectURL(file))]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setError("");
    const dropped = Array.from(e.dataTransfer.files || []);
    if (files.length + dropped.length > 10) {
      setError("You can upload up to 10 images.");
      return;
    }
    setFiles(prev => [...prev, ...dropped]);
    setPreviews(prev => [...prev, ...dropped.map(file => URL.createObjectURL(file))]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleRemoveImage = (idx) => {
    setFiles(files.filter((_, i) => i !== idx));
    setPreviews(previews.filter((_, i) => i !== idx));
  };

  return (
    <div
      style={addListingStyles.fileUploadArea}
      ref={dropRef}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <label style={addListingStyles.fileUploadLabel}>
        Images (up to 10)
      </label>
      
      <input
        type="file"
        accept="image/*"
        multiple
        onChange={handleFiles}
        disabled={loading}
        style={addListingStyles.fileInput}
      />
      
      <div style={addListingStyles.fileUploadText}>
        Drag and drop images here, or click to select files
      </div>
      
      {files.length > 0 && (
        <div style={addListingStyles.fileUploadText}>
          Selected: {files.length} image{files.length !== 1 ? 's' : ''}
        </div>
      )}

      {previews.length > 0 && (
        <div style={addListingStyles.previewContainer}>
          {previews.map((preview, idx) => (
            <div key={idx} style={addListingStyles.previewItem}>
              <img
                src={preview}
                alt={`Preview ${idx + 1}`}
                style={addListingStyles.previewImage}
              />
              <button
                type="button"
                onClick={() => handleRemoveImage(idx)}
                style={addListingStyles.removeButton}
                disabled={loading}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUpload;