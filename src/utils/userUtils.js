// userUtils.js
// Centralized utility for fetching user details in Redbird Markets

import { db } from "../services/firebase";
import { doc, getDoc } from "firebase/firestore";

/**
 * Fetch user details by userId
 * @param {string} userId
 * @returns {Promise<Object|null>} user object or null
 */
export async function getUserById(userId) {
  if (!userId) return null;
  const userRef = doc(db, "users", userId);
  const userSnap = await getDoc(userRef);
  return userSnap.exists() ? { ...userSnap.data(), id: userSnap.id } : null;
}

/**
 * Fetch seller details by listingId
 * @param {string} listingId
 * @returns {Promise<Object|null>} seller object or null
 */
export async function getSellerByListingId(listingId) {
  if (!listingId) return null;
  const listingRef = doc(db, "listings", listingId);
  const listingSnap = await getDoc(listingRef);
  if (!listingSnap.exists()) return null;
  const listingData = listingSnap.data();
  // Support both sellerId (production) and createdBy (legacy)
  const sellerUserId = listingData.sellerId || listingData.createdBy;
  return getUserById(sellerUserId);
}
