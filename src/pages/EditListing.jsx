// src/pages/EditListing.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { storage } from "../services/firebase";
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { db, auth } from "../services/firebase";
import { onAuthStateChanged } from "firebase/auth";

function EditListing() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [newImages, setNewImages] = useState([]);
  const [previews, setPreviews] = useState([]);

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
          if ((data.createdBy || data.userId) !== currentUser.uid) {
            alert("You are not authorized to edit this listing.");
            navigate("/my-listings");
            return;
          }
          setListing(data);
          setPreviews(data.images || []);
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

  const handleRemoveImage = (url) => {
    setPreviews(previews.filter((img) => img !== url));
  };

  const handleNewImages = (e) => {
    const files = Array.from(e.target.files || []);
    if (previews.length + files.length > 10) {
      alert("You can have up to 10 images.");
      return;
    }
    setNewImages(files);
    setPreviews([...previews, ...files.map(f => URL.createObjectURL(f))]);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const docRef = doc(db, "listings", id);
      let imageUrls = (listing.images || []).filter((url) => previews.includes(url));

      // Remove deleted images from storage
      for (const url of (listing.images || [])) {
        if (!previews.includes(url)) {
          try {
            const path = decodeURIComponent(url.split("/o/")[1].split("?")[0]);
            await deleteObject(ref(storage, path));
          } catch {}
        }
      }

      // Upload new images
      if (newImages.length > 0) {
        for (const file of newImages) {
          const fileRef = ref(storage, `images/listings/${id}/${Date.now()}-${file.name}`);
          await uploadBytes(fileRef, file);
          const url = await getDownloadURL(fileRef);
          imageUrls.push(url);
        }
      }

      await updateDoc(docRef, {
        title: listing.title,
        description: listing.description,
        price: parseFloat(listing.price),
        category: listing.category,
        images: imageUrls,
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
      <div style={{ margin: "16px 0" }}>
        <label>Images (up to 10):</label>
        <input type="file" accept="image/*" multiple onChange={handleNewImages} />
        <div style={{ display: "flex", gap: 8, marginTop: 8, overflowX: "auto", justifyContent: "center" }}>
          {previews.map((src, i) => (
            <div key={i} style={{ position: "relative" }}>
              <img src={typeof src === 'string' ? src : URL.createObjectURL(src)} alt="preview" style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 4, border: "1px solid #ccc" }} />
              <button type="button" onClick={() => handleRemoveImage(src)} style={{ position: "absolute", top: 0, right: 0, background: "#fff", border: "none", borderRadius: "50%", cursor: "pointer", padding: 2 }}>✕</button>
            </div>
          ))}
        </div>
      </div>
      <button type="submit">Update Listing</button>
    </form>
  );
}

export default EditListing;
