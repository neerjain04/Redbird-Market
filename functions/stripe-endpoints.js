// functions/stripe-endpoints.js
// Firebase Cloud Functions for Stripe Connect Express Marketplace
// RedBird Market - Multi-vendor marketplace for ISU students

const functions = require('firebase-functions/v1');
const admin = require('firebase-admin');
const cors = require('cors')({ origin: true });

// Initialize Stripe (will be configured when you set up your keys)
let stripe;
try {
  stripe = require('stripe')(functions.config().stripe?.secret_key || 'sk_test_placeholder');
} catch (error) {
  console.log('Stripe configuration not found, using placeholder');
  stripe = require('stripe')('sk_test_placeholder');
}

// Stripe Connect Express configuration
const CONNECT_CONFIG = {
  platformFeePercentage: 0.05, // 5% platform fee for RedBird Market
  returnUrl: 'https://redbird-market.web.app/seller-success',
  refreshUrl: 'https://redbird-market.web.app/seller-retry',
  businessProfile: {
    name: 'RedBird Market Seller',
    url: 'https://redbird-market.web.app',
    support_url: 'https://redbird-market.web.app/support',
  }
};

// ========================================
// STRIPE CONNECT EXPRESS FUNCTIONS
// ========================================

// Create Stripe Connect Express Account for Seller
exports.createSellerAccount = functions.region('us-central1').https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }

  const { email, name } = data;
  const userId = context.auth.uid;

  try {
    // Check if user already has a Connect account
    const userRef = admin.firestore().doc(`users/${userId}`);
    const userSnap = await userRef.get();
    
    if (!userSnap.exists) {
      throw new functions.https.HttpsError('not-found', 'User not found');
    }

    const userData = userSnap.data();
    if (userData.stripeConnectAccountId) {
      // Account exists, just create new onboarding link
      const accountLink = await stripe.accountLinks.create({
        account: userData.stripeConnectAccountId,
        refresh_url: CONNECT_CONFIG.refreshUrl,
        return_url: CONNECT_CONFIG.returnUrl,
        type: 'account_onboarding',
      });

      return {
        accountId: userData.stripeConnectAccountId,
        onboardingUrl: accountLink.url,
        existing: true,
      };
    }

    // Create new Express account
    const account = await stripe.accounts.create({
      type: 'express',
      country: 'US',
      email: email,
      capabilities: {
        card_payments: { requested: true },
        transfers: { requested: true },
      },
      business_profile: CONNECT_CONFIG.businessProfile,
      settings: {
        payouts: {
          schedule: {
            interval: 'daily', // Daily payouts for sellers
          },
        },
      },
    });

    // Create onboarding link
    const accountLink = await stripe.accountLinks.create({
      account: account.id,
      refresh_url: CONNECT_CONFIG.refreshUrl,
      return_url: CONNECT_CONFIG.returnUrl,
      type: 'account_onboarding',
    });

    // Store account ID in user document
    await userRef.update({
      stripeConnectAccountId: account.id,
      sellerStatus: 'pending',
      sellerOnboardingStarted: admin.firestore.FieldValue.serverTimestamp(),
    });

    console.log(`Created Connect Express account for user ${userId}: ${account.id}`);

    return {
      accountId: account.id,
      onboardingUrl: accountLink.url,
      existing: false,
    };
  } catch (error) {
    console.error('Error creating seller account:', error);
    throw new functions.https.HttpsError('internal', 'Unable to create seller account');
  }
});

// Refresh Seller Onboarding Link
exports.refreshSellerOnboardingLink = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }

  const { accountId } = data;
  const userId = context.auth.uid;

  try {
    // Verify the account belongs to this user
    const userRef = admin.firestore().doc(`users/${userId}`);
    const userSnap = await userRef.get();
    
    if (!userSnap.exists || userSnap.data().stripeConnectAccountId !== accountId) {
      throw new functions.https.HttpsError('permission-denied', 'Account does not belong to user');
    }

    // Create fresh onboarding link
    const accountLink = await stripe.accountLinks.create({
      account: accountId,
      refresh_url: CONNECT_CONFIG.refreshUrl,
      return_url: CONNECT_CONFIG.returnUrl,
      type: 'account_onboarding',
    });

    return {
      onboardingUrl: accountLink.url,
    };
  } catch (error) {
    console.error('Error refreshing onboarding link:', error);
    throw new functions.https.HttpsError('internal', 'Unable to refresh onboarding link');
  }
});

// Create Checkout Session for Marketplace Purchase
exports.createCheckoutSession = functions.region('us-central1').https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }

  const { listingId, sellerId } = data;
  const buyerId = context.auth.uid;

  try {
    // Get listing details
    const listingRef = admin.firestore().doc(`listings/${listingId}`);
    const listingSnap = await listingRef.get();
    
    if (!listingSnap.exists) {
      throw new functions.https.HttpsError('not-found', 'Listing not found');
    }
    
    const listing = listingSnap.data();
    if (listing.status === 'sold') {
      throw new functions.https.HttpsError('failed-precondition', 'Item is already sold');
    }

    // Get seller's Connect account
    const sellerRef = admin.firestore().doc(`users/${sellerId}`);
    const sellerSnap = await sellerRef.get();
    
    if (!sellerSnap.exists) {
      throw new functions.https.HttpsError('not-found', 'Seller not found');
    }

    const seller = sellerSnap.data();
    if (!seller.stripeConnectAccountId || seller.sellerStatus !== 'active') {
      throw new functions.https.HttpsError('failed-precondition', 'Seller account not set up');
    }

    const itemPrice = Math.round(listing.price * 100); // Convert to cents
    const platformFee = Math.round(itemPrice * CONNECT_CONFIG.platformFeePercentage);

    // Create Payment Intent with Connect Express for embedded checkout
    const paymentIntent = await stripe.paymentIntents.create({
      amount: itemPrice,
      currency: 'usd',
      payment_method_types: ['card'],
      application_fee_amount: platformFee,
      transfer_data: {
        destination: seller.stripeConnectAccountId,
      },
      metadata: {
        listingId,
        sellerId,
        buyerId,
        listingTitle: listing.title,
        platformFee: platformFee.toString(),
      },
    });

    // Store payment intent info
    await admin.firestore().collection('paymentIntents').doc(paymentIntent.id).set({
      paymentIntentId: paymentIntent.id,
      listingId,
      sellerId,
      buyerId,
      amount: itemPrice,
      platformFee,
      status: 'created',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    return {
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    };
  } catch (error) {
    console.error('Error creating checkout session:', error);
    throw new functions.https.HttpsError('internal', 'Unable to create checkout session');
  }
});

// Handle successful payments (webhook)
exports.handleStripeWebhook = functions.region('us-central1').https.onRequest(async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      await handlePaymentSuccess(paymentIntent);
      break;
    
    case 'payment_intent.payment_failed':
      const failedPayment = event.data.object;
      await handlePaymentFailure(failedPayment);
      break;
    
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
});

// Handle successful payment
async function handlePaymentSuccess(paymentIntent) {
  const { listingId, sellerId, buyerId } = paymentIntent.metadata;

  try {
    // Update listing status to sold
    await admin.firestore().doc(`listings/${listingId}`).update({
      status: 'sold',
      soldAt: admin.firestore.FieldValue.serverTimestamp(),
      soldTo: buyerId,
      paymentIntentId: paymentIntent.id,
    });

    // Create transaction record
    await admin.firestore().collection('transactions').add({
      paymentIntentId: paymentIntent.id,
      listingId,
      sellerId,
      buyerId,
      amount: paymentIntent.amount / 100, // Convert from cents
      status: 'completed',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    // Send notifications to both parties
    await sendTransactionNotifications(listingId, sellerId, buyerId, paymentIntent);

    console.log(`Payment successful for listing ${listingId}`);
  } catch (error) {
    console.error('Error handling payment success:', error);
  }
}

// Handle failed payment
async function handlePaymentFailure(paymentIntent) {
  const { listingId, sellerId, buyerId } = paymentIntent.metadata;

  try {
    // Update payment intent record
    await admin.firestore().doc(`paymentIntents/${paymentIntent.id}`).update({
      status: 'failed',
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    console.log(`Payment failed for listing ${listingId}`);
  } catch (error) {
    console.error('Error handling payment failure:', error);
  }
}

// Send notifications
async function sendTransactionNotifications(listingId, sellerId, buyerId, paymentIntent) {
  // Get listing details
  const listingSnap = await admin.firestore().doc(`listings/${listingId}`).get();
  const listing = listingSnap.data();

  // Notification for seller
  await admin.firestore().collection('notifications').add({
    userId: sellerId,
    type: 'sale_completed',
    title: 'Item Sold! 🎉',
    message: `Your item "${listing.title}" has been sold for $${paymentIntent.amount / 100}`,
    listingId,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    read: false,
  });

  // Notification for buyer
  await admin.firestore().collection('notifications').add({
    userId: buyerId,
    type: 'purchase_completed',
    title: 'Purchase Complete! ✅',
    message: `You successfully purchased "${listing.title}" for $${paymentIntent.amount / 100}`,
    listingId,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    read: false,
  });
}

// Process refund
exports.processRefund = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }

  const { paymentIntentId, amount } = data;
  const userId = context.auth.uid;

  try {
    // Verify user has permission to refund this payment
    const transactionSnap = await admin.firestore()
      .collection('transactions')
      .where('paymentIntentId', '==', paymentIntentId)
      .get();

    if (transactionSnap.empty) {
      throw new functions.https.HttpsError('not-found', 'Transaction not found');
    }

    const transaction = transactionSnap.docs[0].data();
    
    // Only seller or admin can process refunds
    if (transaction.sellerId !== userId) {
      throw new functions.https.HttpsError('permission-denied', 'Not authorized to refund this payment');
    }

    // Process refund with Stripe
    const refund = await stripe.refunds.create({
      payment_intent: paymentIntentId,
      amount: amount ? Math.round(amount * 100) : undefined, // Partial or full refund
    });

    // Update transaction record
    await admin.firestore().collection('refunds').add({
      refundId: refund.id,
      paymentIntentId,
      amount: refund.amount / 100,
      status: refund.status,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    return {
      refundId: refund.id,
      status: refund.status,
      amount: refund.amount / 100,
    };
  } catch (error) {
    console.error('Error processing refund:', error);
    throw new functions.https.HttpsError('internal', 'Unable to process refund');
  }
});

// Get user's Stripe customer ID or create one
exports.getOrCreateCustomer = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }

  const userId = context.auth.uid;

  try {
    // Check if user already has a Stripe customer ID
    const userRef = admin.firestore().doc(`users/${userId}`);
    const userSnap = await userRef.get();
    
    if (!userSnap.exists) {
      throw new functions.https.HttpsError('not-found', 'User not found');
    }

    const userData = userSnap.data();
    
    if (userData.stripeCustomerId) {
      return { customerId: userData.stripeCustomerId };
    }

    // Create new Stripe customer
    const customer = await stripe.customers.create({
      email: userData.email,
      name: userData.name,
      metadata: {
        firebaseUID: userId,
      },
    });

    // Save customer ID to user document
    await userRef.update({
      stripeCustomerId: customer.id,
    });

    return { customerId: customer.id };
  } catch (error) {
    console.error('Error creating Stripe customer:', error);
    throw new functions.https.HttpsError('internal', 'Unable to create customer');
  }
});