import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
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
import VerifyEmail from "./pages/VerifyEmail";
import DebugFirebase from "./pages/DebugFirebase";
import Transactions from "./pages/Transactions";
import SellerSuccess from "./pages/SellerSuccess";
import SellerRetry from "./pages/SellerRetry";
import SellerDashboard from "./components/SellerDashboard";
import SellerOnboardingPage from "./pages/SellerOnboardingPage";

import { auth } from "./services/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

// Remove AuthRedirect - let React Router handle navigation naturally

// Component to clear authentication state for debugging
function ClearAuth() {
  const clearAuth = async () => {
    try {
      await signOut(auth);
      localStorage.clear();
      sessionStorage.clear();
      alert("Authentication cleared! Reload the page.");
      window.location.reload();
    } catch (error) {
      alert("Error clearing auth: " + error.message);
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Clear Authentication State</h2>
      <p>This will sign you out and clear all local authentication data.</p>
      <button 
        onClick={clearAuth}
        style={{ 
          padding: '12px 24px', 
          fontSize: '16px', 
          backgroundColor: '#d50032', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Clear Auth State
      </button>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    console.log("🎯 Setting up auth state listener...");
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log("🔥 Auth state changed:", currentUser ? {
        uid: currentUser.uid,
        email: currentUser.email,
        emailVerified: currentUser.emailVerified,
        providerId: currentUser.providerData?.[0]?.providerId
      } : "❌ No user");
      
      console.log("🌐 Environment:", process.env.REACT_APP_USE_EMULATORS === "true" ? "EMULATOR" : "PRODUCTION");
      console.log("🔧 Firebase Auth instance:", auth.app.options.projectId);
      
      // Calculate and update isVerified state
      const verified = !!(currentUser && currentUser.emailVerified);
      console.log("✅ Auth state updated, isVerified will be:", verified);
      
      setUser(currentUser);
      setIsVerified(verified);
      setAuthChecked(true);
    });
    return () => unsubscribe();
  }, []);

  // isVerified is now managed as state

  if (!authChecked) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '18px',
        color: '#666'
      }}>
        Loading authentication...
      </div>
    );
  }
  return (
    <Router>
      <Navbar user={isVerified ? user : null} needsVerify={user && !user.emailVerified} />
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/profile" element={isVerified ? <Profile user={user} /> : <Navigate to="/login" />} />
        <Route path="/edit-profile" element={isVerified ? <EditProfile user={user} /> : <Navigate to="/login" />} />
        <Route path="/login" element={isVerified ? <Navigate to="/market" /> : <Login />} />
        <Route path="/signup" element={isVerified ? <Navigate to="/market" /> : <Signup />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/debug-firebase" element={<DebugFirebase />} />
        <Route path="/clear-auth" element={<ClearAuth />} />
        <Route path="/market" element={isVerified ? <Market /> : <Navigate to="/login" />} />
        <Route path="/add-listing" element={isVerified ? <AddListing /> : <Navigate to="/login" />} />
        <Route path="/my-listings" element={isVerified ? <ViewMyListings /> : <Navigate to="/login" />} />
        <Route path="/edit-listing/:id" element={isVerified ? <EditListing /> : <Navigate to="/login" />} />
        <Route path="/listing/:id" element={isVerified ? <ListingDetails /> : <Navigate to="/login" />} />
        <Route path="/direct" element={isVerified ? <Messages /> : <Navigate to="/login" />} />
        <Route path="/direct/:threadId" element={isVerified ? <DirectPage /> : <Navigate to="/login" />} />
        <Route path="/notifications" element={isVerified ? <NotificationsPage /> : <Navigate to="/login" />} />
        <Route path="/calendar" element={isVerified ? <CalendarPage /> : <Navigate to="/login" />} />
        <Route path="/transactions" element={isVerified ? <Transactions /> : <Navigate to="/login" />} />
        <Route path="/seller-success" element={isVerified ? <SellerSuccess /> : <Navigate to="/login" />} />
        <Route path="/seller-retry" element={isVerified ? <SellerRetry /> : <Navigate to="/login" />} />
        <Route path="/seller-dashboard" element={isVerified ? <SellerDashboard /> : <Navigate to="/login" />} />
        <Route path="/seller-onboarding" element={isVerified ? <SellerOnboardingPage /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;