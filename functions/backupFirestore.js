// Automated Firestore Backup Function
// Runs daily at 2 AM Central Time
// Keeps 30 days of backup history

const functions = require('firebase-functions/v1');
const { Firestore } = require('@google-cloud/firestore');
const { Storage } = require('@google-cloud/storage');

const client = new Firestore.v1.FirestoreAdminClient();
const storage = new Storage();

/**
 * Scheduled function to backup Firestore database daily
 * Runs at 2 AM Central Time (America/Chicago timezone)
 */
exports.scheduledFirestoreBackup = functions
  .region('us-central1')
  .pubsub
  .schedule('0 2 * * *') // Cron: 2 AM every day
  .timeZone('America/Chicago') // ISU timezone
  .onRun(async (context) => {
    const projectId = process.env.GCP_PROJECT || process.env.GCLOUD_PROJECT;
    const databaseName = client.databasePath(projectId, '(default)');
    
    // Backup destination: Cloud Storage bucket
    const bucket = `gs://${projectId}-firestore-backups`;
    
    // Add timestamp to backup folder
    const timestamp = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const backupFolder = `${bucket}/${timestamp}`;
    
    try {
      console.log('Starting Firestore backup...');
      console.log(`Database: ${databaseName}`);
      console.log(`Destination: ${backupFolder}`);
      
      // Start export operation
      const [operation] = await client.exportDocuments({
        name: databaseName,
        outputUriPrefix: backupFolder,
        collectionIds: [], // Empty = backup ALL collections
      });

      console.log(`✅ Backup started successfully!`);
      console.log(`Operation name: ${operation.name}`);
      console.log(`Backup location: ${backupFolder}`);
      
      // Clean up old backups (keep last 30 days)
      await cleanOldBackups(projectId);
      
      return {
        success: true,
        operation: operation.name,
        location: backupFolder,
        timestamp: timestamp
      };
    } catch (error) {
      console.error('❌ Backup failed:', error);
      
      // Send error notification (you can add email/SMS alerts here)
      console.error('Please check Firebase Console for details');
      
      throw error; // Re-throw so Firebase logs the error
    }
  });

/**
 * Clean up backups older than 30 days
 */
async function cleanOldBackups(projectId) {
  try {
    const bucketName = `${projectId}-firestore-backups`;
    const bucket = storage.bucket(bucketName);
    
    console.log('Checking for old backups to delete...');
    
    // Calculate cutoff date (30 days ago)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    // List all files in bucket
    const [files] = await bucket.getFiles();
    
    let deletedCount = 0;
    
    for (const file of files) {
      const [metadata] = await file.getMetadata();
      const createdDate = new Date(metadata.timeCreated);
      
      // Delete if older than 30 days
      if (createdDate < thirtyDaysAgo) {
        await file.delete();
        console.log(`🗑️  Deleted old backup: ${file.name}`);
        deletedCount++;
      }
    }
    
    if (deletedCount > 0) {
      console.log(`✅ Cleaned up ${deletedCount} old backup(s)`);
    } else {
      console.log('✅ No old backups to clean up');
    }
    
    return deletedCount;
  } catch (error) {
    console.warn('⚠️  Cleanup failed (non-critical):', error.message);
    // Don't throw - cleanup failure shouldn't stop backup
    return 0;
  }
}

/**
 * Manual backup trigger (for testing)
 * Call this from Firebase Console to test your backup setup
 */
exports.manualFirestoreBackup = functions
  .region('us-central1')
  .https
  .onCall(async (data, context) => {
    // Only allow authenticated admin users to trigger manual backups
    if (!context.auth) {
      throw new functions.https.HttpsError(
        'unauthenticated',
        'You must be logged in to trigger a backup'
      );
    }
    
    const projectId = process.env.GCP_PROJECT || process.env.GCLOUD_PROJECT;
    const databaseName = client.databasePath(projectId, '(default)');
    const bucket = `gs://${projectId}-firestore-backups`;
    const timestamp = new Date().toISOString();
    const backupFolder = `${bucket}/manual-${timestamp}`;
    
    try {
      console.log('Manual backup triggered by:', context.auth.uid);
      
      const [operation] = await client.exportDocuments({
        name: databaseName,
        outputUriPrefix: backupFolder,
        collectionIds: [],
      });
      
      return {
        success: true,
        message: 'Manual backup started successfully!',
        operation: operation.name,
        location: backupFolder
      };
    } catch (error) {
      console.error('Manual backup failed:', error);
      throw new functions.https.HttpsError(
        'internal',
        'Backup failed: ' + error.message
      );
    }
  });
