// src/utils/chatUtils.js
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../services/firebase";

/**
 * Start or return an existing chat between two users for a listing
 * Creates a normalized thread ID that's the same regardless of who initiates the conversation
 * @param {string} user1Uid - UID of the first user (could be buyer or seller)
 * @param {string} user2Uid - UID of the second user (could be seller or buyer)
 * @param {string} listingId - Firestore ID of the listing
 * @returns {Promise<string>} chatId of the conversation
 */
export async function startDirect(user1Uid, user2Uid, listingId) {
  // Validate inputs
  if (!user1Uid || !user2Uid || !listingId) {
    console.error("Missing parameters:", { user1Uid, user2Uid, listingId });
    throw new Error("Missing required parameters for message thread");
  }

  // Prevent duplicates by making a deterministic ID regardless of who initiates
  // Always put user IDs in alphabetical order to ensure consistency
  const [firstUid, secondUid] = [user1Uid, user2Uid].sort();
  const chatId = `${firstUid}_${secondUid}_${listingId}`;
  const chatRef = doc(db, "messages", chatId);
  
  console.log("Creating deterministic chat ID:", {
    user1Uid,
    user2Uid,
    sorted: [firstUid, secondUid],
    chatId
  });

  try {
    console.log("Checking for existing chat:", chatId);
    const chatSnap = await getDoc(chatRef);
    
    // Check for potential duplicate threads (legacy format)
    const legacyId1 = `${user1Uid}_${user2Uid}_${listingId}`;
    const legacyId2 = `${user2Uid}_${user1Uid}_${listingId}`;
    
    if (legacyId1 !== chatId || legacyId2 !== chatId) {
      console.log("Checking for legacy duplicate threads:", { legacyId1, legacyId2, normalizedId: chatId });
      
      // Check if either legacy format exists
      const [legacy1Snap, legacy2Snap] = await Promise.all([
        getDoc(doc(db, "messages", legacyId1)),
        getDoc(doc(db, "messages", legacyId2))
      ]);
      
      if (legacy1Snap.exists() && legacy1Snap.id !== chatId) {
        console.warn("🚨 Found duplicate thread with legacy ID:", legacyId1);
      }
      if (legacy2Snap.exists() && legacy2Snap.id !== chatId) {
        console.warn("🚨 Found duplicate thread with legacy ID:", legacyId2);
      }
    }
    
    if (!chatSnap.exists()) {
      console.log("Creating new chat thread:", chatId);
      await setDoc(chatRef, {
        participants: [firstUid, secondUid], // Use sorted order for consistency
        listingId: listingId,
        lastMessage: "",
        lastUpdated: serverTimestamp(),
        createdAt: serverTimestamp(),
      });

      // Wait a moment and verify creation
      await new Promise(resolve => setTimeout(resolve, 500));
      const verifySnap = await getDoc(chatRef);
      if (!verifySnap.exists()) {
        console.error("Verification failed for chat:", chatId);
        throw new Error("Failed to create message thread document - verification failed");
      }
      console.log("Chat thread created successfully:", chatId);
    } else {
      console.log("Using existing chat thread:", chatId);
    }

    return chatId;
  } catch (error) {
    console.error("Error in startDirect:", error);
    console.error("Error details:", {
      code: error.code,
      message: error.message,
      name: error.name
    });
    throw error;
  }
}

/**
 * Development utility to find duplicate message threads for the same listing
 * @param {string} listingId - The listing ID to check for duplicates
 * @returns {Promise<Object[]>} Array of potential duplicate thread info
 */
export async function findDuplicateThreadsForListing(listingId) {
  // This is a development/debugging function
  console.log("🔍 Searching for duplicate threads for listing:", listingId);
  
  // Note: This would require a compound query or fetching all threads
  // For now, this is mainly for logging purposes
  // In production, you might want to implement a cleanup function
  
  return [];
}
