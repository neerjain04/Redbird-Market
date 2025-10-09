// functions/index.js
/*
If changes are made to this file, redeploy the functions:
firebase deploy --only functions
*/
const admin = require("firebase-admin");
const functions = require("firebase-functions/v1"); // v1 import
const auth = require("firebase-functions/v1/auth"); // auth triggers
const { FieldValue } = require('firebase-admin/firestore');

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

/**
 * HTTPS function to test server-side connectivity to Firestore & Storage.
 * Returns success booleans and error messages.
 */
exports.diagnosticsPing = functions.region(REGION).https.onRequest(async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') {
    res.set('Access-Control-Allow-Methods', 'GET, POST');
    res.set('Access-Control-Allow-Headers', 'Content-Type');
    res.status(204).send('');
    return;
  }
  const result = { firestore: null, storage: null, meta: { projectId: process.env.GCLOUD_PROJECT } };
  try {
    const fs = admin.firestore();
    // Attempt listCollections at root to surface database-level NOT_FOUND vs doc-level issues
    let rootCollections = [];
    try {
      const cols = await fs.listCollections();
      rootCollections = cols.map(c => c.id);
    } catch (inner) {
      result.meta.listCollectionsError = inner.message;
    }
    const docRef = fs.collection('diagnostics').doc('serverPing');
    await docRef.set({ serverTime: FieldValue.serverTimestamp(), ts: Date.now() }, { merge: true });
    const snap = await docRef.get();
    result.firestore = { ok: true, exists: snap.exists, rootCollections };
  } catch (e) {
    result.firestore = { ok: false, error: e.message, code: e.code };
  }
  try {
    const file = admin.storage().bucket().file('diagnostics/server-ping.txt');
    await file.save('ping', { resumable: false, contentType: 'text/plain' });
    const [exists] = await file.exists();
    result.storage = { ok: exists };
  } catch (e) {
    result.storage = { ok: false, error: e.message };
  }
  res.json(result);
});

// Import Stripe Connect Express endpoints
const stripeEndpoints = require('./stripe-endpoints');

// Export Stripe functions
exports.createSellerAccount = stripeEndpoints.createSellerAccount;
exports.createCheckoutSession = stripeEndpoints.createCheckoutSession;
exports.handleStripeWebhook = stripeEndpoints.handleStripeWebhook;
