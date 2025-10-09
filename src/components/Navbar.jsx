import React, { useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../services/firebase";
import { signOut } from "firebase/auth";
import { COLORS } from "../constants";

const Navbar = React.memo(({ user, needsVerify }) => {
  const navigate = useNavigate();

  const handleLogout = useCallback(async () => {
    try {
      await signOut(auth);
      alert("You have been logged out.");
      navigate("/");
    } catch (error) {
      alert("Failed to log out.");
    }
  }, [navigate]);

  const goToHome = useCallback(() => {
    if (user && user.emailVerified) {
      navigate("/market");
    } else {
      navigate("/");
    }
  }, [user, navigate]);

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo} onClick={goToHome}>
        Redbird Market
      </div>
      <div style={styles.links}>

        {user && (
          <>
            <Link to="/seller-dashboard" style={styles.link}>Dashboard</Link>
            <Link to="/add-listing" style={styles.link}>Add Listing</Link>
            <Link to="/my-listings" style={styles.link}>My Listings</Link>
            <Link to="/transactions" style={styles.link}>Transactions</Link>
            <Link to="/direct" style={styles.link}>Messages</Link>
            <Link to="/notifications" style={styles.link}>Notifications</Link>
            <Link to="/calendar" style={styles.link}>Calendar</Link>
            <Link to="/profile" style={styles.link}>Profile</Link>
          </>
        )}
        {user && (
          <button onClick={handleLogout} style={styles.button}>Logout</button>
        )}
      </div>
    </nav>
  );
});

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: COLORS.primary,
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
    color: COLORS.primary,
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  }
};

export default Navbar;
