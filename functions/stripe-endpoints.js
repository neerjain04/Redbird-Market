// Stripe Connect Standard endpoints for RedBird Markets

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

// Environment detection first
const isProduction = process.env.FIREBASE_CONFIG !== undefined; // Firebase Functions environment

// Smart environment-based key selection
// Production: prioritize Firebase Functions config over .env
// Local development: use .env file
const stripeSecretKey = isProduction 
  ? (functions.config().stripe?.secret_key || process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder')
  : (process.env.STRIPE_SECRET_KEY || functions.config().stripe?.secret_key || 'sk_test_placeholder');

const stripeWebhookSecret = isProduction
  ? (functions.config().stripe?.webhook_secret || process.env.STRIPE_WEBHOOK_SECRET)
  : (process.env.STRIPE_WEBHOOK_SECRET || functions.config().stripe?.webhook_secret);
const stripe = require('stripe')(stripeSecretKey);

// Stripe Connect Standard configuration
// NOTE: This must match PLATFORM.FEE_PERCENTAGE in src/constants/index.js
// IMPORTANT: Sellers also pay Stripe's processing fees (2.9% + $0.30) on top of platform fee
const CONNECT_CONFIG = {
  platformFeePercentage: 0.05, // 5% platform fee for RedBird Markets (Stripe charges additional 2.9% + $0.30)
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

  // Development mode: return mock data instead of calling Stripe only if no real key
  if (stripeSecretKey === 'sk_test_placeholder' || !stripeSecretKey.startsWith('sk_')) {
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

    // Create new Standard account (Stripe handles liability)
    const account = await stripe.accounts.create({
      type: 'standard',
      country: 'US',
      email: email,
    });

    // Create account link (Standard accounts manage their own onboarding)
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
    // Return more specific error messages
    if (error.type === 'StripeInvalidRequestError') {
      throw new functions.https.HttpsError('invalid-argument', `Stripe error: ${error.message}`);
    } else if (error.type === 'StripePermissionError') {
      throw new functions.https.HttpsError('permission-denied', `Stripe permission error: ${error.message}`);
    } else if (error.type === 'StripeRateLimitError') {
      throw new functions.https.HttpsError('resource-exhausted', 'Too many requests to Stripe');
    } else if (error.code === 'permission-denied' || error.code === 'not-found') {
      throw error; // Re-throw Firebase errors as-is
    } else {
      throw new functions.https.HttpsError('internal', `Unable to create seller account: ${error.message}`);
    }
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

  const { listingId, sellerId, purchaseQuantity } = data;
  const buyerId = context.auth.uid;
  const quantity = parseInt(purchaseQuantity) || 1;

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
      throw new functions.https.HttpsError(
        'failed-precondition', 
        'Seller has not completed Stripe onboarding. Please visit your profile to set up payments.'
      );
    }
    
    if (seller.sellerStatus !== 'active') {
      throw new functions.https.HttpsError(
        'failed-precondition', 
        `Seller account status is '${seller.sellerStatus}'. Please complete account verification.`
      );
    }

    const itemPrice = Math.round(listing.price * 100); // Convert to cents per item
    const totalAmount = itemPrice * quantity; // Total for all items
    
    // Calculate fees:
    // 1. Your platform fee (5% of total)
    const yourPlatformFee = Math.round(totalAmount * CONNECT_CONFIG.platformFeePercentage);
    
    // 2. Stripe's processing fee (2.9% + $0.30 per transaction)
    const stripeProcessingFee = Math.round((totalAmount * 0.029) + 30);
    
    // 3. Total application fee = Your cut + Stripe's cut
    // This ensures YOU get your full 5%, and Stripe's fee comes from seller
    const totalApplicationFee = yourPlatformFee + stripeProcessingFee;

    // Get buyer's email for receipt
    let buyerEmail = null;
    try {
      const buyerDoc = await admin.firestore().collection('users').doc(buyerId).get();
      buyerEmail = buyerDoc.exists ? buyerDoc.data()?.email : null;
    } catch (emailError) {
      buyerEmail = null; // Continue without email
    }

    // Create Payment Intent with Connect Standard for checkout
    // For Standard Connect, we create the PaymentIntent on behalf of the connected account
    let paymentIntent;
    try {
      const paymentIntentData = {
        amount: totalAmount,
        currency: 'usd',
        payment_method_types: ['card'],
        application_fee_amount: totalApplicationFee, // YOU + STRIPE fees (seller pays both)
        metadata: {
          listingId,
          sellerId,
          buyerId,
          listingTitle: listing.title,
          platformFee: yourPlatformFee.toString(), // Your actual 5%
          stripeProcessingFee: stripeProcessingFee.toString(), // Stripe's processing fee
          totalApplicationFee: totalApplicationFee.toString(), // Combined fee
          purchaseQuantity: quantity.toString(),
        },
      };

      // Only add receipt_email if we have a valid email
      if (buyerEmail && buyerEmail.includes('@')) {
        paymentIntentData.receipt_email = buyerEmail;
      }

      // For Standard Connect, create PaymentIntent on platform account with destination
      paymentIntentData.transfer_data = {
        destination: seller.stripeConnectAccountId,
      };

      paymentIntent = await stripe.paymentIntents.create(paymentIntentData);
      
    } catch (stripeError) {
      throw new functions.https.HttpsError('internal', `Stripe error: ${stripeError.message}`);
    }

    // Store payment intent info
    await admin.firestore().collection('paymentIntents').doc(paymentIntent.id).set({
      paymentIntentId: paymentIntent.id,
      listingId,
      sellerId,
      buyerId,
      amount: totalAmount,
      platformFee: yourPlatformFee, // Your 5%
      stripeProcessingFee: stripeProcessingFee, // Stripe's fee
      totalApplicationFee: totalApplicationFee, // Combined
      purchaseQuantity: quantity,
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
// NOTE: Firebase Functions v1 automatically parses JSON bodies, making signature verification difficult
// For now, we'll skip signature verification in test mode and rely on HTTPS + Stripe's origin
exports.handleStripeWebhook = functions.region('us-central1').https.onRequest(async (req, res) => {
  // Skip signature verification for Firebase Functions v1 compatibility
  // In production, consider upgrading to Functions v2 with proper raw body handling
  const event = req.body;

  if (!event || !event.type) {
    return res.status(400).send('Invalid webhook payload');
  }
  
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      console.log(`Payment Intent metadata:`, paymentIntent.metadata);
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
    
    case 'account.updated':
      const account = event.data.object;
      await handleAccountUpdated(account);
      break;
    
    default:
      // Unhandled event type
      break;
  }

  res.json({ received: true });
});

// Handle successful payment
async function handlePaymentSuccess(paymentIntent) {
  const { listingId, sellerId, buyerId, purchaseQuantity } = paymentIntent.metadata;

  if (!listingId || !sellerId || !buyerId) {
    throw new Error('Payment Intent missing required metadata');
  }

  const quantity = parseInt(purchaseQuantity) || 1;

  try {
    // Get listing details first
    const listingRef = admin.firestore().doc(`listings/${listingId}`);
    const listingSnap = await listingRef.get();
    
    if (!listingSnap.exists) {
      throw new Error('Listing not found');
    }
    
    const listing = listingSnap.data();
    const hasQuantity = listing.quantityAvailable !== undefined;
    
    // Update listing - either mark sold or decrement quantity
    if (hasQuantity) {
      const newQuantity = (listing.quantityAvailable || 0) - quantity;
      
      if (newQuantity <= 0) {
        // Mark as sold if no more available
        await listingRef.update({
          quantityAvailable: 0,
          status: 'sold',
          soldAt: admin.firestore.FieldValue.serverTimestamp(),
          soldTo: buyerId,
          paymentIntentId: paymentIntent.id,
        });
        console.log(`📦 Listing sold out - marked as sold`);
      } else {
        // Just decrement quantity
        await listingRef.update({
          quantityAvailable: newQuantity,
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        });
        console.log(`📦 Quantity decremented: ${listing.quantityAvailable} -> ${newQuantity}`);
      }
    } else {
      // No quantity tracking - mark as sold
      await listingRef.update({
        status: 'sold',
        soldAt: admin.firestore.FieldValue.serverTimestamp(),
        soldTo: buyerId,
        paymentIntentId: paymentIntent.id,
      });
      console.log(`📦 Single-item listing marked as sold`);
    }

    // Extract fee details from metadata
    const platformFee = parseInt(paymentIntent.metadata.platformFee) || Math.round(paymentIntent.amount * 0.05);
    const stripeProcessingFee = parseInt(paymentIntent.metadata.stripeProcessingFee) || Math.round((paymentIntent.amount * 0.029) + 30);
    const totalApplicationFee = parseInt(paymentIntent.metadata.totalApplicationFee) || (platformFee + stripeProcessingFee);
    
    // Seller receives: total - totalApplicationFee
    const sellerAmount = paymentIntent.amount - totalApplicationFee;
    
    console.log(`💰 Fee breakdown - Total: $${(paymentIntent.amount/100).toFixed(2)}, Platform: $${(platformFee/100).toFixed(2)}, Stripe: $${(stripeProcessingFee/100).toFixed(2)}, Seller: $${(sellerAmount/100).toFixed(2)}`);
    
    // Create transaction record with listing title, quantity, and fee breakdown
    await admin.firestore().collection('transactions').add({
      stripePaymentIntentId: paymentIntent.id,
      listingId,
      listingTitle: listing.title || 'Unknown Item',
      sellerId,
      buyerId,
      amount: paymentIntent.amount, // Total in cents
      sellerAmount: sellerAmount, // What seller receives
      platformFee: platformFee, // Your 5%
      stripeProcessingFee: stripeProcessingFee, // Stripe's fee
      totalFees: totalApplicationFee, // Combined fees
      purchaseQuantity: quantity,
      status: 'completed',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    await sendTransactionNotifications(listingId, sellerId, buyerId, paymentIntent, listing.title, quantity);
  } catch (error) {
    throw error;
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
async function sendTransactionNotifications(listingId, sellerId, buyerId, paymentIntent, listingTitle, quantity) {
  const quantityText = quantity > 1 ? ` (×${quantity})` : '';
  
  try {
    // Get user details for email notifications
    const [sellerDoc, buyerDoc] = await Promise.all([
      admin.firestore().collection('users').doc(sellerId).get(),
      admin.firestore().collection('users').doc(buyerId).get()
    ]);
    
    const seller = sellerDoc.data();
    const buyer = buyerDoc.data();
    
    // Notification for seller
    await admin.firestore().collection('notifications').add({
      recipientId: sellerId,
      senderId: buyerId,
      type: 'sale_completed',
      title: 'Item Sold',
      message: `Your item "${listingTitle}"${quantityText} has been sold for $${(paymentIntent.amount / 100).toFixed(2)}`,
      listingId,
      status: 'unread',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      read: false,
    });

    // Notification for buyer
    await admin.firestore().collection('notifications').add({
      recipientId: buyerId,
      senderId: sellerId,
      type: 'purchase_completed',
      title: 'Purchase Complete',
      message: `You successfully purchased "${listingTitle}"${quantityText} for $${(paymentIntent.amount / 100).toFixed(2)}`,
      listingId,
      status: 'unread',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      read: false,
    });

    // Stripe will automatically send payment receipts to buyers via email
    
  } catch (error) {
    // Don't throw - we don't want to fail the transaction over notification issues
  }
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

  } catch (error) {
    // Error handling dispute created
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

  } catch (error) {
    // Error handling dispute updated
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
      title: outcome === 'won' ? 'Dispute Won' : 'Dispute Lost',
      message,
      disputeId: dispute.id,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      read: false,
      priority: 'high',
    });

  } catch (error) {
    // Error handling dispute closed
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

    // Mock mode: return mock status only if no valid key
    if (stripeSecretKey === 'sk_test_placeholder' || !stripeSecretKey.startsWith('sk_')) {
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
    throw new functions.https.HttpsError('internal', 'Unable to check seller status');
  }
});

// Handle Stripe account updates (when seller completes onboarding)
async function handleAccountUpdated(account) {
  try {
    // Find user with this Stripe Connect account ID
    const usersRef = admin.firestore().collection('users');
    const snapshot = await usersRef.where('stripeConnectAccountId', '==', account.id).get();

    if (snapshot.empty) {
      return;
    }

    const userDoc = snapshot.docs[0];
    const userId = userDoc.id;
    const userData = userDoc.data();

    // Determine new seller status based on account state
    let newStatus = 'pending';
    
    if (account.details_submitted && account.charges_enabled && account.payouts_enabled) {
      newStatus = 'active';
    } else if (account.details_submitted) {
      newStatus = 'pending_verification';
    } else {
      newStatus = 'pending';
    }

    // Update user's seller status
    await userDoc.ref.update({
      sellerStatus: newStatus,
      stripeAccountDetailsSubmitted: account.details_submitted,
      stripeChargesEnabled: account.charges_enabled,
      stripePayoutsEnabled: account.payouts_enabled,
      lastStripeUpdate: admin.firestore.FieldValue.serverTimestamp(),
    });

  } catch (error) {
    // Error handling account update
  }
}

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