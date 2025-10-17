// src/utils/chatUtils.js
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../services/firebase";

/**
 * Start or return an existing chat between two users for a listing
 * @param {string} buyerUid - UID of the buyer (current user)
 * @param {string} sellerUid - UID of the seller
 * @param {string} listingId - Firestore ID of the listing
 * @returns {Promise<string>} chatId of the conversation
 */
export async function startDirect(buyerUid, sellerUid, listingId) {
  // Validate inputs
  if (!buyerUid || !sellerUid || !listingId) {
    console.error("Missing parameters:", { buyerUid, sellerUid, listingId });
    throw new Error("Missing required parameters for message thread");
  }

  // Prevent duplicates by making a deterministic ID
  const chatId = `${buyerUid}_${sellerUid}_${listingId}`;
  const chatRef = doc(db, "messages", chatId);

  try {
    console.log("Checking for existing chat:", chatId);
    const chatSnap = await getDoc(chatRef);
    
    if (!chatSnap.exists()) {
      console.log("Creating new chat thread:", chatId);
      await setDoc(chatRef, {
        participants: [buyerUid, sellerUid],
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
