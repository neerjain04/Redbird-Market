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

  // Filter by createdBy (creator) if provided
  if (filters.userId) {
    conditions.push(where("createdBy", "==", filters.userId));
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
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    if (error.code === 'failed-precondition' && error.message.includes('index')) {
      // Index is still building, return empty array temporarily
      console.warn('Firestore index still building, returning empty results temporarily');
      return [];
    }
    throw error;
  }
}
