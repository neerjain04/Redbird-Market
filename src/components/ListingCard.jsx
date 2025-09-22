import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../services/firebase";

// ListingCard displays a summary of a single listing, including images, title, price, and seller info.
// Clicking the card navigates to the detailed listing page.

function ListingCard({ listing, user }) {
  const navigate = useNavigate();


  // Only allow navigation if user is logged in
  const handleClick = () => {
    user = auth.currentUser;
    if (user) {
      navigate(`/listing/${listing.id}`);
    }
  };

  // State for current image index
  const [imgIndex, setImgIndex] = useState(0);

  // Handlers for image navigation
  const showPrev = (e) => {
    e.stopPropagation();
    setImgIndex((prev) => prev > 0 ? prev - 1 : listing.images.length - 1);
  };
  const showNext = (e) => {
    e.stopPropagation();
    setImgIndex((prev) => prev < listing.images.length - 1 ? prev + 1 : 0);
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: 8,
        padding: 0,
        margin: 10,
        width: 220,
        cursor: "pointer",
        textAlign: "left",
        overflow: "hidden",
        background: "#fff"
      }}
      onClick={handleClick}
    >
      {/* Main image at top, with arrows for navigation */}
      {listing.images && listing.images.length > 0 && (
        <div style={{ position: "relative", width: "100%", height: 120, background: "#fafafa", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img
            src={listing.images[imgIndex]}
            alt={`listing-img-${imgIndex}`}
            style={{ width: "100%", height: 120, objectFit: "contain", background: "#fafafa" }}
          />
          {/* Left arrow */}
          {listing.images.length > 1 && (
            <button
              onClick={showPrev}
              style={{ position: "absolute", top: "50%", left: 6, transform: "translateY(-50%)", background: "rgba(255,255,255,0.7)", border: "none", borderRadius: "50%", width: 24, height: 24, cursor: "pointer", fontWeight: "bold" }}
              aria-label="Previous image"
            >&lt;</button>
          )}
          {/* Right arrow */}
          {listing.images.length > 1 && (
            <button
              onClick={showNext}
              style={{ position: "absolute", top: "50%", right: 6, transform: "translateY(-50%)", background: "rgba(255,255,255,0.7)", border: "none", borderRadius: "50%", width: 24, height: 24, cursor: "pointer", fontWeight: "bold" }}
              aria-label="Next image"
            >&gt;</button>
          )}
        </div>
      )}

      <div style={{ padding: 10 }}>
        {/* Listing title and short description */}
        <h3 style={{ margin: "10px 0 4px 0" }}>{listing.title}</h3>
        <p style={{ fontSize: 14, color: "#555", margin: "0 0 8px 0" }}>{listing.description?.slice(0, 60)}...</p>

        {/* Price and category */}
        <strong style={{ fontSize: 16 }}>${listing.price}</strong>
        <br />
        <small>Category: {listing.category}</small>

        {/* Seller info, if available */}
        {listing.seller && (
          <div style={{ marginTop: 8, fontSize: 13, color: '#555' }}>
            <div>Seller: <strong>{listing.seller.name || 'Unknown'}</strong></div>
            <div style={{ fontSize: 12 }}>{listing.seller.email}</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ListingCard;
