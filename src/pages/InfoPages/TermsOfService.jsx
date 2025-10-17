import React from 'react';
import { infoPageStyles as styles } from './sharedStyles';

const TermsOfService = () => {
  return (
    <div style={styles.pageContainer}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Terms of Service</h1>
        <p style={styles.headerSubtitle}>Last updated: October 16, 2025</p>
      </div>

      <div style={styles.contentContainer}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>1. Acceptance of Terms</h2>
          <p style={styles.text}>
            By accessing and using RedBird Market, you accept and agree to be bound by these Terms of Service. 
            If you do not agree to these terms, please do not use our platform.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>2. Eligibility</h2>
          <p style={styles.text}>
            RedBird Market is exclusively available to current Illinois State University students, faculty, 
            and staff with a valid ISU email address. Users must be at least 18 years old or have parental consent.
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>Must have an active ISU email address</li>
            <li style={styles.listItem}>Must verify email address before using platform features</li>
            <li style={styles.listItem}>Must maintain current ISU affiliation</li>
            <li style={styles.listItem}>Must comply with all ISU policies and regulations</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>3. User Accounts</h2>
          <p style={styles.text}>
            You are responsible for maintaining the confidentiality of your account credentials and for all 
            activities that occur under your account.
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>Provide accurate and complete information</li>
            <li style={styles.listItem}>Keep your password secure</li>
            <li style={styles.listItem}>Notify us immediately of unauthorized access</li>
            <li style={styles.listItem}>One account per person</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>4. Prohibited Activities</h2>
          <p style={styles.text}>Users may not:</p>
          <ul style={styles.list}>
            <li style={styles.listItem}>List illegal, stolen, or prohibited items</li>
            <li style={styles.listItem}>Engage in fraudulent or deceptive practices</li>
            <li style={styles.listItem}>Harass, threaten, or abuse other users</li>
            <li style={styles.listItem}>Violate any laws or regulations</li>
            <li style={styles.listItem}>Circumvent platform fees or payments</li>
            <li style={styles.listItem}>Create fake accounts or impersonate others</li>
            <li style={styles.listItem}>Scrape or collect user data</li>
            <li style={styles.listItem}>Post spam or irrelevant content</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>5. Listings and Content</h2>
          <p style={styles.text}>
            Users are solely responsible for the content they post on RedBird Market.
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>Listings must accurately describe items</li>
            <li style={styles.listItem}>Photos must be of the actual item being sold</li>
            <li style={styles.listItem}>Prices must be clearly stated</li>
            <li style={styles.listItem}>Content must not violate copyrights or trademarks</li>
            <li style={styles.listItem}>We reserve the right to remove any content</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>6. Transactions and Payments</h2>
          <p style={styles.text}>
            RedBird Market facilitates transactions but is not a party to the actual sale.
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>Buyers and sellers enter into direct agreements</li>
            <li style={styles.listItem}>Platform fees apply to transactions processed through our system</li>
            <li style={styles.listItem}>Refund policies are between buyer and seller</li>
            <li style={styles.listItem}>We use Stripe for secure payment processing</li>
            <li style={styles.listItem}>Users must comply with all tax obligations</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>7. Disclaimers</h2>
          <div style={styles.highlight}>
            <p style={styles.text}>
              RedBird Market is provided "as is" without warranties of any kind. We do not guarantee 
              the quality, safety, or legality of items listed, the truth or accuracy of listings, 
              or the ability of users to complete transactions.
            </p>
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>8. Limitation of Liability</h2>
          <p style={styles.text}>
            RedBird Market and Illinois State University shall not be liable for any indirect, 
            incidental, special, consequential, or punitive damages resulting from your use of the platform.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>9. Termination</h2>
          <p style={styles.text}>
            We reserve the right to suspend or terminate accounts that violate these terms or engage 
            in prohibited activities. Users may also close their accounts at any time.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>10. Changes to Terms</h2>
          <p style={styles.text}>
            We may modify these terms at any time. Continued use of the platform after changes 
            constitutes acceptance of the updated terms.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>11. Contact Information</h2>
          <p style={styles.text}>
            For questions about these Terms of Service, please contact us through our 
            <a href="/contact-us" style={styles.link}> Contact Us</a> page.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
