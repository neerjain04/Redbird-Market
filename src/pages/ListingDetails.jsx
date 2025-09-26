// ListingDetails.jsx
// Displays the full details of a single listing, including seller info and all images.

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
// Remove direct Firestore imports for user fetching
import { db } from "../services/firebase";
import { doc, getDoc } from "firebase/firestore";
import { getSellerByListingId } from "../utils/userUtils";
import { startDirect } from "../utils/messageUtils";
import { getAuth } from "firebase/auth";
import MeetingTimeButton from "../components/MeetingTimeButton";
import { sendInviteNotification } from "../utils/notifications";


function ListingDetails() {
  const { id } = useParams(); // Listing ID from URL
  const navigate = useNavigate(); // For navigation
  const auth = getAuth();
  const user = auth.currentUser; // Current logged-in user
  const [listing, setListing] = useState(null); // Listing data
  const [seller, setSeller] = useState(null);   // Seller info
  const [loading, setLoading] = useState(true); // Loading state
  const [imgIndex, setImgIndex] = useState(0);  // Current image index

  // Fetch the listing and its seller info on mount
  useEffect(() => {
    // Onboarding: fetch listing and seller using utility for reliability/readability
    const fetchListing = async () => {
      // Onboarding: use Firestore modular API for reliability
      const listingRef = doc(db, "listings", id);
      const docSnap = await getDoc(listingRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setListing({ ...data, id });
        // Use utility to fetch seller details
        const sellerObj = await getSellerByListingId(id);
        setSeller(sellerObj);
      }
      setLoading(false);
    };
    fetchListing();
  }, [id]);

  // Handlers for image navigation
  const showPrev = () => {
    if (!listing?.images) return;
    setImgIndex((prev) => prev > 0 ? prev - 1 : listing.images.length - 1);
  };
  const showNext = () => {
    if (!listing?.images) return;
    setImgIndex((prev) => prev < listing.images.length - 1 ? prev + 1 : 0);
  };
  const selectImage = (i) => {
    setImgIndex(i);
  };

  if (loading) return <p>Loading...</p>;
  if (!listing) return <p>Listing not found.</p>;

   const handleMessageSeller = async () => {

    if (listing.createdBy === user.uid) {
      alert("You can’t message yourself.");
      return;
    }

    const chatId = await startDirect(user.uid, listing.createdBy, listing.id);
    navigate(`/direct/${chatId}`);
  };


  // Layout: images left, info right, recommendations below
  return (
    <div style={{ maxWidth: 1000, margin: '40px auto', padding: 24 }}>
      <div style={{ display: 'flex', gap: 40 }}>
        {/* Image gallery on the left */}
        <div style={{ flex: '0 0 400px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {listing.images && listing.images.length > 0 ? (
            <>
              <div style={{ position: 'relative', width: 360, height: 360, marginBottom: 16 }}>
                <img
                  src={listing.images[imgIndex]}
                  alt={`listing-img-${imgIndex}`}
                  style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 8, border: '1px solid #ccc', background: '#fafafa' }}
                />
                {/* Left arrow */}
                {listing.images.length > 1 && (
                  <button
                    onClick={showPrev}
                    style={{ position: 'absolute', top: '50%', left: 8, transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.7)', border: 'none', borderRadius: '50%', width: 32, height: 32, cursor: 'pointer', fontWeight: 'bold', fontSize: 18 }}
                    aria-label="Previous image"
                  >&lt;</button>
                )}
                {/* Right arrow */}
                {listing.images.length > 1 && (
                  <button
                    onClick={showNext}
                    style={{ position: 'absolute', top: '50%', right: 8, transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.7)', border: 'none', borderRadius: '50%', width: 32, height: 32, cursor: 'pointer', fontWeight: 'bold', fontSize: 18 }}
                    aria-label="Next image"
                  >&gt;</button>
                )}
              </div>
              <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
                {listing.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`thumb-${i}`}
                    style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 4, border: imgIndex === i ? '2px solid #1a8917' : '1px solid #ccc', cursor: 'pointer', boxShadow: imgIndex === i ? '0 0 4px #1a8917' : 'none' }}
                    onClick={() => selectImage(i)}
                  />
                ))}
              </div>
            </>
          ) : (
            <div style={{ width: 360, height: 360, background: '#eee', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span>No images</span>
            </div>
          )}
        </div>

        {/* Listing info and message seller button on the right */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
          <h2 style={{ marginBottom: 8 }}>{listing.title}</h2>
          <strong style={{ fontSize: 28, color: '#1a8917', marginBottom: 16 }}>${listing.price}</strong>
          <div style={{ marginBottom: 16 }}>
            <span style={{ fontWeight: 500 }}>Category:</span> {listing.category}
          </div>
          <div style={{ marginBottom: 24 }}>
            <span style={{ fontWeight: 500 }}>Description:</span>
            <p style={{ marginTop: 4, color: '#444' }}>{listing.description}</p>
          </div>
          {/* Seller info: always fetched via utility for reliability */}
          {seller && (
            <div style={{ marginBottom: 24, background: '#f8f8f8', padding: 12, borderRadius: 6 }}>
              <div><span style={{ fontWeight: 500 }}>Seller:</span> {seller.name || 'Unknown'}</div>
              <div style={{ fontSize: 13 }}>{seller.email}</div>
            </div>
          )}
          {/* Only show message/invite if not the seller */}
          {user && listing.createdBy !== user.uid && (
            <>
              {/* Message Seller button: always uses seller info from utility */}
              <button onClick={handleMessageSeller} style={{ alignSelf: 'flex-start', background: '#d50032', color: '#fff', border: 'none', borderRadius: 6, padding: '10px 24px', fontWeight: 600, fontSize: 16, cursor: 'pointer', marginTop: 8 }}>
                Message Seller
              </button>
              {/* MeetingTimeButton: schedules meet and sends notification, always uses utility for user info */}
              <div style={{ marginTop: 10 }}>
                <MeetingTimeButton label="Schedule Meet" onSubmit={async ({ date, time }) => {
                  // Onboarding: prompt for location, validate
                  const location = prompt("Enter location for the meet (e.g. Milner Library)");
                  if (!location) return alert("Location is required.");
                  // Save event to Firestore
                  await import("../utils/calendarUtils").then(({ addCalendarEvent }) =>
                    addCalendarEvent({
                      listingId: listing.id,
                      buyerId: user.uid,
                      sellerId: seller?.id, // Always use seller from utility
                      date,
                      time,
                      location,
                      title: `Meetup for listing ${listing.title}`
                    })
                  );
                  // Notify buyer
                    sendInviteNotification({
                      recipientId: seller?.id,
                      senderId: user.uid,
                      date,
                      time,
                      message: `Meet scheduled for ${date} at ${time} at ${location}`,
                      location
                    });
                  alert(`Meet scheduled for ${date} at ${time} at ${location}`);
                }} />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Recommendations section */}
      <div style={{ marginTop: 48 }}>
        <h3>Other Recommendations</h3>
        {/* Placeholder for recommended listings. You can fetch and display real recommendations here. */}
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginTop: 16 }}>
          {/* Example: show 3 placeholder cards */}
          {[1,2,3].map(i => (
            <div key={i} style={{ width: 220 }}>
              <div style={{ width: 220, height: 140, background: '#eee', borderRadius: 8, marginBottom: 8 }} />
              <div style={{ fontWeight: 500 }}>Recommended Listing {i}</div>
              <div style={{ color: '#888', fontSize: 13 }}>Category</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ListingDetails;
