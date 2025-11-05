// Contact form and issue reporting endpoints
const functions = require('firebase-functions/v1');
const admin = require('firebase-admin');
const nodemailer = require('nodemailer');

// Email configuration
const SUPPORT_EMAIL = 'redbirdmarket.isu@gmail.com';

// Create email transporter (you'll need to configure this with your email service)
// Option 1: Using Gmail (requires app-specific password)
// Option 2: Using SendGrid, Mailgun, etc.
const createTransporter = () => {
  // For now, we'll use Gmail with app-specific password
  // You'll need to set these in Firebase config:
  // firebase functions:config:set gmail.email="redbirdmarket.isu@gmail.com" gmail.password="your-app-password"
  
  const gmailEmail = functions.config().gmail?.email || process.env.GMAIL_EMAIL;
  const gmailPassword = functions.config().gmail?.password || process.env.GMAIL_PASSWORD;
  
  if (!gmailEmail || !gmailPassword) {
    return null;
  }
  
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: gmailEmail,
      pass: gmailPassword,
    },
  });
};

// Submit contact form
exports.submitContactForm = functions.region('us-central1').https.onCall(async (data, context) => {
  // Authentication optional for contact form
  const { name, email, subject, message } = data;
  
  // Validation
  if (!name || !email || !subject || !message) {
    throw new functions.https.HttpsError('invalid-argument', 'All fields are required');
  }
  
  if (!email.includes('@')) {
    throw new functions.https.HttpsError('invalid-argument', 'Invalid email address');
  }
  
  if (message.length < 10) {
    throw new functions.https.HttpsError('invalid-argument', 'Message must be at least 10 characters');
  }
  
  try {
    // Store in Firestore
    const contactRef = await admin.firestore().collection('contactMessages').add({
      name,
      email,
      subject,
      message,
      userId: context.auth?.uid || null,
      status: 'unread',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    
    // Send email notification
    const transporter = createTransporter();
    if (transporter) {
      const mailOptions = {
        from: SUPPORT_EMAIL,
        to: SUPPORT_EMAIL,
        replyTo: email,
        subject: `[Contact Form] ${subject}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>From:</strong> ${name} (${email})</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
          <hr>
          <p><small>Message ID: ${contactRef.id}</small></p>
          ${context.auth?.uid ? `<p><small>User ID: ${context.auth.uid}</small></p>` : ''}
        `,
      };
      
      await transporter.sendMail(mailOptions);
    }
    
    return {
      success: true,
      messageId: contactRef.id,
      message: 'Your message has been sent successfully. We will respond within 24-48 hours.',
    };
  } catch (error) {
    throw new functions.https.HttpsError('internal', 'Failed to send message. Please try again or email us directly at redbirdmarket.isu@gmail.com');
  }
});

// Submit issue report
exports.submitIssueReport = functions.region('us-central1').https.onCall(async (data, context) => {
  // Require authentication for issue reports
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Must be signed in to report issues');
  }
  
  const { category, urgency, description } = data;
  const userId = context.auth.uid;
  
  // Validation
  if (!category || !urgency || !description) {
    throw new functions.https.HttpsError('invalid-argument', 'All fields are required');
  }
  
  if (description.length < 20) {
    throw new functions.https.HttpsError('invalid-argument', 'Please provide more details (at least 20 characters)');
  }
  
  const validCategories = ['fraud', 'inappropriate', 'prohibited', 'harassment', 'technical', 'safety', 'other'];
  const validUrgency = ['low', 'medium', 'high', 'critical'];
  
  if (!validCategories.includes(category)) {
    throw new functions.https.HttpsError('invalid-argument', 'Invalid category');
  }
  
  if (!validUrgency.includes(urgency)) {
    throw new functions.https.HttpsError('invalid-argument', 'Invalid urgency level');
  }
  
  try {
    // Get user info
    const userDoc = await admin.firestore().doc(`users/${userId}`).get();
    const userData = userDoc.exists ? userDoc.data() : {};
    
    // Store in Firestore
    const reportRef = await admin.firestore().collection('issueReports').add({
      category,
      urgency,
      description,
      userId,
      userEmail: userData.email || context.auth.token.email,
      userName: userData.displayName || 'Unknown',
      status: 'open',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    
    // Send email notification
    const transporter = createTransporter();
    if (transporter) {
      const urgencyEmoji = {
        low: '🟢',
        medium: '🟡',
        high: '🟠',
        critical: '🔴'
      };
      
      const categoryLabels = {
        fraud: 'Fraudulent Activity',
        inappropriate: 'Inappropriate Content',
        prohibited: 'Prohibited Item',
        harassment: 'Harassment',
        technical: 'Technical Issue',
        safety: 'Safety Concern',
        other: 'Other'
      };
      
      const mailOptions = {
        from: SUPPORT_EMAIL,
        to: SUPPORT_EMAIL,
        subject: `[REPORT] ${urgencyEmoji[urgency]} ${urgency.toUpperCase()} - ${categoryLabels[category]}`,
        html: `
          <h2>🚨 New Issue Report</h2>
          <p><strong>Urgency:</strong> ${urgencyEmoji[urgency]} ${urgency.toUpperCase()}</p>
          <p><strong>Category:</strong> ${categoryLabels[category]}</p>
          <p><strong>Reported by:</strong> ${userData.displayName || 'Unknown'} (${userData.email || context.auth.token.email})</p>
          <p><strong>User ID:</strong> ${userId}</p>
          <hr>
          <p><strong>Description:</strong></p>
          <p>${description.replace(/\n/g, '<br>')}</p>
          <hr>
          <p><small>Report ID: ${reportRef.id}</small></p>
          <p><small>Timestamp: ${new Date().toISOString()}</small></p>
        `,
      };
      
      await transporter.sendMail(mailOptions);
    }
    
    return {
      success: true,
      reportId: reportRef.id,
      message: 'Your report has been submitted successfully. We will review it as soon as possible.',
    };
  } catch (error) {
    throw new functions.https.HttpsError('internal', 'Failed to submit report. Please try again or email us directly at redbirdmarket.isu@gmail.com');
  }
});

// Get user's contact messages (for viewing submission history)
exports.getUserContactMessages = functions.region('us-central1').https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Must be signed in');
  }
  
  try {
    const messagesSnapshot = await admin.firestore()
      .collection('contactMessages')
      .where('userId', '==', context.auth.uid)
      .orderBy('createdAt', 'desc')
      .limit(20)
      .get();
    
    const messages = [];
    messagesSnapshot.forEach(doc => {
      messages.push({
        id: doc.id,
        ...doc.data(),
      });
    });
    
    return { messages };
  } catch (error) {
    throw new functions.https.HttpsError('internal', 'Failed to retrieve messages');
  }
});

// Get user's issue reports (for viewing submission history)
exports.getUserIssueReports = functions.region('us-central1').https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Must be signed in');
  }
  
  try {
    const reportsSnapshot = await admin.firestore()
      .collection('issueReports')
      .where('userId', '==', context.auth.uid)
      .orderBy('createdAt', 'desc')
      .limit(20)
      .get();
    
    const reports = [];
    reportsSnapshot.forEach(doc => {
      reports.push({
        id: doc.id,
        ...doc.data(),
      });
    });
    
    return { reports };
  } catch (error) {
    throw new functions.https.HttpsError('internal', 'Failed to retrieve reports');
  }
});
