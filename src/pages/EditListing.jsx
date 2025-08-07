// src/pages/EditListing.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db, auth } from "../services/firebase";
import { onAuthStateChanged } from "firebase/auth";

function EditListing() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  // Listen for auth state and fetch listing
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!currentUser) return;
    const fetchListing = async () => {
      try {
        const docRef = doc(db, "listings", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.userId !== currentUser.uid) {
            alert("You are not authorized to edit this listing.");
            navigate("/my-listings");
            return;
          }
          setListing(data);
        } else {
          alert("Listing not found.");
          navigate("/my-listings");
        }
      } catch (error) {
        console.error("Error fetching listing:", error);
        alert("Failed to load listing.");
      } finally {
        setLoading(false);
      }
    };
    fetchListing();
  }, [id, navigate, currentUser]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const docRef = doc(db, "listings", id);
      await updateDoc(docRef, {
        name: listing.name,
        description: listing.description,
        price: parseFloat(listing.price),
        category: listing.category,
      });

      alert("Listing updated successfully!");
      navigate("/my-listings");
    } catch (error) {
      console.error("Error updating listing:", error);
      alert("Failed to update listing.");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;
  if (!listing) return null;

  return (
    <form onSubmit={handleUpdate} style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Edit Listing</h2>
      <input
        placeholder="Title"
        value={listing.title}
        onChange={(e) => setListing({ ...listing, title: e.target.value })}
        required
      /><br /><br />
      <textarea
        placeholder="Description"
        value={listing.description}
        onChange={(e) => setListing({ ...listing, description: e.target.value })}
        required
      /><br /><br />
      <input
        type="number"
        placeholder="Price"
        value={listing.price}
        onChange={(e) => setListing({ ...listing, price: e.target.value })}
        required
      /><br /><br />
      <input
        placeholder="Category"
        value={listing.category}
        onChange={(e) => setListing({ ...listing, category: e.target.value })}
        required
      /><br /><br />
      <button type="submit">Update Listing</button>
    </form>
  );
}

export default EditListing;
