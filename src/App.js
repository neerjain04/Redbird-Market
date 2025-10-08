// src/App.js

// React core imports
import React, { useEffect, useState } from "react";

// React Router imports for navigation
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Page and component imports
import Welcome from "./pages/Welcome";
import Navbar from "./components/Navbar";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Market from "./pages/Market";
import AddListing from "./pages/AddListing";
import ViewMyListings from "./pages/ViewMyListings";
import EditListing from "./pages/EditListing";
import ListingDetails from "./pages/ListingDetails";
import Messages from "./pages/Messages";
import DirectPage from "./pages/DirectPage";
import NotificationsPage from "./pages/NotificationsPage";
import CalendarPage from "./pages/CalendarPage";

// Firebase authentication imports
import { auth } from "./services/firebase";
import { onAuthStateChanged } from "firebase/auth";


// Main App component that handles authentication state and routing
function App() {
  // State to store the current user (null if not logged in)
  const [user, setUser] = useState(null);
  // State to track if authentication check is complete
  const [authChecked, setAuthChecked] = useState(false);

  // Listen for authentication state changes (login/logout)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthChecked(true);
    });
    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  const isVerified = !!(user && user.emailVerified);

  // Show loading message until authentication check is complete
  if (!authChecked) return <p>Loading...</p>;

  // Set up application routes using React Router
  return (
    <Router>
      {/* Navbar is always visible, receives user info as prop */}
  <Navbar user={isVerified ? user : null} needsVerify={user && !user.emailVerified} />
      <Routes>
        {/* Public welcome page */}
        <Route path="/" element={<Welcome />} />

        {/* Profile page, requires user prop */}
  <Route path="/profile" element={isVerified ? <Profile user={user} /> : <Navigate to="/login" />} />

        {/* Edit profile, only accessible if logged in */}
  <Route path="/edit-profile" element={isVerified ? <EditProfile user={user} /> : <Navigate to="/login" />} />

        {/* Login page, redirect to market if already logged in */}
        <Route path="/login" element={<Login />} />

        {/* Signup page, redirect to login if already logged in */}
        <Route path="/signup" element={<Signup />} />

        {/* Marketplace page, public */}
  <Route path="/market" element={isVerified ? <Market /> : <Navigate to="/login" />} />

        {/* Add listing, only accessible if logged in */}
  <Route path="/add-listing" element={isVerified ? <AddListing /> : <Navigate to="/login" />} />

        {/* View user's own listings, only accessible if logged in */}
  <Route path="/my-listings" element={isVerified ? <ViewMyListings /> : <Navigate to="/login" />} />

        {/* Edit a specific listing, only accessible if logged in */}
  <Route path="/edit-listing/:id" element={isVerified ? <EditListing /> : <Navigate to="/login" />} />

        {/* View details for a specific listing */}
  <Route path="/listing/:id" element={isVerified ? <ListingDetails /> : <Navigate to="/login" />} />

        {/* Messaging page, only accessible if logged in */}
  <Route path="/direct" element={isVerified ? <Messages /> : <Navigate to="/login" />} />

        {/* Direct chat page for a specific conversation */}
  <Route path="/direct/:threadId" element={isVerified ? <DirectPage /> : <Navigate to="/login" />} />

        {/* Notifications page for invites and responses */}
  <Route path="/notifications" element={isVerified ? <NotificationsPage /> : <Navigate to="/login" />} />

        {/* Calendar page, only accessible if logged in */}
  <Route path="/calendar" element={isVerified ? <CalendarPage /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;