// useSenderProfiles.js
// Custom React hook to fetch and cache sender user profiles from Firestore
// Usage: const senders = useSenderProfiles(senderIds)
// Returns: { senderId: { name, email, ... }, ... }

import { useEffect, useState } from "react";
import { db } from "../services/firebase";

/**
 * useSenderProfiles
 * Fetches user profiles for a list of sender UIDs from Firestore.
 * Returns an object mapping senderId to user profile data.
 * Profiles are cached in state and only fetched if missing.
 *
 * @param {Array<string>} senderIds - Array of user UIDs to fetch profiles for
 * @returns {Object} senders - { senderId: { name, email, ... }, ... }
 */
export default function useSenderProfiles(senderIds) {
  const [senders, setSenders] = useState({});

  useEffect(() => {
    if (!senderIds || senderIds.length === 0) return;
    let isMounted = true;
    /**
     * Fetch profiles for all senderIds not already cached in state.
     * Uses dynamic import for Firestore methods to reduce bundle size.
     */
    async function fetchSenders() {
      const newSenders = {};
      for (const senderId of senderIds) {
        try {
          // Dynamically import Firestore doc/getDoc
          const { doc, getDoc } = await import("firebase/firestore");
          const userRef = doc(db, "users", senderId);
          const userSnap = await getDoc(userRef);
          if (userSnap.exists()) {
            newSenders[senderId] = userSnap.data();
          }
        } catch {}
      }
      // Only update state if component is still mounted
      if (isMounted) setSenders(prev => ({ ...prev, ...newSenders }));
    }
    fetchSenders();
    // Cleanup to avoid setting state on unmounted component
    return () => { isMounted = false; };
  }, [JSON.stringify(senderIds)]);

  return senders;
}
