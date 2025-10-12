
// Profile.jsx
// Displays the current user's profile information and allows navigation to edit profile.

import React, { useEffect, useState } from "react";
import { auth } from "../services/firebase";
import { getUserById } from "../utils/userUtils";
import { useNavigate } from "react-router-dom";
import { COLORS, LAYOUT, TYPOGRAPHY, BUTTON_STYLES, PAGE_STYLES, LOADING_STYLES } from "../constants";

function Profile() {
  // State for user profile data
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  // Fetch user profile info on mount and poll for updates
  useEffect(() => {
    const load = async () => {
      const user = auth.currentUser;
      if (!user) return navigate("/login");
      const userObj = await getUserById(user.uid);
      setUserData(userObj || { name: user.displayName || "New User", email: user.email });
    };
    load();
    // Poll for profile updates every 3 seconds
    const interval = setInterval(load, 3000);
    return () => clearInterval(interval);
  }, [navigate]);

  if (!userData) return (
    <div style={LOADING_STYLES.container}>
      <div style={LOADING_STYLES.spinner}></div>
      <div style={LOADING_STYLES.text}>Loading your profile...</div>
    </div>
  );

  // Modern, spacious profile card with proper white space
  return (
    <div style={PAGE_STYLES.container}>
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '60vh'
      }}>
        <div style={{
          ...PAGE_STYLES.content,
          maxWidth: '500px',
          textAlign: 'center',
          padding: LAYOUT.spacing.xxxl
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: LAYOUT.spacing.lg
          }}>
            <img
              src={userData.profilePic || "/default-avatar.png"}
              alt="profile"
              style={{
                width: '120px',
                height: '120px',
                borderRadius: LAYOUT.borderRadius.full,
                objectFit: 'cover',
                border: `3px solid ${COLORS.primary}`,
                backgroundColor: COLORS.grayLight
              }}
            />
            <div style={{ textAlign: 'center' }}>
              <h2 style={{
                ...TYPOGRAPHY.heading2,
                color: COLORS.primary,
                marginBottom: LAYOUT.spacing.sm
              }}>
                {userData.name}
              </h2>
              <p style={{
                ...TYPOGRAPHY.body,
                color: COLORS.text.secondary,
                marginBottom: 0
              }}>
                {userData.email}
              </p>
              {userData.joinedAt?.toDate && (
                <small style={{
                  ...TYPOGRAPHY.caption,
                  color: COLORS.text.muted,
                  marginTop: LAYOUT.spacing.sm,
                  display: 'block'
                }}>
                  Member since {userData.joinedAt.toDate().toLocaleDateString()}
                </small>
              )}
            </div>
            <button
              style={{
                ...BUTTON_STYLES.primary,
                marginTop: LAYOUT.spacing.lg,
                padding: '12px 32px',
                fontSize: '16px'
              }}
              onClick={() => navigate("/edit-profile")}
            >
              Edit Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
