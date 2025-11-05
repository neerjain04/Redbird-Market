// functions/index.js - STABLE V1 FUNCTIONS FOR PRODUCTION SAFETY
const admin = require("firebase-admin");
const functions = require("firebase-functions/v1");
const auth = require("firebase-functions/v1/auth");
const { FieldValue } = require('firebase-admin/firestore');

const REGION = 'us-central1';

admin.initializeApp();

// Validate ISU email on user creation - V1 FOR PRODUCTION STABILITY
exports.validateISUEmail = auth.user().onCreate(async (user) => {
  const email = user.email || "";

  if (!email.endsWith("@ilstu.edu")) {
    await admin.auth().deleteUser(user.uid);
    return;
  }
});

// Delete unverified ISU accounts older than 24 hours - V1 FOR PRODUCTION STABILITY
exports.deleteUnverifiedUsers = functions.region(REGION).pubsub
  .schedule("every 24 hours")
  .onRun(async () => {
    const { users } = await admin.auth().listUsers();
    const now = Date.now();

    for (const user of users) {
      if (!user.emailVerified && user.email?.endsWith("@ilstu.edu")) {
        const creationTime = new Date(user.metadata.creationTime).getTime();
        const ageHours = (now - creationTime) / (1000 * 60 * 60);

        if (ageHours > 24) {
          await admin.auth().deleteUser(user.uid);
        }
      }
    }
    return null;
  });

// Diagnostics endpoint for Firebase connectivity - V1 FOR PRODUCTION STABILITY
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

// Stripe Connect Standard endpoints
const stripeEndpoints = require('./stripe-endpoints');
exports.createSellerAccount = stripeEndpoints.createSellerAccount;
exports.getSellerStatus = stripeEndpoints.getSellerStatus;
exports.refreshSellerOnboardingLink = stripeEndpoints.refreshSellerOnboardingLink;
exports.createCheckoutSession = stripeEndpoints.createCheckoutSession;
exports.handleStripeWebhook = stripeEndpoints.handleStripeWebhook;
exports.processRefund = stripeEndpoints.processRefund;
exports.getOrCreateCustomer = stripeEndpoints.getOrCreateCustomer;

// Automated Firestore Backups
const backupFirestore = require('./backupFirestore');
exports.scheduledFirestoreBackup = backupFirestore.scheduledFirestoreBackup;
exports.manualFirestoreBackup = backupFirestore.manualFirestoreBackup;

// Contact form and issue reporting
const contactEndpoints = require('./contact-endpoints');
exports.submitContactForm = contactEndpoints.submitContactForm;
exports.submitIssueReport = contactEndpoints.submitIssueReport;
exports.getUserContactMessages = contactEndpoints.getUserContactMessages;
exports.getUserIssueReports = contactEndpoints.getUserIssueReports;
