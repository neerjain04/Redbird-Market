// ListingActions.jsx
// Action buttons component for edit and delete operations

import React from 'react';
import { styles } from './styles';

const ListingActions = ({ listingId, onEdit, onDelete }) => {
  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit(listingId);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(listingId);
  };

  return (
    <div style={styles.actionsContainer}>
      <button
        onClick={handleEdit}
        style={styles.editButton}
      >
        Edit
      </button>
      <button
        onClick={handleDelete}
        style={styles.deleteButton}
      >
        Delete
      </button>
    </div>
  );
};

export default ListingActions;