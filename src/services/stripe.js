// src/services/stripe.js
import { loadStripe } from '@stripe/stripe-js';

// Initialize Stripe with your publishable key
// In production, this should be your live publishable key
// For development, use your test publishable key
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || 'pk_test_...');

export default stripePromise;

// Stripe Connect Express configuration for RedBird Market
export const STRIPE_CONFIG = {
  currency: 'usd',
  country: 'US',
  // Platform fee structure (you as marketplace owner)
  platformFeePercentage: 0.05, // 5% platform fee (goes to you, Neer)
  // Stripe's processing fees are handled automatically
  
  // Connect Express URLs
  returnUrl: `${process.env.REACT_APP_APP_URL || 'http://localhost:3000'}/seller-success`,
  refreshUrl: `${process.env.REACT_APP_APP_URL || 'http://localhost:3000'}/seller-retry`,
  
  // Business profile for Connect accounts
  businessProfile: {
    name: 'RedBird Market Seller',
    url: process.env.REACT_APP_APP_URL || 'http://localhost:3000',
    support_url: `${process.env.REACT_APP_APP_URL || 'http://localhost:3000'}/support`,
  }
};

// Calculate fees for Connect Express marketplace
export const calculateMarketplaceFees = (amount) => {
  const itemPrice = parseFloat(amount);
  const platformFee = itemPrice * STRIPE_CONFIG.platformFeePercentage;
  
  // In Connect Express, buyer pays the full amount
  // Stripe automatically deducts processing fees and your platform fee
  // Seller receives: itemPrice - platformFee - Stripe's processing fee
  
  return {
    itemPrice: Math.round(itemPrice * 100) / 100,
    platformFee: Math.round(platformFee * 100) / 100,
    buyerPays: Math.round(itemPrice * 100) / 100, // Buyer pays full item price
    sellerReceives: Math.round((itemPrice - platformFee) * 100) / 100, // Approximate (Stripe fees deducted separately)
    platformRevenue: Math.round(platformFee * 100) / 100, // Your cut as marketplace owner
  };
};

// Legacy fee calculation (for backward compatibility)
export const calculateFees = (amount) => {
  const fees = calculateMarketplaceFees(amount);
  return {
    subtotal: fees.itemPrice,
    serviceFee: fees.platformFee,
    stripeFee: 0, // Hidden in Connect Express
    total: fees.buyerPays,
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