// Quick script to manually fix seller account in Firestore
// Run this with: node fix-seller-account.js

const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json'); // You'll need to download this from Firebase Console

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function fixSellerAccount() {
  try {
    // Replace this with the seller's email or UID
    const sellerEmail = 'seller@ilstu.edu'; // UPDATE THIS
    
    console.log('Searching for seller:', sellerEmail);
    
    // Find the seller by email
    const usersSnapshot = await db.collection('users')
      .where('email', '==', sellerEmail)
      .limit(1)
      .get();
    
    if (usersSnapshot.empty) {
      console.error('Seller not found!');
      return;
    }
    
    const sellerDoc = usersSnapshot.docs[0];
    const sellerData = sellerDoc.data();
    
    console.log('Current seller data:', {
      sellerStatus: sellerData.sellerStatus,
      stripeConnectAccountId: sellerData.stripeConnectAccountId
    });
    
    // Get the Stripe account ID from Stripe dashboard
    // It should look like: acct_1234567890ABCDEF
    const stripeAccountId = 'acct_XXXXXXXXXXXXX'; // UPDATE THIS FROM STRIPE DASHBOARD
    
    // Update the seller document
    await sellerDoc.ref.update({
      stripeConnectAccountId: stripeAccountId,
      sellerStatus: 'active',
      sellerAccountFixed: new Date()
    });
    
    console.log('✅ Seller account updated successfully!');
    console.log('New seller data:', {
      stripeConnectAccountId: stripeAccountId,
      sellerStatus: 'active'
    });
    
  } catch (error) {
    console.error('Error fixing seller account:', error);
  }
  
  process.exit(0);
}

fixSellerAccount();
