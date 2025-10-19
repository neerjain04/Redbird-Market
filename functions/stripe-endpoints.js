// Stripe Connect Express endpoints for RedBird Markets

const functions = require('firebase-functions/v1');
const admin = require('firebase-admin');
const cors = require('cors')({ 
  origin: true,
  credentials: true,
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
});

// Load environment variables in development
if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}

const stripeSecretKey = process.env.STRIPE_SECRET_KEY || functions.config().stripe?.secret_key || 'sk_test_placeholder';
const stripe = require('stripe')(stripeSecretKey);

// Stripe Connect Express configuration
// NOTE: This must match PLATFORM.FEE_PERCENTAGE in src/constants/index.js
const CONNECT_CONFIG = {
  platformFeePercentage: 0.05, // 5% platform fee for RedBird Markets
  returnUrl: 'https://redbirdmarkets.com/seller-success',
  refreshUrl: 'https://redbirdmarkets.com/seller-retry',
  businessProfile: {
    name: 'RedBird Markets Seller',
    url: 'https://redbirdmarkets.com',
    support_url: 'https://redbirdmarkets.com/support',
  }
};



// Create seller account
exports.createSellerAccount = functions.region('us-central1').https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }

  const { email, name } = data;
  const userId = context.auth.uid;

  // Development mode: return mock data instead of calling Stripe
  if (stripeSecretKey === 'sk_test_placeholder' || process.env.NODE_ENV !== 'production') {
    console.log('Development mode: returning mock Stripe account data');
    return {
      accountId: `acct_dev_${userId.slice(0, 8)}`,
      onboardingUrl: `https://localhost:3000/seller-success?mock=true`,
      success: true
    };
  }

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

    return {
      accountId: account.id,
      onboardingUrl: accountLink.url,
      existing: false,
    };
  } catch (error) {
    throw new functions.https.HttpsError('internal', 'Unable to create seller account');
  }
});

// Refresh onboarding link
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
    throw new functions.https.HttpsError('internal', 'Unable to refresh onboarding link');
  }
});

// Create checkout session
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
    
    // Detailed seller account validation
    if (!seller.stripeConnectAccountId) {
      console.error(`Seller ${sellerId} missing stripeConnectAccountId`);
      throw new functions.https.HttpsError(
        'failed-precondition', 
        'Seller has not completed Stripe onboarding. Please visit your profile to set up payments.'
      );
    }
    
    if (seller.sellerStatus !== 'active') {
      console.error(`Seller ${sellerId} status is ${seller.sellerStatus}, not 'active'`);
      throw new functions.https.HttpsError(
        'failed-precondition', 
        `Seller account status is '${seller.sellerStatus}'. Please complete account verification.`
      );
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
    throw new functions.https.HttpsError('internal', 'Unable to create checkout session');
  }
});

// Stripe webhook handler
exports.handleStripeWebhook = functions.region('us-central1').https.onRequest(async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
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
    
    case 'charge.dispute.created':
      const disputeCreated = event.data.object;
      await handleDisputeCreated(disputeCreated);
      break;
    
    case 'charge.dispute.updated':
      const disputeUpdated = event.data.object;
      await handleDisputeUpdated(disputeUpdated);
      break;
    
    case 'charge.dispute.closed':
      const disputeClosed = event.data.object;
      await handleDisputeClosed(disputeClosed);
      break;
    
    default:
      // Unhandled event type
      console.log(`Unhandled event type: ${event.type}`);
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
      stripePaymentIntentId: paymentIntent.id, // Match frontend field name
      listingId,
      sellerId,
      buyerId,
      amount: paymentIntent.amount, // Keep in cents to match frontend
      sellerAmount: Math.round(paymentIntent.amount * 0.95), // 95% goes to seller
      platformFee: Math.round(paymentIntent.amount * 0.05), // 5% platform fee
      status: 'completed',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    console.log(`Transaction created for payment ${paymentIntent.id}, listing ${listingId}`);

    await sendTransactionNotifications(listingId, sellerId, buyerId, paymentIntent);
  } catch (error) {
    // Handle error silently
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

  } catch (error) {
    // Handle error silently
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

// Handle dispute created
async function handleDisputeCreated(dispute) {
  try {
    const charge = dispute.charge;
    const paymentIntentId = dispute.payment_intent;

    // Find transaction
    const transactionSnap = await admin.firestore()
      .collection('transactions')
      .where('stripePaymentIntentId', '==', paymentIntentId)
      .limit(1)
      .get();

    if (transactionSnap.empty) return;

    const transactionDoc = transactionSnap.docs[0];
    const transaction = transactionDoc.data();

    // Record dispute in database
    await admin.firestore().collection('disputes').add({
      disputeId: dispute.id,
      chargeId: charge,
      paymentIntentId,
      transactionId: transactionDoc.id,
      listingId: transaction.listingId,
      sellerId: transaction.sellerId,
      buyerId: transaction.buyerId,
      amount: dispute.amount / 100,
      reason: dispute.reason,
      status: dispute.status,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    // Notify seller about dispute
    await admin.firestore().collection('notifications').add({
      userId: transaction.sellerId,
      type: 'dispute_created',
      title: '⚠️ Payment Dispute Filed',
      message: `A buyer has disputed a payment. Stripe will contact you with instructions to submit evidence. You have 7-14 days to respond.`,
      disputeId: dispute.id,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      read: false,
      priority: 'high',
    });

    console.log(`Dispute created: ${dispute.id} for transaction ${transactionDoc.id}`);
  } catch (error) {
    console.error('Error handling dispute created:', error);
  }
}

// Handle dispute updated
async function handleDisputeUpdated(dispute) {
  try {
    // Update dispute record
    const disputeSnap = await admin.firestore()
      .collection('disputes')
      .where('disputeId', '==', dispute.id)
      .limit(1)
      .get();

    if (!disputeSnap.empty) {
      await disputeSnap.docs[0].ref.update({
        status: dispute.status,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    }

    console.log(`Dispute updated: ${dispute.id} - Status: ${dispute.status}`);
  } catch (error) {
    console.error('Error handling dispute updated:', error);
  }
}

// Handle dispute closed
async function handleDisputeClosed(dispute) {
  try {
    const paymentIntentId = dispute.payment_intent;

    // Find transaction
    const transactionSnap = await admin.firestore()
      .collection('transactions')
      .where('stripePaymentIntentId', '==', paymentIntentId)
      .limit(1)
      .get();

    if (transactionSnap.empty) return;

    const transactionDoc = transactionSnap.docs[0];
    const transaction = transactionDoc.data();

    // Update dispute record
    const disputeSnap = await admin.firestore()
      .collection('disputes')
      .where('disputeId', '==', dispute.id)
      .limit(1)
      .get();

    if (!disputeSnap.empty) {
      await disputeSnap.docs[0].ref.update({
        status: dispute.status,
        closedAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    }

    // Notify seller of outcome
    const outcome = dispute.status === 'won' ? 'won' : 'lost';
    const message = outcome === 'won' 
      ? 'The dispute has been resolved in your favor. No funds will be deducted.'
      : 'The dispute was resolved in favor of the buyer. The payment has been refunded.';

    await admin.firestore().collection('notifications').add({
      userId: transaction.sellerId,
      type: 'dispute_closed',
      title: outcome === 'won' ? '✅ Dispute Won' : '❌ Dispute Lost',
      message,
      disputeId: dispute.id,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      read: false,
      priority: 'high',
    });

    console.log(`Dispute closed: ${dispute.id} - Outcome: ${outcome}`);
  } catch (error) {
    console.error('Error handling dispute closed:', error);
  }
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
    throw new functions.https.HttpsError('internal', 'Unable to process refund');
  }
});

// Check seller account status with Stripe
exports.getSellerStatus = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }

  const userId = context.auth.uid;

  try {
    // Get user document
    const userRef = admin.firestore().doc(`users/${userId}`);
    const userSnap = await userRef.get();
    
    if (!userSnap.exists) {
      throw new functions.https.HttpsError('not-found', 'User not found');
    }

    const userData = userSnap.data();
    
    // If no Stripe account, status is not_started
    if (!userData.stripeConnectAccountId) {
      return { 
        status: 'not_started',
        accountId: null,
        detailsSubmitted: false,
        chargesEnabled: false,
        payoutsEnabled: false
      };
    }

    // Development mode: return mock status
    if (stripeSecretKey === 'sk_test_placeholder' || stripeSecretKey === 'sk_test_51234567890abcdef') {
      console.log('Development mode: returning mock seller status');
      return {
        status: 'pending',
        accountId: userData.stripeConnectAccountId,
        detailsSubmitted: false,
        chargesEnabled: false,
        payoutsEnabled: false,
        mockMode: true
      };
    }

    // Retrieve account from Stripe
    const account = await stripe.accounts.retrieve(userData.stripeConnectAccountId);
    
    // Determine status based on Stripe account capabilities
    let status = 'pending';
    if (account.details_submitted && account.charges_enabled && account.payouts_enabled) {
      status = 'active';
    } else if (account.details_submitted) {
      status = 'restricted';
    }

    // Update user document with current status
    await userRef.update({
      sellerStatus: status,
      stripeAccountUpdated: admin.firestore.FieldValue.serverTimestamp(),
    });

    return {
      status,
      accountId: account.id,
      detailsSubmitted: account.details_submitted,
      chargesEnabled: account.charges_enabled,
      payoutsEnabled: account.payouts_enabled,
      requirements: account.requirements || {}
    };
  } catch (error) {
    console.error('Error checking seller status:', error);
    throw new functions.https.HttpsError('internal', 'Unable to check seller status');
  }
});

// Get or create Stripe customer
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
    throw new functions.https.HttpsError('internal', 'Unable to create customer');
  }
});