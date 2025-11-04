// src/utils/messageUtils.js (Development-safe version)
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../services/firebase";
import { devLog } from "./environment";

// Temporary debug function that works in both dev and production
const debugLog = (message, data) => {
  console.log(`🔧 DEBUG: ${message}`, data);
  devLog.info(message, data);
};

/**
 * Start or return an existing chat between two users for a listing
 * Creates a normalized thread ID that's the same regardless of who initiates the conversation
 * @param {string} user1Uid - UID of the first user (could be buyer or seller)
 * @param {string} user2Uid - UID of the second user (could be seller or buyer)
 * @param {string} listingId - Firestore ID of the listing
 * @returns {Promise<string>} chatId of the conversation
 */
export async function startDirect(user1Uid, user2Uid, listingId) {
  debugLog("startDirect called with:", { user1Uid, user2Uid, listingId });
  
  // Check current user auth state
  const currentUser = auth.currentUser;
  debugLog("Current user auth state:", {
    uid: currentUser?.uid,
    email: currentUser?.email,
    emailVerified: currentUser?.emailVerified,
    isAnonymous: currentUser?.isAnonymous
  });
  
  // Validate inputs
  if (!user1Uid || !user2Uid || !listingId) {
    debugLog("Missing required parameters:", { user1Uid, user2Uid, listingId });
    throw new Error("Missing required parameters for message thread");
  }

  // Prevent duplicates by making a deterministic ID regardless of who initiates
  // Always put user IDs in alphabetical order to ensure consistency
  const [firstUid, secondUid] = [user1Uid, user2Uid].sort();
  const chatId = `${firstUid}_${secondUid}_${listingId}`;
  const chatRef = doc(db, "messages", chatId);
  
  debugLog("Generated chatId:", chatId);
  debugLog("Firebase db instance:", db?.app?.name);

  try {
    debugLog("Checking if chat exists...", { chatId });
    const chatSnap = await getDoc(chatRef);
    debugLog("Chat document query result:", { exists: chatSnap.exists(), data: chatSnap.data() });
    
    // Check for potential duplicate threads (legacy format)
    const legacyId1 = `${user1Uid}_${user2Uid}_${listingId}`;
    const legacyId2 = `${user2Uid}_${user1Uid}_${listingId}`;
    
    if (legacyId1 !== chatId || legacyId2 !== chatId) {
      // Check if either legacy format exists
      await Promise.all([
        getDoc(doc(db, "messages", legacyId1)),
        getDoc(doc(db, "messages", legacyId2))
      ]);
      
      // Legacy duplicates exist but we'll use the normalized ID
    }
    
    if (!chatSnap.exists()) {
      debugLog("Chat doesn't exist, creating new one...", { chatId });
      const chatData = {
        participants: [firstUid, secondUid], // Use sorted order for consistency
        listingId: listingId,
        lastMessage: "",
        lastUpdated: serverTimestamp(),
        createdAt: serverTimestamp(),
      };
      debugLog("Chat data to create:", chatData);
      debugLog("Current user should be in participants:", { 
        currentUserId: currentUser?.uid, 
        isInParticipants: chatData.participants.includes(currentUser?.uid) 
      });
      
      try {
        await setDoc(chatRef, chatData);
        debugLog("Chat document created successfully, waiting for verification...", { chatId });
      } catch (setDocError) {
        debugLog("ERROR creating chat document:", { 
          error: setDocError.message, 
          code: setDocError.code,
          details: setDocError
        });
        throw setDocError;
      }

      // Wait a moment and verify creation
      await new Promise(resolve => setTimeout(resolve, 500));
      const verifySnap = await getDoc(chatRef);
      if (!verifySnap.exists()) {
        devLog.error("Chat document verification failed");
        throw new Error("Failed to create message thread document - verification failed");
      }
      devLog.success("Chat document verified successfully");
    } else {
      devLog.info("Chat already exists, using existing");
    }

    devLog.success("startDirect returning chatId:", chatId);
    return chatId;
  } catch (error) {
    devLog.error("Error in startDirect:", error);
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
  // Note: This would require a compound query or fetching all threads
  // For now, this is mainly for logging purposes
  // In production, you might want to implement a cleanup function
  
  return [];
}
