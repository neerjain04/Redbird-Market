import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db, storage } from '../../services/firebase';
import { doc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { getUserById } from '../../utils/userUtils';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export const useProfileEdit = () => {
  const [name, setName] = useState('');
  const [photoFile, setPhotoFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Load current user profile info on mount
  useEffect(() => {
    const loadUserProfile = async () => {
      const u = auth.currentUser;
      if (!u) {
        navigate('/login');
        return;
      }

      try {
        const userObj = await getUserById(u.uid);
        if (userObj) {
          setName(userObj.name || '');
        } else {
          // If user doc doesn't exist, create it
          const refDoc = doc(db, 'users', u.uid);
          await setDoc(refDoc, {
            name: u.displayName || '',
            email: u.email,
            joinedAt: serverTimestamp(),
            profilePic: ''
          }, { merge: true });
          setName(u.displayName || '');
        }
      } catch (error) {
        console.error('Error loading user profile:', error);
      } finally {
        setLoading(false);
      }
    };

    loadUserProfile();
  }, [navigate]);

  // Handle profile save (name and optional new photo)
  const handleSave = async (e) => {
    e.preventDefault();
    const u = auth.currentUser;
    if (!u) return;

    try {
      setSaving(true);

      // Upload new profile photo if selected
      let photoURL;
      if (photoFile) {
        const ext = photoFile.name.split('.').pop() || 'jpg';
        const storageRef = ref(storage, `profilePics/${u.uid}.${ext}`);
        await uploadBytes(storageRef, photoFile);
        photoURL = await getDownloadURL(storageRef);
      }

      // Update Firestore user document
      const updates = {
        name: name.trim(),
        lastUpdatedAt: serverTimestamp(),
      };
      if (photoURL) updates.profilePic = photoURL;

      await updateDoc(doc(db, 'users', u.uid), updates);

      alert('Profile updated!');
      navigate('/profile');
    } catch (err) {
      alert(`Failed to update profile: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    navigate('/profile');
  };

  return {
    name,
    setName,
    photoFile,
    setPhotoFile,
    saving,
    loading,
    handleSave,
    handleCancel
  };
};