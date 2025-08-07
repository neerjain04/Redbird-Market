// src/utils/fetchListings.js
import { db } from "../services/firebase";
import {
  collection,
  query,
  where,
  orderBy,
  getDocs
} from "firebase/firestore";

/**
 * Fetch listings with optional filters.
 * @param {Object} options - Filters like userId or category.
 * @returns {Promise<Array>} Array of listing objects.
 */
const fetchListings = async (options = {}) => {
  try {
    const listingsRef = collection(db, "listings");
    let q = query(listingsRef);

    // Apply filters
    if (options.userId) {
      q = query(q, where("createdBy", "==", options.userId));
    }

    if (options.category) {
      q = query(q, where("category", "==", options.category));
    }

    // Always order by createdAt descending
    q = query(q, orderBy("createdAt", "desc"));

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error fetching listings:", error);
    return [];
  }
};

export default fetchListings;
