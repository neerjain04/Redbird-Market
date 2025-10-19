// src/services/stripe.js
import { loadStripe } from '@stripe/stripe-js';
import { PLATFORM } from '../constants';

// Initialize Stripe with your publishable key
// In production, this should be your live publishable key
// For development, use your test publishable key
const stripePromise = loadStripe(
  process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || 'pk_test_...',
  {
    // Suppress HTTPS warning in development
    ...(process.env.NODE_ENV === 'development' && {
      stripeAccount: undefined,
      locale: 'auto'
    })
  }
);

export default stripePromise;

// Stripe Connect Express configuration for Redbird Markets
export const STRIPE_CONFIG = {
  currency: 'usd',
  country: 'US',
  // Platform fee structure (you as marketplace owner)
  platformFeePercentage: PLATFORM.FEE_PERCENTAGE, // Centralized fee percentage from constants
  // Stripe's processing fees are handled automatically
  
  // Connect Express URLs
  returnUrl: `${process.env.REACT_APP_APP_URL || 'http://localhost:3000'}/seller-success`,
  refreshUrl: `${process.env.REACT_APP_APP_URL || 'http://localhost:3000'}/seller-retry`,
  
  // Business profile for Connect accounts
  businessProfile: {
    name: 'Redbird Markets Seller',
    url: process.env.REACT_APP_APP_URL || 'http://localhost:3000',
    support_url: `${process.env.REACT_APP_APP_URL || 'http://localhost:3000'}/support`,
  }
};

// Calculate fees for seller-commission marketplace (UPDATED: Seller pays commission)
export const calculateMarketplaceFees = (amount) => {
  const itemPrice = parseFloat(amount);
  const platformFee = itemPrice * STRIPE_CONFIG.platformFeePercentage;
  const sellerReceives = itemPrice - platformFee;
  
  // NEW STRUCTURE: Buyer pays exact listing price, seller pays commission
  // Stripe automatically deducts your platform fee via application_fee_amount
  // Seller receives: itemPrice - platformFee - Stripe's processing fee (~2.9%)
  
  return {
    itemPrice: Math.round(itemPrice * 100) / 100,
    platformFee: Math.round(platformFee * 100) / 100,
    buyerPays: Math.round(itemPrice * 100) / 100, // Buyer pays EXACT listing price (no extra fees!)
    sellerReceives: Math.round(sellerReceives * 100) / 100, // Seller gets listing price minus commission
    platformRevenue: Math.round(platformFee * 100) / 100, // Your 5% commission from seller
    commissionRate: STRIPE_CONFIG.platformFeePercentage * 100, // 5% displayed to seller
  };
};

// Updated fee calculation for seller-commission model
export const calculateFees = (amount) => {
  const fees = calculateMarketplaceFees(amount);
  return {
    subtotal: fees.itemPrice,
    serviceFee: 0, // NO buyer fees anymore!
    stripeFee: 0, // Hidden in Connect Express
    total: fees.buyerPays, // Buyer pays exact listing price
    // New seller-focused fields
    sellerCommission: fees.platformFee,
    sellerPayout: fees.sellerReceives,
    commissionRate: fees.commissionRate,
  };
};

// Convert dollars to cents for Stripe
export const dollarsTocents = (dollars) => Math.round(parseFloat(dollars) * 100);

// Convert cents to dollars for display
export const centsToDollars = (cents) => (cents / 100).toFixed(2);

// Payment status constants
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SUCCEEDED: 'succeeded',
  FAILED: 'failed',
  CANCELED: 'canceled',
  REFUNDED: 'refunded',
};

// Create payment intent on your backend
export const createPaymentIntent = async (amount, listingId, sellerId, buyerId) => {
  try {
    const response = await fetch('/api/create-payment-intent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: dollarsTocents(amount),
        currency: STRIPE_CONFIG.currency,
        listingId,
        sellerId,
        buyerId,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to create payment intent');
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating payment intent:', error);
    throw error;
  }
};

// Process refund
export const processRefund = async (paymentIntentId, amount = null) => {
  try {
    const response = await fetch('/api/process-refund', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        paymentIntentId,
        amount: amount ? dollarsTocents(amount) : null,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to process refund');
    }

    return await response.json();
  } catch (error) {
    console.error('Error processing refund:', error);
    throw error;
  }
};