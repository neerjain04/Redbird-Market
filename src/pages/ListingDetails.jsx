import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../services/firebase";
import ListingCard from "../components/ListingCard";

function ListingDetails() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [seller, setSeller] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchListing = async () => {
      const docRef = doc(db, "listings", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setListing({ ...data, id });
        if (data.createdBy) {
          const sellerSnap = await getDoc(doc(db, "users", data.createdBy));
          if (sellerSnap.exists()) setSeller(sellerSnap.data());
        }
      }
      setLoading(false);
    };
    fetchListing();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!listing) return <p>Listing not found.</p>;

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 32 }}>
      <ListingCard listing={{ ...listing, seller }} />
    </div>
  );
}

export default ListingDetails;
