import React from "react";
import { useNavigate } from "react-router-dom";

// ListingCard displays a summary of a single listing, including images, title, price, and seller info.
// Clicking the card navigates to the detailed listing page.
function ListingCard({ listing }) {
  const navigate = useNavigate();

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: 8,
        padding: 10,
        margin: 10,
        width: 220,
        cursor: "pointer",
        textAlign: "left"
      }}
      onClick={() => navigate(`/listing/${listing.id}`)}
    >
      {/* Scrollable image gallery (thumbnails) */}
      {listing.images && listing.images.length > 0 && (
        <div
          style={{ display: "flex", gap: 4, overflowX: "auto", marginBottom: 8 }}
          onClick={e => e.stopPropagation()} // Prevents navigation when clicking thumbnails
        >
          {listing.images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`thumb-${i}`}
              style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 4, border: "1px solid #ccc" }}
            />
          ))}
        </div>
      )}

      {/* Listing title and short description */}
      <h3>{listing.title}</h3>
      <p style={{ fontSize: 14, color: "#555" }}>{listing.description?.slice(0, 60)}...</p>

      {/* Price and category */}
      <strong>${listing.price}</strong>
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
  );
}

export default ListingCard;
