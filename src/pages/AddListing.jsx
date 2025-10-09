import React, { useState, useRef, useEffect } from "react";
import { db, auth, storage } from "../services/firebase";
import { useNavigate } from "react-router-dom";
import {
  collection,
  addDoc,
  serverTimestamp,
  updateDoc,
  doc,
  getDoc,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import SellerOnboarding from "../components/SellerOnboarding";

// AddListing.jsx
// Allows users to add a new marketplace listing with images, title, price, and category.
function AddListing() {
  // Form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
  });

  // Image state
  const [files, setFiles] = useState([]); // Selected image files
  const [previews, setPreviews] = useState([]); // Preview URLs
  const [error, setError] = useState(""); // Error message
  const [loading, setLoading] = useState(false);
  const [sellerStatus, setSellerStatus] = useState(null);
  const [checkingStatus, setCheckingStatus] = useState(true);
  const navigate = useNavigate();
  const user = auth.currentUser;

  // Check seller status on component mount
  useEffect(() => {
    const checkSellerStatus = async () => {
      if (!user) {
        navigate('/login');
        return;
      }

      try {
        const userRef = doc(db, 'users', user.uid);
        const userSnap = await getDoc(userRef);
        
        if (userSnap.exists()) {
          const userData = userSnap.data();
          setSellerStatus(userData.sellerStatus || 'not_started');
        } else {
          setSellerStatus('not_started');
        }
      } catch (err) {
        console.error('Error checking seller status:', err);
        setSellerStatus('not_started');
      } finally {
        setCheckingStatus(false);
      }
    };

    checkSellerStatus();
  }, [user, navigate]);

  // Handle seller onboarding completion
  const handleSellerOnboardingComplete = () => {
    setSellerStatus('active');
  };

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    // keep price as string but validate on submit
    setFormData((prev) => ({ ...prev, [name]: value }));  
  };

  // Handle file input changes (add images incrementally)
  const handleFiles = (e) => {
    setError("");
    const selected = Array.from(e.target.files || []);
    if (files.length + selected.length > 10) {
      setError("You can upload up to 10 images.");
      return;
    }
    setFiles(prev => [...prev, ...selected]);
    setPreviews(prev => [...prev, ...selected.map(file => URL.createObjectURL(file))]);
  };

  // Drag-and-drop support
  const dropRef = useRef();
  const handleDrop = (e) => {
    e.preventDefault();
    setError("");
    const dropped = Array.from(e.dataTransfer.files || []);
    if (files.length + dropped.length > 10) {
      setError("You can upload up to 10 images.");
      return;
    }
    setFiles(prev => [...prev, ...dropped]);
    setPreviews(prev => [...prev, ...dropped.map(file => URL.createObjectURL(file))]);
  };
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Remove an image from preview and files
  const handleRemoveImage = (idx) => {
    setFiles(files.filter((_, i) => i !== idx));
    setPreviews(previews.filter((_, i) => i !== idx));
  };

  // Helper: upload images for a listing and return their download URLs
  const uploadListingImages = async (listingId, images) => {
    const urls = [];
    for (const file of images) {
      // Basic validations (optional)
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

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Ensure user is logged in
    const user = auth.currentUser;
    if (!user) {
      setError("You must be logged in to add a listing.");
      return;
    }

    // Validate form data
    const { title, description, price, category } = formData;
    if (!title || !description || !price || !category) {
      setError("Please fill out all fields.");
      return;
    }

    // Validate price
    const priceNum = Number(price);
    if (Number.isNaN(priceNum) || priceNum < 0) {
      setError("Please enter a valid, non-negative price.");
      return;
    }

    // Validate images
    if (files.length > 10) {
      setError("You can upload up to 10 images.");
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
        images: [], // placeholder
      });

      // 2) Upload images, then update doc with URLs
      let imageUrls = [];
      if (files.length > 0) {
        imageUrls = await uploadListingImages(docRef.id, files);
        await updateDoc(doc(db, "listings", docRef.id), {
          images: imageUrls,
          updatedAt: serverTimestamp(),
        });
      }

      // Success message
      setError("");
      alert("Listing added successfully!");
      navigate("/my-listings");
    } catch (err) {
      console.error("Error adding listing:", err);
      setError(err?.message || "Failed to add listing.");
    } finally {
      setLoading(false);
    }
  };

  // Show loading while checking seller status
  if (checkingStatus) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '50vh',
        fontSize: '18px',
        color: '#666'
      }}>
        <div>
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid #f3f4f6',
            borderTop: '3px solid var(--isu-red)',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 15px'
          }}></div>
          Checking seller status...
        </div>
      </div>
    );
  }

  // Show seller onboarding if not active
  if (sellerStatus !== 'active') {
    return (
      <div style={{ margin: '50px auto', maxWidth: '800px', padding: '20px' }}>
        <SellerOnboarding 
          user={user} 
          onComplete={handleSellerOnboardingComplete}
        />
      </div>
    );
  }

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
      <h2 style={{ textAlign: "center", marginBottom: 24, color: "#000000ff", fontWeight: 700, fontSize: 28, letterSpacing: 1 }}>Add a New Listing</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
          style={{ width: "100%", maxWidth: "100%", padding: "12px", margin: "12px 0", borderRadius: 8, border: "1.5px solid #d50032", fontSize: 16, outlineColor: "#d50032", boxSizing: "border-box" }}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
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
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
          min="0"
          step="0.01"
          style={{ width: "100%", maxWidth: "100%", padding: "12px", margin: "12px 0", borderRadius: 8, border: "1.5px solid #d50032", fontSize: 16, outlineColor: "#d50032", boxSizing: "border-box" }}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
          style={{ width: "100%", maxWidth: "100%", padding: "12px", margin: "12px 0", borderRadius: 8, border: "1.5px solid #d50032", fontSize: 16, outlineColor: "#d50032", boxSizing: "border-box" }}
        />

        <div
          style={{ margin: "18px 0", padding: "16px", border: "1.5px dashed #d50032", borderRadius: 8, background: "#f9f6f7" }}
          ref={dropRef}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
        >
          <label style={{ display: "block", marginBottom: 8, color: "#d50032", fontWeight: 500, fontSize: 15 }}>
            Images (up to 10)
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFiles}
            disabled={loading}
            style={{ marginBottom: 10, fontSize: 15 }}
          />
          <div style={{ fontSize: 14, color: '#d50032', marginBottom: 8 }}>
            Drag and drop images here, or select one at a time.
          </div>
          {previews.length > 0 && (
            <div style={{ display: "flex", gap: 10, marginTop: 10, overflowX: "auto" }}>
              {previews.map((src, i) => (
                <div key={i} style={{ position: "relative" }}>
                  <img src={src} alt="preview" style={{ width: 70, height: 70, objectFit: "cover", borderRadius: 6, border: "2px solid #d50032", background: "#fff" }} />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(i)}
                    style={{ position: "absolute", top: 4, right: 4, background: "#fff", border: "none", borderRadius: "50%", cursor: "pointer", fontSize: 16, padding: 2, color: "#d50032", fontWeight: 700 }}
                    aria-label="Remove image"
                  >&#10005;</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {error && (
          <div style={{ color: "#d50032", margin: "12px 0", textAlign: "center", fontWeight: 500 }}>{error}</div>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{ width: "100%", padding: "14px", marginTop: "18px", borderRadius: 8, border: "none", background: "#d50032", color: "#fff", fontWeight: 700, fontSize: 18, cursor: loading ? "not-allowed" : "pointer", letterSpacing: 1 }}
        >
          {loading ? "Adding..." : "Add Listing"}
        </button>
      </form>
    </div>
  );
}

export default AddListing;
