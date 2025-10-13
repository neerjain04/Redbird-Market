// EditListingForm.jsx
// Form component for editing listing details

import React from 'react';
import { styles } from './styles';
import ImageManager from './ImageManager';

const EditListingForm = ({
  listing,
  updating,
  previews,
  onFieldChange,
  onRemoveImage,
  onNewImages,
  onSubmit
}) => {
  const handleInputChange = (field) => (e) => {
    onFieldChange(field, e.target.value);
  };

  const buttonStyle = {
    ...styles.submitButton,
    ...(updating ? styles.submitButtonDisabled : {})
  };

  return (
    <form onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={listing.title}
        onChange={handleInputChange('title')}
        required
        style={styles.input}
      />

      <textarea
        placeholder="Description"
        value={listing.description}
        onChange={handleInputChange('description')}
        required
        style={styles.textarea}
      />

      <input
        type="number"
        placeholder="Price"
        value={listing.price}
        onChange={handleInputChange('price')}
        required
        min="0"
        step="0.01"
        style={styles.input}
      />

      <input
        type="text"
        placeholder="Category"
        value={listing.category}
        onChange={handleInputChange('category')}
        required
        style={styles.input}
      />

      <ImageManager
        previews={previews}
        onRemoveImage={onRemoveImage}
        onNewImages={onNewImages}
      />

      <button
        type="submit"
        style={buttonStyle}
        disabled={updating}
      >
        {updating ? "Updating..." : "Update Listing"}
      </button>
    </form>
  );
};

export default EditListingForm;