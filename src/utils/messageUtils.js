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
  // Prevent duplicates by making a deterministic ID
  const chatId = `${buyerUid}_${sellerUid}_${listingId}`;
  const chatRef = doc(db, "messages", chatId);

  const chatSnap = await getDoc(chatRef);
  if (!chatSnap.exists()) {
    await setDoc(chatRef, {
      participants: [buyerUid, sellerUid],
      listingId: listingId,
      lastMessage: "",
      lastUpdated: serverTimestamp(),
    });
  }

  return chatId;
}
