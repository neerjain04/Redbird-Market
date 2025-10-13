import React from 'react';
import { styles } from './styles';

const ProfileInfo = ({ userData }) => {
  return (
    <div style={styles.profileInfo}>
      <h2 style={styles.profileName}>
        {userData.name}
      </h2>
      <p style={styles.profileEmail}>
        {userData.email}
      </p>
      {userData.joinedAt?.toDate && (
        <small style={styles.memberSince}>
          Member since {userData.joinedAt.toDate().toLocaleDateString()}
        </small>
      )}
    </div>
  );
};

export default ProfileInfo;