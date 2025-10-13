import React from 'react';
import ProfileImage from './ProfileImage';
import ProfileInfo from './ProfileInfo';
import { styles } from './styles';

const ProfileCard = ({ userData, onEditProfile }) => {
  return (
    <div style={styles.profileCard}>
      <div style={styles.profileContent}>
        <ProfileImage 
          src={userData.profilePic}
          alt="profile"
        />
        
        <ProfileInfo userData={userData} />
        
        <button
          style={styles.editButton}
          onClick={onEditProfile}
        >
          Edit Profile
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;