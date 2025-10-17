// fetchListings.js
// Fetches listings from Firestore with optional filters for category, price, and ordering.
// Returns an array of listing objects with their Firestore IDs.

import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { db } from "../services/firebase";

/**
 * Fetch listings from Firestore with optional filters.
 * @param {Object} filters - Filtering options: category, minPrice, maxPrice, orderBy
 * @returns {Promise<Array>} Array of listing objects
 */
export default async function fetchListings(filters = {}) {
  // Start with the 'listings' collection
  let q = collection(db, "listings");
  const conditions = [];

  // Filter by sellerId or createdBy (support both field names)
  if (filters.userId) {
    // Query by sellerId first (new field name)
    conditions.push(where("sellerId", "==", filters.userId));
  }
  // Filter by category if provided
  if (filters.category) {
    conditions.push(where("category", "==", filters.category));
  }
  // Filter by minimum price if provided
  if (filters.minPrice) {
    conditions.push(where("price", ">=", filters.minPrice));
  }
  // Filter by maximum price if provided
  if (filters.maxPrice) {
    conditions.push(where("price", "<=", filters.maxPrice));
  }

  // Order results (default: newest first)
  // Support both field and direction (e.g., { orderBy: 'price', orderDir: 'asc' })
  if (filters.orderBy) {
    const dir = filters.orderDir || "desc";
    q = query(q, ...conditions, orderBy(filters.orderBy, dir));
  } else {
    q = query(q, ...conditions, orderBy("createdAt", "desc"));
  }

  // Fetch documents and map to array with IDs
  try {
    const snapshot = await getDocs(q);
    const results = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    
    // If we got results, return them
    if (results.length > 0 || !filters.userId) {
      return results;
    }
    
    // If no results and we filtered by userId, try querying by createdBy (legacy field)
    const legacyConditions = [];
    legacyConditions.push(where("createdBy", "==", filters.userId));
    
    if (filters.category) {
      legacyConditions.push(where("category", "==", filters.category));
    }
    if (filters.minPrice) {
      legacyConditions.push(where("price", ">=", filters.minPrice));
    }
    if (filters.maxPrice) {
      legacyConditions.push(where("price", "<=", filters.maxPrice));
    }
    
    let legacyQuery;
    if (filters.orderBy) {
      const dir = filters.orderDir || "desc";
      legacyQuery = query(collection(db, "listings"), ...legacyConditions, orderBy(filters.orderBy, dir));
    } else {
      legacyQuery = query(collection(db, "listings"), ...legacyConditions, orderBy("createdAt", "desc"));
    }
    
    const legacySnapshot = await getDocs(legacyQuery);
    return legacySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    
  } catch (error) {
    if (error.code === 'failed-precondition' && error.message.includes('index')) {
      // Index is still building, return empty array temporarily
      console.log("Firestore index still building, returning empty results temporarily");
      return [];
    }
    console.error("Error fetching listings:", error);
    throw error;
  }
}
