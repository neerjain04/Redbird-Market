// src/utils/checkSellerStatus.js
import { db } from '../services/firebase';
import { doc, getDoc } from 'firebase/firestore';

/**
 * Check if a seller account is properly set up for receiving payments
 * @param {string} sellerId - The user ID of the seller
 * @returns {Promise<{isSetup: boolean, details: object}>}
 */
export async function checkSellerStatus(sellerId) {
  try {
    const sellerDoc = await getDoc(doc(db, 'users', sellerId));
    
    if (!sellerDoc.exists()) {
      return {
        isSetup: false,
        error: 'Seller account not found',
        details: null
      };
    }
    
    const sellerData = sellerDoc.data();
    
    const hasStripeAccount = !!sellerData.stripeConnectAccountId;
    const isActive = sellerData.sellerStatus === 'active';
    
    return {
      isSetup: hasStripeAccount && isActive,
      details: {
        stripeConnectAccountId: sellerData.stripeConnectAccountId || 'NOT SET',
        sellerStatus: sellerData.sellerStatus || 'NOT SET',
        email: sellerData.email,
        displayName: sellerData.displayName
      }
    };
  } catch (error) {
    console.error('Error checking seller status:', error);
    return {
      isSetup: false,
      error: error.message,
      details: null
    };
  }
}

/**
 * Debug function to log seller status - call this from browser console
 * Example: window.checkSeller('USER_ID_HERE')
 */
// Development-only debug utility
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  window.checkSeller = async (sellerId) => {
    const result = await checkSellerStatus(sellerId);
    console.log('=== SELLER STATUS CHECK ===');
    console.log('Seller ID:', sellerId);
    console.log('Is Setup:', result.isSetup);
    if (result.error) {
      console.log('❌ Error:', result.error);
    }
    if (result.details) {
      console.log('Details:', result.details);
    }
    console.log('========================');
    return result;
  };
}
