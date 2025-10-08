import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../services/firebase";
import { signOut } from "firebase/auth";

// Navbar displays the top navigation bar for the app.
// Shows links based on authentication state and handles logout.
function Navbar({ user, needsVerify }) {
  const navigate = useNavigate();

  // Logs out the current user and navigates to the home page
  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("You have been logged out.");
      navigate("/");
    } catch (error) {
      console.error("Logout Error:", error);
      alert("Failed to log out.");
    }
  };

  // Navigates to the market if logged in, otherwise welcome page
  const goToProfile = () => {
    if (user) {
      navigate("/market");
    } else {
      navigate("/");
    }
  };

  return (
    <nav style={styles.navbar}>
      {/* Logo section, navigates to market or home */}
      <div style={styles.logo} onClick={goToProfile}>
        Redbird Market
      </div>
      <div style={styles.links}>
        {needsVerify && !user && (
          <div style={{ color: '#ffd166', fontSize: 14, fontWeight: 600, marginRight: 18 }}>
            Verify your email to unlock features.
          </div>
        )}
        {/* Show navigation links if user is logged in */}
        {user && (
          <>
            <Link to="/add-listing" style={styles.link}>Add Listing</Link>
            <Link to="/my-listings" style={styles.link}>My Listings</Link>
            <Link to="/direct" style={styles.link}>Messages</Link>
            <Link to="/notifications" style={styles.link}>Notifications</Link>
            <Link to="/calendar" style={styles.link}>Calendar</Link>
            <Link to="/profile" style={styles.link}>Profile</Link>
          </>
        )}
        {/* Logout button for authenticated users */}
        {user && (
          <button onClick={handleLogout} style={styles.button}>Logout</button>
        )}
      </div>
    </nav>
  );
}

// Inline styles for Navbar
const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#990000",
    color: "white"
  },
  logo: {
    fontSize: "24px",
    fontWeight: "bold",
    cursor: "pointer"
  },
  links: {
    display: "flex",
    gap: "15px",
    alignItems: "center"
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold"
  },
  button: {
    padding: "6px 12px",
    backgroundColor: "white",
    color: "#990000",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  }
};

export default Navbar;
