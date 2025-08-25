// src/pages/AddListing.jsx
import React, { useState } from "react";
import { db, auth } from "../services/firebase";
import { useNavigate } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

function AddListing() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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

    try {
      setLoading(true);
      await addDoc(collection(db, "listings"), {
        title,
        description,
        price: parseFloat(price),
        category,
        createdBy: user.uid,
        createdAt: serverTimestamp(),
      });

      alert("Listing added successfully!");
      navigate("/my-listings");
    } catch (err) {
      console.error("Error adding listing:", err);
      alert("Failed to add listing.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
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
          style={{ width: "100%", padding: "10px", margin: "10px 0", resize: "vertical" }}
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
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
        <button type="submit" disabled={loading} style={{ width: "100%", padding: "10px", marginTop: "10px" }}>
          {loading ? "Adding..." : "Add Listing"}
        </button>
      </form>
    </div>
  );
}

export default AddListing;
