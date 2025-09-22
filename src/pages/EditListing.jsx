// EditListing.jsx
// Allows a user to edit an existing listing, including updating details and managing up to 10 images.

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { storage } from "../services/firebase";
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { db } from "../services/firebase";

function EditListing() {
  const { id } = useParams(); // Listing ID from URL
  const navigate = useNavigate();

  // State for listing data, loading, and images
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newImages, setNewImages] = useState([]); // New images to upload
  const [previews, setPreviews] = useState([]);   // Preview URLs for all images

  // Fetch the listing data (user is already authenticated and authorized by navigation)
  useEffect(() => {
    const fetchListing = async () => {
      try {
        const docRef = doc(db, "listings", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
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
  }, [id, navigate]);

  // Remove an image from the preview list
  const handleRemoveImage = (url) => {
    setPreviews(previews.filter((img) => img !== url));
  };

  // Handle new image file selection (up to 10 images total)
  const handleNewImages = (e) => {
    const files = Array.from(e.target.files || []);
    if (previews.length + files.length > 10) {
      alert("You can have up to 10 images.");
      return;
    }
    setNewImages(files);
    setPreviews([...previews, ...files.map(f => URL.createObjectURL(f))]);
  };

  // Update the listing in Firestore and handle image uploads/deletions
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const docRef = doc(db, "listings", id);
      // Keep only images that are still in the preview list
      let imageUrls = (listing.images || []).filter((url) => previews.includes(url));

      // Remove deleted images from Firebase Storage
      for (const url of (listing.images || [])) {
        if (!previews.includes(url)) {
          try {
            const path = decodeURIComponent(url.split("/o/")[1].split("?")[0]);
            await deleteObject(ref(storage, path));
          } catch {}
        }
      }

      // Upload new images to Firebase Storage
      if (newImages.length > 0) {
        for (const file of newImages) {
          const fileRef = ref(storage, `images/listings/${id}/${Date.now()}-${file.name}`);
          await uploadBytes(fileRef, file);
          const url = await getDownloadURL(fileRef);
          imageUrls.push(url);
        }
      }

      // Update the listing document in Firestore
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

  // Edit listing form (styled to match AddListing)
  return (
    <div
      style={{
        maxWidth: "540px",
        margin: "50px auto",
        padding: "32px 28px 24px 28px",
        borderRadius: "16px",
        background: "#fff",
        fontFamily: 'Segoe UI, Arial, sans-serif',
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 24, color: "#000000ff", fontWeight: 700, fontSize: 28, letterSpacing: 1 }}>Edit Listing</h2>
      <form onSubmit={handleUpdate}>
        <input
          type="text"
          placeholder="Title"
          value={listing.title}
          onChange={(e) => setListing({ ...listing, title: e.target.value })}
          required
          style={{ width: "100%", maxWidth: "100%", padding: "12px", margin: "12px 0", borderRadius: 8, border: "1.5px solid #d50032", fontSize: 16, outlineColor: "#d50032", boxSizing: "border-box" }}
        />

        <textarea
          placeholder="Description"
          value={listing.description}
          onChange={(e) => setListing({ ...listing, description: e.target.value })}
          required
          style={{
            width: "100%",
            maxWidth: "100%",
            padding: "12px",
            margin: "12px 0",
            resize: "vertical",
            borderRadius: 8,
            border: "1.5px solid #d50032",
            fontSize: 16,
            outlineColor: "#d50032",
            boxSizing: "border-box"
          }}
        />

        <input
          type="number"
          placeholder="Price"
          value={listing.price}
          onChange={(e) => setListing({ ...listing, price: e.target.value })}
          required
          min="0"
          step="0.01"
          style={{ width: "100%", maxWidth: "100%", padding: "12px", margin: "12px 0", borderRadius: 8, border: "1.5px solid #d50032", fontSize: 16, outlineColor: "#d50032", boxSizing: "border-box" }}
        />

        <input
          type="text"
          placeholder="Category"
          value={listing.category}
          onChange={(e) => setListing({ ...listing, category: e.target.value })}
          required
          style={{ width: "100%", maxWidth: "100%", padding: "12px", margin: "12px 0", borderRadius: 8, border: "1.5px solid #d50032", fontSize: 16, outlineColor: "#d50032", boxSizing: "border-box" }}
        />

        <div style={{ margin: "18px 0", padding: "16px", border: "1.5px dashed #d50032", borderRadius: 8, background: "#f9f6f7" }}>
          <label style={{ display: "block", marginBottom: 8, color: "#d50032", fontWeight: 500, fontSize: 15 }}>
            Images (up to 10)
          </label>
          <input type="file" accept="image/*" multiple onChange={handleNewImages} style={{ marginBottom: 10, fontSize: 15 }} />
          <div style={{ fontSize: 14, color: '#d50032', marginBottom: 8 }}>
            Add new images or remove existing ones below.
          </div>
          {previews.length > 0 && (
            <div style={{ display: "flex", gap: 10, marginTop: 10, overflowX: "auto", justifyContent: "center" }}>
              {previews.map((src, i) => (
                <div key={i} style={{ position: "relative" }}>
                  <img src={typeof src === 'string' ? src : URL.createObjectURL(src)} alt="preview" style={{ width: 70, height: 70, objectFit: "cover", borderRadius: 6, border: "2px solid #d50032", background: "#fff" }} />
                  <button type="button" onClick={() => handleRemoveImage(src)} style={{ position: "absolute", top: 4, right: 4, background: "#fff", border: "none", borderRadius: "50%", cursor: "pointer", fontSize: 16, padding: 2, color: "#d50032", fontWeight: 700 }} aria-label="Remove image">&#10005;</button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          style={{ width: "100%", padding: "14px", marginTop: "18px", borderRadius: 8, border: "none", background: "#d50032", color: "#fff", fontWeight: 700, fontSize: 18, cursor: loading ? "not-allowed" : "pointer", letterSpacing: 1 }}
        >
          {loading ? "Updating..." : "Update Listing"}
        </button>
      </form>
    </div>
  );
}

export default EditListing;
