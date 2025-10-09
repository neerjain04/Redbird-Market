// EditProfile.jsx
// Allows the user to update their display name and profile picture.

import React, { useEffect, useState } from "react";
import { auth, db, storage } from "../services/firebase";
import { doc, setDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { getUserById } from "../utils/userUtils";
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
      const userObj = await getUserById(u.uid);
      if (userObj) {
        setName(userObj.name || "");
      } else {
        // If user doc doesn't exist, create it
        const refDoc = doc(db, "users", u.uid);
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
        console.log("Uploading profile photo...");
        const ext = photoFile.name.split(".").pop() || "jpg";
        const storageRef = ref(storage, `profilePics/${u.uid}.${ext}`);
        
        console.log("Storage path:", `profilePics/${u.uid}.${ext}`);
        await uploadBytes(storageRef, photoFile);
        console.log("Photo uploaded successfully");
        
        photoURL = await getDownloadURL(storageRef);
        console.log("Photo URL obtained:", photoURL);
      }

      // Update Firestore user document
      const updates = {
        name: name.trim(),
        lastUpdatedAt: serverTimestamp(),
      };
      if (photoURL) updates.profilePic = photoURL;

      console.log("Updating user document with:", updates);
      await updateDoc(doc(db, "users", u.uid), updates);

      alert("Profile updated!");
      navigate("/profile");
    } catch (err) {
      console.error("Profile update error:", err);
      alert(`Failed to update profile: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };


  // Modern, spacious edit profile form
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh", background: "#f9f6f7" }}>
      <div style={{
        width: 520,
        maxWidth: "96vw",
        background: "#fff",
        borderRadius: 20,
        boxShadow: "0 4px 32px rgba(213,0,50,0.10)",
        padding: "40px 36px 32px 36px",
        border: "2px solid #d50032"
      }}>
        <form onSubmit={handleSave}>
          <h2 style={{ textAlign: "center", marginBottom: 24, color: "#d50032", fontWeight: 700, fontSize: 28, letterSpacing: 1 }}>Edit Profile</h2>

          <label style={{ display: "block", marginBottom: 8, color: "#d50032", fontWeight: 500, fontSize: 15 }}>Display Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ width: "100%", padding: "12px", margin: "12px 0", borderRadius: 8, border: "1.5px solid #d50032", fontSize: 16, outlineColor: "#d50032", boxSizing: "border-box" }}
            placeholder="Your name"
          />

          <label style={{ display: "block", marginBottom: 8, color: "#d50032", fontWeight: 500, fontSize: 15, marginTop: 12 }}>Profile Photo</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
            style={{ marginBottom: 10, fontSize: 15 }}
          />

          {photoFile && (
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
              <img src={URL.createObjectURL(photoFile)} alt="preview" style={{ width: 90, height: 90, objectFit: "cover", borderRadius: 8, border: "2px solid #d50032", background: "#fff" }} />
            </div>
          )}

          <div style={{ marginTop: 18, display: "flex", justifyContent: "center", gap: 16 }}>
            <button type="button" style={{ padding: "12px 28px", border: "2px solid #d50032", background: "#fff", color: "#d50032", borderRadius: 8, fontWeight: 700, fontSize: 17, cursor: "pointer" }} onClick={() => navigate("/profile")}>Cancel</button>
            <button type="submit" style={{ padding: "12px 28px", border: "none", background: "#d50032", color: "#fff", borderRadius: 8, fontWeight: 700, fontSize: 17, cursor: saving ? "not-allowed" : "pointer", letterSpacing: 1 }} disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProfile;
