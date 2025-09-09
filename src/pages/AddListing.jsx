// src/pages/AddListing.jsx
import React, { useState } from "react";
import { db, auth, storage } from "../services/firebase"; // 👈 make sure storage is exported in your firebase config
import { useNavigate } from "react-router-dom";
import {
  collection,
  addDoc,
  serverTimestamp,
  updateDoc,
  doc,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

function AddListing() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
  });
  const [files, setFiles] = useState([]); // 👈 hold selected images
  const [previews, setPreviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    // keep price as string but validate on submit
    setFormData((prev) => ({ ...prev, [name]: value }));  
  };

  const handleFiles = (e) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length > 10) {
      alert("You can upload up to 10 images.");
      return;
    }
    setFiles(selected);
    setPreviews(selected.map(file => URL.createObjectURL(file)));
  };

  // Helper: upload images for a listing and return their download URLs
  const uploadListingImages = async (listingId, images) => {
    const urls = [];
    for (const file of images) {
      // Basic validations (optional; tweak as needed)
      if (!file.type.startsWith("image/")) {
        throw new Error(`File "${file.name}" is not an image.`);
      }
      const MAX_MB = 2;
      if (file.size > MAX_MB * 1024 * 1024) {
        throw new Error(`"${file.name}" exceeds ${MAX_MB}MB.`);
      }

      const fileRef = ref(
        storage,
        `images/listings/${listingId}/${Date.now()}-${file.name}`
      );
      await uploadBytes(fileRef, file);
      const url = await getDownloadURL(fileRef);
      urls.push(url);
    }
    return urls;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = auth.currentUser;
    if (!user) {
      alert("You must be logged in to add a listing.");
      return;
    }

    const { title, description, price, category } = formData;

    if (!title || !description || !price || !category) {
      alert("Please fill out all fields.");
      return;
    }

    const priceNum = Number(price);
    if (Number.isNaN(priceNum) || priceNum < 0) {
      alert("Please enter a valid, non-negative price.");
      return;
    }

    if (files.length === 0) {
      // You can make images optional; if required, enforce here:
      // alert("Please add at least one image.");
      // return;
    }
    if (files.length > 10) {
      alert("You can upload up to 10 images.");
      return;
    }

    try {
      setLoading(true);

      // 1) Create the listing doc first (so we have its ID for Storage path)
      const docRef = await addDoc(collection(db, "listings"), {
        title,
        description,
        price: priceNum,
        category,
        createdBy: user.uid,
        createdAt: serverTimestamp(),
        images: [], // placeholder; updated after uploads
      });

      // 2) Upload images (if any), then update doc with URLs
      let imageUrls = [];
      if (files.length > 0) {
        imageUrls = await uploadListingImages(docRef.id, files);
        await updateDoc(doc(db, "listings", docRef.id), {
          images: imageUrls,
          updatedAt: serverTimestamp(),
        });
      }

      alert("Listing added successfully!");

      // ✅ Navigate to your listings page.
      // If your route is /view-my-listings (per your earlier plan), prefer that:
      navigate("/view-my-listings"); // <- change to "/my-listings" if that's your actual route
    } catch (err) {
      console.error("Error adding listing:", err);
      alert(err?.message || "Failed to add listing.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
      }}
    >
      <h2 style={{ textAlign: "center" }}>Add a New Listing</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "10px",
            margin: "10px 0",
            resize: "vertical",
          }}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
          min="0"
          step="0.01"
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />

        {/* New: Images input */}
        <div style={{ margin: "10px 0" }}>
          <label style={{ display: "block", marginBottom: 6 }}>
            Images (up to 10)
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFiles}
            disabled={loading}
          />
          {previews.length > 0 && (
            <div style={{ display: "flex", gap: 8, marginTop: 8, overflowX: "auto" }}>
              {previews.map((src, i) => (
                <img key={i} src={src} alt="preview" style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 4, border: "1px solid #ccc" }} />
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{ width: "100%", padding: "10px", marginTop: "10px" }}
        >
          {loading ? "Adding..." : "Add Listing"}
        </button>
      </form>
    </div>
  );
}

export default AddListing;
