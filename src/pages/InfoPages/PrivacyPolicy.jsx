import React from 'react';
import { infoPageStyles as styles } from './sharedStyles';

const PrivacyPolicy = () => {
  return (
    <div style={styles.pageContainer}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Privacy Policy</h1>
        <p style={styles.headerSubtitle}>Last updated: October 16, 2025</p>
      </div>

      <div style={styles.contentContainer}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>1. Information We Collect</h2>
          <h3 style={styles.subsectionTitle}>Account Information</h3>
          <ul style={styles.list}>
            <li style={styles.listItem}>Name and ISU email address</li>
            <li style={styles.listItem}>Profile photo (optional)</li>
            <li style={styles.listItem}>Account preferences and settings</li>
          </ul>

          <h3 style={styles.subsectionTitle}>Listing and Transaction Data</h3>
          <ul style={styles.list}>
            <li style={styles.listItem}>Items you list for sale</li>
            <li style={styles.listItem}>Purchase history</li>
            <li style={styles.listItem}>Messages with other users</li>
            <li style={styles.listItem}>Transaction details and payment information</li>
          </ul>

          <h3 style={styles.subsectionTitle}>Usage Data</h3>
          <ul style={styles.list}>
            <li style={styles.listItem}>Pages visited and features used</li>
            <li style={styles.listItem}>Search queries</li>
            <li style={styles.listItem}>Device and browser information</li>
            <li style={styles.listItem}>IP address and location data</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>2. How We Use Your Information</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}>Provide and improve our services</li>
            <li style={styles.listItem}>Process transactions and payments</li>
            <li style={styles.listItem}>Send notifications about your account and activities</li>
            <li style={styles.listItem}>Verify ISU affiliation</li>
            <li style={styles.listItem}>Prevent fraud and enhance security</li>
            <li style={styles.listItem}>Respond to support requests</li>
            <li style={styles.listItem}>Analyze usage patterns to improve the platform</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>3. Information Sharing</h2>
          <p style={styles.text}>We do not sell your personal information. We may share information:</p>
          <ul style={styles.list}>
            <li style={styles.listItem}><strong>With Other Users:</strong> Your name, profile photo, and listings are visible to other platform users</li>
            <li style={styles.listItem}><strong>With Service Providers:</strong> Payment processors (Stripe), hosting services, and analytics providers</li>
            <li style={styles.listItem}><strong>With ISU:</strong> As required to maintain platform integrity and comply with university policies</li>
            <li style={styles.listItem}><strong>For Legal Reasons:</strong> To comply with legal obligations or protect rights and safety</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>4. Data Security</h2>
          <p style={styles.text}>
            We implement industry-standard security measures to protect your information, including:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>Encrypted data transmission (HTTPS/SSL)</li>
            <li style={styles.listItem}>Secure password storage with hashing</li>
            <li style={styles.listItem}>Regular security audits and updates</li>
            <li style={styles.listItem}>Limited employee access to personal data</li>
            <li style={styles.listItem}>PCI-compliant payment processing through Stripe</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>5. Your Rights and Choices</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}><strong>Access:</strong> View your personal information in your profile</li>
            <li style={styles.listItem}><strong>Update:</strong> Edit your profile information at any time</li>
            <li style={styles.listItem}><strong>Delete:</strong> Request account deletion (some data may be retained for legal purposes)</li>
            <li style={styles.listItem}><strong>Opt-Out:</strong> Manage email and notification preferences</li>
            <li style={styles.listItem}><strong>Export:</strong> Request a copy of your data</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>6. Cookies and Tracking</h2>
          <p style={styles.text}>
            We use cookies and similar technologies to:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>Keep you logged in</li>
            <li style={styles.listItem}>Remember your preferences</li>
            <li style={styles.listItem}>Analyze site usage and performance</li>
            <li style={styles.listItem}>Improve user experience</li>
          </ul>
          <p style={styles.text}>
            You can control cookies through your browser settings, but this may affect platform functionality.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>7. Data Retention</h2>
          <p style={styles.text}>
            We retain your information for as long as your account is active or as needed to provide services. 
            After account deletion, we may retain certain data for legal, security, and operational purposes.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>8. Children's Privacy</h2>
          <p style={styles.text}>
            RedBird Market is not intended for users under 18 without parental consent. We do not knowingly 
            collect information from children under 13.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>9. Changes to This Policy</h2>
          <p style={styles.text}>
            We may update this Privacy Policy from time to time. We will notify users of significant changes 
            via email or platform notifications.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>10. Contact Us</h2>
          <p style={styles.text}>
            For privacy-related questions or requests, please <a href="/contact-us" style={styles.link}>contact us</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
