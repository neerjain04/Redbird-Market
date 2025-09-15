
// Utility to fetch listings from Firestore with optional filters
import { db } from "../services/firebase";
import {
  collection,
  query,
  where,
  orderBy,
  getDocs
} from "firebase/firestore";

/**
 * Fetch listings from Firestore with optional filters for user or category.
 *
 * @param {Object} options - Optional filters:
 *   userId: string (fetch only listings created by this user)
 *   category: string (fetch only listings in this category)
 * @returns {Promise<Array>} Array of listing objects, each with id and data fields.
 */
const fetchListings = async (options = {}) => {
  try {
    // Reference to the 'listings' collection in Firestore
    const listingsRef = collection(db, "listings");

    // Start with a base query for the collection
    let q = query(listingsRef);

    // If a userId filter is provided, add a where clause for 'createdBy'
    if (options.userId) {
      q = query(q, where("createdBy", "==", options.userId));
    }

    // If a category filter is provided, add a where clause for 'category'
    if (options.category) {
      q = query(q, where("category", "==", options.category));
    }

    // Always order results by 'createdAt' in descending order (most recent first)
    q = query(q, orderBy("createdAt", "desc"));

    // Execute the query and get the results
    const querySnapshot = await getDocs(q);

    // Map Firestore documents to plain JS objects with id and data
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    // Log and return an empty array on error
    console.error("Error fetching listings:", error);
    return [];
  }
};

export default fetchListings;
