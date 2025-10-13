// EditListing.jsx
// Main component for editing existing listings

import React from 'react';
import { styles } from './styles';
import useEditListing from './useEditListing';
import LoadingState from './LoadingState';
import EditListingForm from './EditListingForm';

const EditListing = () => {
  const {
    listing,
    loading,
    updating,
    previews,
    updateListingField,
    handleRemoveImage,
    handleNewImages,
    handleUpdate
  } = useEditListing();

  if (loading) {
    return <LoadingState />;
  }

  if (!listing) {
    return null;
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Edit Listing</h2>
      
      <EditListingForm
        listing={listing}
        updating={updating}
        previews={previews}
        onFieldChange={updateListingField}
        onRemoveImage={handleRemoveImage}
        onNewImages={handleNewImages}
        onSubmit={handleUpdate}
      />
    </div>
  );
};

export default EditListing;