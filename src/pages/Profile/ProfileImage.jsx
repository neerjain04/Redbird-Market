import React from 'react';
import { styles } from './styles';

const ProfileImage = ({ src, alt }) => {
  return (
    <img
      src={src || '/default-avatar.png'}
      alt={alt || 'profile'}
      style={styles.profileImage}
    />
  );
};

export default ProfileImage;