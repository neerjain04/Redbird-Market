// src/pages/AddListing/ListingForm.jsx
import React from 'react';
import { addListingStyles } from './styles';
import ImageUpload from './ImageUpload';

const ListingForm = ({ 
  formData, 
  handleChange, 
  handleSubmit, 
  files, 
  setFiles,
  previews,
  setPreviews,
  error, 
  setError,
  loading 
}) => {
  return (
    <div style={addListingStyles.container}>
      <h2 style={addListingStyles.title}>Add a New Listing</h2>
      
      {error && (
        <div style={addListingStyles.errorMessage}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={addListingStyles.form}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
          style={addListingStyles.input}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
          style={addListingStyles.textarea}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
          min="0"
          step="0.01"
          style={addListingStyles.input}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
          style={addListingStyles.input}
        />

        <ImageUpload 
          files={files}
          setFiles={setFiles}
          previews={previews}
          setPreviews={setPreviews}
          error={error}
          setError={setError}
          loading={loading}
        />

        <button 
          type="submit" 
          disabled={loading}
          style={{
            ...addListingStyles.submitButton,
            ...(loading ? addListingStyles.submitButtonDisabled : {})
          }}
        >
          {loading ? "Creating Listing..." : "Create Listing"}
        </button>
      </form>
    </div>
  );
};

export default ListingForm;