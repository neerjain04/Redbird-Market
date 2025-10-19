// useMyListings.js
// Custom hook for managing user's listings state and operations

import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../../services/firebase';
import { deleteDoc, doc, updateDoc } from 'firebase/firestore';
import fetchListings from '../../utils/fetchListings';

const useMyListings = () => {
  const [myListings, setMyListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [allListings, setAllListings] = useState([]); // For client-side search
  const [filters, setFilters] = useState({
    category: "",
    minPrice: "",
    maxPrice: ""
  });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const navigate = useNavigate();

  // Map sort option to Firestore orderBy/orderDir
  const sortParams = useMemo(() => {
    switch (sort) {
      case "priceLow":
        return { orderBy: "price", orderDir: "asc" };
      case "priceHigh":
        return { orderBy: "price", orderDir: "desc" };
      case "newest":
      default:
        return { orderBy: "createdAt", orderDir: "desc" };
    }
  }, [sort]);

  // Filter listings by search (title only, case-insensitive)
  const filteredListings = useMemo(() => {
    return search
      ? allListings.filter((listing) =>
          listing.title && listing.title.toLowerCase().includes(search.toLowerCase())
        )
      : myListings;
  }, [search, allListings, myListings]);

  // Fetch all listings created by the current user
  useEffect(() => {
    const loadMyListings = async () => {
      const user = auth.currentUser;
      if (!user) {
        alert("You must be logged in to view your listings.");
        return navigate("/login");
      }

      try {
        setLoading(true);
        // Fetch only listings created by the current user, with filters
        const listings = await fetchListings({
          userId: user.uid,
          category: filters.category || null,
          minPrice: filters.minPrice ? Number(filters.minPrice) : null,
          maxPrice: filters.maxPrice ? Number(filters.maxPrice) : null,
          ...sortParams,
        });
        setMyListings(listings);
        setAllListings(listings);
      } catch (error) {
        console.error('Failed to fetch listings:', error);
        setMyListings([]);
        setAllListings([]);
      } finally {
        setLoading(false);
      }
    };

    loadMyListings();
  }, [navigate, filters, sortParams]);

  // Delete a listing by ID
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this listing? This action cannot be undone.")) {
      try {
        await deleteDoc(doc(db, "listings", id));
        setMyListings((prev) => prev.filter((listing) => listing.id !== id));
        setAllListings((prev) => prev.filter((listing) => listing.id !== id));
      } catch (error) {
        console.error('Failed to delete listing:', error);
        alert("Unable to delete listing. Please try again or contact support if the issue persists.");
      }
    }
  };

  // Navigate to edit listing page
  const handleEdit = (listingId) => {
    navigate(`/edit-listing/${listingId}`);
  };

  // Mark listing as sold
  const handleMarkSold = async (id) => {
    if (window.confirm("Mark this item as sold? This will remove it from the marketplace and add it to your sales history.")) {
      try {
        await updateDoc(doc(db, "listings", id), {
          status: "sold",
          soldAt: new Date()
        });
        // Remove from current listings
        setMyListings((prev) => prev.filter((listing) => listing.id !== id));
        setAllListings((prev) => prev.filter((listing) => listing.id !== id));
        alert("Item marked as sold successfully.");
      } catch (error) {
        console.error('Failed to mark listing as sold:', error);
        alert("Unable to mark listing as sold. Please try again.");
      }
    }
  };

  return {
    listings: filteredListings,
    loading,
    filters,
    setFilters,
    search,
    setSearch,
    sort,
    setSort,
    handleDelete,
    handleEdit,
    handleMarkSold
  };
};

export default useMyListings;