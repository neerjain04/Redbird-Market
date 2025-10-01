// notifications.js
// Firestore utility for sending notifications (invites, messages, alerts, etc.)

import { db } from "../services/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

/**
 * Send a notification to a user.
 * @param {Object} notification - { recipientId, senderId, type, title, message, date, time, status }
 * @returns {Promise<string>} notificationId
 */
export async function sendNotification({ recipientId, senderId, type = "general", title, message, date, time, location = null, status = "unread" }) {
  const ref = await addDoc(collection(db, "notifications"), {
    recipientId,
    senderId,
    type,
    title,
    message,
    date,
    time,
    location,
    status,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

/**
 * Send a meeting invite notification to a user (invite-specific).
 * @param {Object} invite - { recipientId, senderId, date, time, message, location }
 * @returns {Promise<string>} notificationId
 */
export async function sendInviteNotification({ recipientId, senderId, date, time, message, location }) {
  return sendNotification({
    recipientId,
    senderId,
    type: "invite",
    title: "Meeting Invite",
    message,
    date,
    time,
    location,
    status: "pending"
  });
}
