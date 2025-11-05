# Contact Form Setup Guide

## Overview
Contact forms and issue reports now send emails directly through Firebase Functions using Nodemailer, eliminating the need for mailto links that open the user's email client.

## What Changed
- ✅ **ContactUs.jsx**: Now calls `submitContactForm` Firebase Function
- ✅ **ReportIssue.jsx**: Now calls `submitIssueReport` Firebase Function  
- ✅ **functions/contact-endpoints.js**: Created with 4 new functions
- ✅ **functions/index.js**: Exported all contact functions
- ✅ **functions/package.json**: Added nodemailer dependency

## Setup Steps

### 1. Install Nodemailer
```bash
cd functions
npm install nodemailer
```

### 2. Configure Gmail App Password

#### Option A: Using Firebase Config (Recommended for Production)
1. Go to your Google Account: https://myaccount.google.com
2. Navigate to Security → 2-Step Verification (enable if not already)
3. Navigate to Security → App passwords
4. Generate a new app password for "Mail"
5. Copy the 16-character password
6. Set Firebase config:
   ```bash
   firebase functions:config:set gmail.email="redbirdmarket.isu@gmail.com" gmail.password="xxxx xxxx xxxx xxxx"
   ```
7. Deploy the configuration:
   ```bash
   firebase deploy --only functions
   ```

#### Option B: Using Environment Variables (For Local Development)
1. Create `functions/.env` file:
   ```
   GMAIL_EMAIL=redbirdmarket.isu@gmail.com
   GMAIL_PASSWORD=xxxx xxxx xxxx xxxx
   ```
2. Add to `.gitignore`:
   ```
   functions/.env
   ```

### 3. Test the Functions Locally
```bash
# Start Firebase emulators
firebase emulators:start

# Test contact form submission from your React app
# Forms should now submit without opening email client
```

### 4. Deploy to Production
```bash
# Deploy only functions
firebase deploy --only functions

# Or deploy everything
firebase deploy
```

## How It Works

### Contact Form Flow
1. User fills out Contact Us form
2. Frontend calls `submitContactForm` Firebase Function
3. Function validates input (email format, message length, etc.)
4. Function stores submission in Firestore: `contactMessages/{messageId}`
5. Function sends email to redbirdmarket.isu@gmail.com via Gmail SMTP
6. Function returns success/error to frontend
7. User sees success message (no email client opens)

### Issue Report Flow
1. User fills out Report Issue form (must be logged in)
2. Frontend calls `submitIssueReport` Firebase Function
3. Function validates authentication and input
4. Function stores report in Firestore: `issueReports/{reportId}`
5. Function sends email with urgency indicator and category
6. Function returns success/error to frontend
7. User sees success message

## Email Features

### Contact Form Emails
- **To**: redbirdmarket.isu@gmail.com
- **Subject**: Contact Form: {subject}
- **Reply-To**: User's email (easy replies)
- **Content**: Name, email, subject, message, timestamp

### Issue Report Emails
- **To**: redbirdmarket.isu@gmail.com
- **Subject**: [REPORT] {CATEGORY} - {URGENCY}
- **Reply-To**: User's email
- **Content**: Category, urgency with emoji indicator, description, user ID, timestamp
- **Urgency Indicators**:
  - 🔴 CRITICAL
  - 🟠 HIGH
  - 🟡 MEDIUM
  - 🟢 LOW

## Firestore Collections

### contactMessages
```javascript
{
  messageId: "auto-generated",
  name: "John Doe",
  email: "john@example.com",
  subject: "Question about selling",
  message: "How do I list an item?",
  timestamp: Firestore.Timestamp,
  status: "pending", // pending, responded, archived
}
```

### issueReports
```javascript
{
  reportId: "auto-generated",
  userId: "user-uid",
  userEmail: "user@example.com",
  category: "fraud", // fraud, inappropriate, prohibited, harassment, technical, safety, other
  description: "Detailed description...",
  urgency: "high", // low, medium, high, critical
  timestamp: Firestore.Timestamp,
  status: "pending", // pending, reviewing, resolved, archived
}
```

## Troubleshooting

### Emails Not Sending
1. Check Gmail app password is correctly set:
   ```bash
   firebase functions:config:get
   ```
2. Check Nodemailer is installed:
   ```bash
   cd functions && npm list nodemailer
   ```
3. Check Firebase Functions logs:
   ```bash
   firebase functions:log
   ```

### "Authentication Required" Error
- Issue reports require user to be logged in
- Contact forms do not require authentication
- Check `auth.currentUser` in frontend

### "Invalid Email" Error
- Email validation uses regex pattern
- Must be valid email format
- Check frontend input validation

### SMTP Connection Error
- Verify Gmail credentials are correct
- Check if 2-Step Verification is enabled
- Verify app password (not regular password)
- Check network/firewall settings

## Security Notes

- Contact forms are public (no authentication required)
- Issue reports require authentication (prevent abuse)
- All submissions are rate-limited by Firebase
- Email addresses are validated before processing
- Messages have length limits (10-5000 characters)
- Gmail app passwords are more secure than regular passwords
- Never commit `.env` files or expose credentials

## Admin Access

To view submitted messages/reports, create admin functions:

```javascript
// Get all contact messages
exports.getAllContactMessages = functions.https.onCall(async (data, context) => {
  // Check admin permissions
  const snapshot = await admin.firestore()
    .collection('contactMessages')
    .orderBy('timestamp', 'desc')
    .get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
});

// Get all issue reports
exports.getAllIssueReports = functions.https.onCall(async (data, context) => {
  // Check admin permissions
  const snapshot = await admin.firestore()
    .collection('issueReports')
    .orderBy('timestamp', 'desc')
    .get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
});
```

## Next Steps

1. Install nodemailer: `cd functions && npm install`
2. Configure Gmail app password
3. Test locally with emulators
4. Deploy to production
5. Test both forms end-to-end
6. Monitor Firebase Functions logs for issues
