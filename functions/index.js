// functions/index.js
/*
If changes are made to this file, redeploy the functions:
firebase deploy --only functions
*/
const admin = require("firebase-admin");
const functions = require("firebase-functions/v1"); // v1 import
const auth = require("firebase-functions/v1/auth"); // auth triggers

// Set a default region for all functions (adjust to your Firestore database location)
const REGION = 'us-central1';

admin.initializeApp();

/**
 * Trigger on new user creation
 * - Delete immediately if email is not ISU
 */
exports.validateISUEmail = auth.user().onCreate(async (user) => {
  const email = user.email || "";

  // Delete immediately if not ISU email
  if (!email.endsWith("@ilstu.edu")) {
    console.log(`Deleting non-ISU account: ${email}`);
    await admin.auth().deleteUser(user.uid);
    return;
  }

  // Do NOT delete unverified ISU accounts immediately
  // Allow them 24 hours to verify via email
  console.log(`ISU email detected: ${email}. Waiting for verification.`);
});

/**
 * Scheduled function to delete unverified ISU accounts older than 24 hours
 */
exports.deleteUnverifiedUsers = functions.region(REGION).pubsub
  .schedule("every 24 hours") // Adjust as needed
  .onRun(async () => {
    console.log("Running daily cleanup of unverified users...");

    const { users } = await admin.auth().listUsers();
    const now = Date.now();

    for (const user of users) {
      if (!user.emailVerified && user.email?.endsWith("@ilstu.edu")) {
        const creationTime = new Date(user.metadata.creationTime).getTime();
        const ageHours = (now - creationTime) / (1000 * 60 * 60);

        if (ageHours > 24) {
          console.log(`Deleting unverified ISU account: ${user.email}`);
          await admin.auth().deleteUser(user.uid);
        }
      }
    }

    console.log("Daily cleanup complete.");
    return null;
  });
