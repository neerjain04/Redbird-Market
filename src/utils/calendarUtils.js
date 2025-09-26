import { db } from "../services/firebase";
import { collection, addDoc, query, where, orderBy, getDocs, serverTimestamp } from "firebase/firestore";

// Add a calendar event to Firestore
export async function addCalendarEvent({ listingId, buyerId, sellerId, date, time, location, title }) {
  const ref = await addDoc(collection(db, "calendarEvents"), {
    listingId,
    buyerId,
    sellerId,
    date,
    time,
    location,
    title,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

// Fetch calendar events for a user
export async function fetchUserCalendarEvents(userId) {
  const q = query(
    collection(db, "calendarEvents"),
    where("$or", "in", [
      ["buyerId", "==", userId],
      ["sellerId", "==", userId]
    ]),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}
