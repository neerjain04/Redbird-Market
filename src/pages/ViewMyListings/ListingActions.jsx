// ListingActions.jsx
// Action buttons component for edit and delete operations

import React from 'react';
import { styles } from './styles';

// Modern SVG Icons
const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ListingActions = ({ listingId, onEdit, onDelete, onMarkSold }) => {
  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit(listingId);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(listingId);
  };

  const handleMarkSold = (e) => {
    e.stopPropagation();
    onMarkSold(listingId);
  };

  return (
    <div style={styles.actionsContainer}>
      <button
        onClick={handleMarkSold}
        style={styles.soldButton}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#22c55e';
          e.currentTarget.style.color = '#FFFFFF';
          e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#FFFFFF';
          e.currentTarget.style.color = '#22c55e';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        <CheckIcon />
        <span>Mark as Sold</span>
      </button>
      <button
        onClick={handleEdit}
        style={styles.editButton}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#CE1126';
          e.currentTarget.style.color = '#FFFFFF';
          e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#FFFFFF';
          e.currentTarget.style.color = '#CE1126';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        <EditIcon />
        <span>Edit</span>
      </button>
      <button
        onClick={handleDelete}
        style={styles.deleteButton}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#dc3545';
          e.currentTarget.style.borderColor = '#dc3545';
          e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.borderColor = '#dc3545';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        <TrashIcon />
        <span>Delete</span>
      </button>
    </div>
  );
};

export default ListingActions;