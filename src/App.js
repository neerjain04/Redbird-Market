// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Market from "./pages/Market";
import AddListing from "./pages/AddListing";
import ViewMyListings from "./pages/ViewMyListings";
import EditListing from "./pages/EditListing";
import { auth } from "./services/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";

function App() {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthChecked(true);
    });
    return () => unsubscribe();
  }, []);

  if (!authChecked) return <p>Loading...</p>;

  return (
    <Router>
      <Navbar user={user} />
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/home" element={<Home user={user} />} />
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/home" />} />
        <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/home" />} />
        <Route path="/market" element={<Market />} />
        <Route path="/add-listing" element={user ? <AddListing /> : <Navigate to="/login" />} />
        <Route path="/my-listings" element={user ? <ViewMyListings /> : <Navigate to="/login" />} />
        <Route path="/edit-listing/:id" element={user ? <EditListing /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;