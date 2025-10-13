import React from 'react';
import { useProfile } from './useProfile';
import ProfileCard from './ProfileCard';
import LoadingState from './LoadingState';
import { styles } from './styles';

const Profile = () => {
  const { userData, loading, handleEditProfile } = useProfile();

  if (loading || !userData) {
    return <LoadingState />;
  }

  return (
    <div style={styles.container}>
      <div style={styles.profileContainer}>
        <ProfileCard 
          userData={userData}
          onEditProfile={handleEditProfile}
        />
      </div>
    </div>
  );
};

export default Profile;