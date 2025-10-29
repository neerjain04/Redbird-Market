// archiveCleanup.js
// Utility for managing archived listings cleanup while preserving transaction history

import { db } from '../services/firebase';
import { 
  collection, 
  query, 
  where, 
  getDocs, 
  updateDoc, 
  doc, 
  serverTimestamp,
  writeBatch 
} from 'firebase/firestore';

/**
 * Clean up old archived listings by moving them to "deep archive" status
 * This preserves transaction history while removing old clutter
 * @param {number} daysOld - Archive items older than this many days (default 90)
 * @returns {Promise<{cleaned: number, errors: number}>}
 */
export async function cleanupOldArchivedListings(daysOld = 90) {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - daysOld);

  try {
    // Find archived listings older than cutoff date
    const archivedQuery = query(
      collection(db, 'listings'),
      where('status', '==', 'archived'),
      where('archivedAt', '<', cutoffDate)
    );

    const snapshot = await getDocs(archivedQuery);
    
    if (snapshot.empty) {
      console.log('No old archived listings found for cleanup');
      return { cleaned: 0, errors: 0 };
    }

    // Use batch for efficient updates
    const batch = writeBatch(db);
    let cleaned = 0;
    let errors = 0;

    snapshot.docs.forEach((docSnapshot) => {
      try {
        const listingRef = doc(db, 'listings', docSnapshot.id);
        
        // Move to "deep_archived" status instead of deleting
        // This preserves the document for transaction references
        batch.update(listingRef, {
          status: 'deep_archived',
          deepArchivedAt: serverTimestamp(),
          // Keep all original data for transaction integrity
        });
        
        cleaned++;
      } catch (error) {
        console.error(`Error preparing cleanup for listing ${docSnapshot.id}:`, error);
        errors++;
      }
    });

    // Commit the batch
    await batch.commit();
    
    console.log(`✅ Cleaned up ${cleaned} old archived listings (moved to deep archive)`);
    if (errors > 0) {
      console.warn(`⚠️ ${errors} listings had cleanup errors`);
    }

    return { cleaned, errors };

  } catch (error) {
    console.error('Error during archive cleanup:', error);
    throw error;
  }
}

/**
 * Get archive statistics for admin dashboard
 * @returns {Promise<Object>} Archive statistics
 */
export async function getArchiveStats() {
  try {
    const [archivedSnap, deepArchivedSnap] = await Promise.all([
      getDocs(query(collection(db, 'listings'), where('status', '==', 'archived'))),
      getDocs(query(collection(db, 'listings'), where('status', '==', 'deep_archived')))
    ]);

    return {
      archived: archivedSnap.size,
      deepArchived: deepArchivedSnap.size,
      total: archivedSnap.size + deepArchivedSnap.size
    };
  } catch (error) {
    console.error('Error getting archive stats:', error);
    return { archived: 0, deepArchived: 0, total: 0 };
  }
}

/**
 * Manual cleanup function that can be called from admin interface
 * @param {string} userId - Optional: Clean only specific user's archived items
 * @param {number} daysOld - Archive items older than this many days
 */
export async function manualArchiveCleanup(userId = null, daysOld = 90) {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - daysOld);

  try {
    let archivedQuery = query(
      collection(db, 'listings'),
      where('status', '==', 'archived'),
      where('archivedAt', '<', cutoffDate)
    );

    // Add user filter if specified
    if (userId) {
      archivedQuery = query(
        collection(db, 'listings'),
        where('status', '==', 'archived'),
        where('archivedAt', '<', cutoffDate),
        where('sellerId', '==', userId)
      );
    }

    const result = await cleanupOldArchivedListings(daysOld);
    
    return {
      success: true,
      message: `Cleaned up ${result.cleaned} archived listings`,
      ...result
    };

  } catch (error) {
    return {
      success: false,
      message: error.message,
      cleaned: 0,
      errors: 1
    };
  }
}

// Export for use in Cloud Functions or scheduled tasks
export default cleanupOldArchivedListings;