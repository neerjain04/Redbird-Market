import React from 'react';
import { styles } from './styles';

const ProfileForm = ({ 
  name, 
  setName, 
  photoFile, 
  setPhotoFile, 
  onSubmit, 
  saving,
  onCancel 
}) => {
  return (
    <form onSubmit={onSubmit}>
      <h2 style={styles.title}>Edit Profile</h2>

      <label style={styles.label}>Display Name</label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        style={styles.input}
        placeholder="Your name"
      />

      <label style={{...styles.label, ...styles.photoLabelSpacing}}>
        Profile Photo
      </label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
        style={styles.fileInput}
      />

      {photoFile && (
        <div style={styles.previewContainer}>
          <img 
            src={URL.createObjectURL(photoFile)} 
            alt="preview" 
            style={styles.previewImage}
          />
        </div>
      )}

      <div style={styles.actionsContainer}>
        <button 
          type="button" 
          style={styles.cancelButton} 
          onClick={onCancel}
        >
          Cancel
        </button>
        <button 
          type="submit" 
          style={saving ? styles.saveButtonDisabled : styles.saveButton}
          disabled={saving}
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
};

export default ProfileForm;