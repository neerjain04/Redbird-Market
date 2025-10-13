import React from 'react';
import { useProfileEdit } from './useProfileEdit';
import ProfileForm from './ProfileForm';
import LoadingState from './LoadingState';
import { styles } from './styles';

const EditProfile = () => {
  const {
    name,
    setName,
    photoFile,
    setPhotoFile,
    saving,
    loading,
    handleSave,
    handleCancel
  } = useProfileEdit();

  if (loading) {
    return <LoadingState />;
  }

  return (
    <div style={styles.outerContainer}>
      <div style={styles.container}>
        <ProfileForm
          name={name}
          setName={setName}
          photoFile={photoFile}
          setPhotoFile={setPhotoFile}
          onSubmit={handleSave}
          saving={saving}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
};

export default EditProfile;