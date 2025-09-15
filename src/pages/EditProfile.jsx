// EditProfile.jsx
// Allows the user to update their display name and profile picture.

import React, { useEffect, useState } from "react";
import { auth, db, storage } from "../services/firebase";
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useNavigate } from "react-router-dom";

function EditProfile() {
  // State for display name, profile photo file, and saving indicator
  const [name, setName] = useState("");
  const [photoFile, setPhotoFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  // Load current user profile info on mount
  useEffect(() => {
    const load = async () => {
      const u = auth.currentUser;
      if (!u) return navigate("/login");
      const refDoc = doc(db, "users", u.uid);
      const snap = await getDoc(refDoc);
      if (snap.exists()) {
        setName(snap.data().name || "");
      } else {
        // If user doc doesn't exist, create it
        await setDoc(refDoc, {
          name: u.displayName || "",
          email: u.email,
          joinedAt: serverTimestamp(),
          profilePic: ""
        }, { merge: true });
        setName(u.displayName || "");
      }
    };
    load();
  }, [navigate]);

  // Handle profile save (name and optional new photo)
  const handleSave = async (e) => {
    e.preventDefault();
    const u = auth.currentUser;
    if (!u) return;

    try {
      setSaving(true);

      // Upload new profile photo if selected
      let photoURL;
      if (photoFile) {
        const ext = photoFile.name.split(".").pop() || "jpg";
        const storageRef = ref(storage, `profilePics/${u.uid}.${ext}`);
        await uploadBytes(storageRef, photoFile);
        photoURL = await getDownloadURL(storageRef);
      }

      // Update Firestore user document
      const updates = {
        name: name.trim(),
        lastUpdatedAt: serverTimestamp(),
      };
      if (photoURL) updates.profilePic = photoURL;

      await updateDoc(doc(db, "users", u.uid), updates);

      alert("Profile updated!");
      navigate("/profile");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  // Render profile edit form
  return (
    <div style={wrap}>
      <form onSubmit={handleSave} style={card}>
        <h2>Edit Profile</h2>

        <label style={label}>Display Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={input}
          placeholder="Your name"
        />

        <label style={{ ...label, marginTop: 12 }}>Profile Photo</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
          style={{ marginBottom: 12 }}
        />

        <div style={{ marginTop: 12 }}>
          <button type="button" style={btnGhost} onClick={() => navigate("/profile")}>
            Cancel
          </button>
          <button type="submit" style={btn} disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

const wrap = { display: "flex", justifyContent: "center", padding: "2rem" };
const card = { border: "1px solid #ddd", borderRadius: 8, padding: 20, width: 420, maxWidth: "90%" };
const label = { display: "block", marginBottom: 6, fontWeight: 600 };
const input = { width: "100%", padding: "10px 12px", borderRadius: 6, border: "1px solid #ccc" };
const btn = { marginLeft: 8, padding: "10px 16px", border: "none", background: "#990000", color: "#fff", borderRadius: 6, cursor: "pointer" };
const btnGhost = { padding: "10px 16px", border: "1px solid #ccc", background: "#fff", color: "#333", borderRadius: 6, cursor: "pointer" };

export default EditProfile;
