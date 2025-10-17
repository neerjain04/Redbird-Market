import React from 'react';
import { infoPageStyles as styles } from './sharedStyles';

const CommunityGuidelines = () => {
  return (
    <div style={styles.pageContainer}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Community Guidelines</h1>
        <p style={styles.headerSubtitle}>
          Building a safe and respectful marketplace
        </p>
      </div>

      <div style={styles.contentContainer}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Our Commitment</h2>
          <p style={styles.text}>
            RedBird Market is built on trust, respect, and community. These guidelines help ensure 
            a positive experience for all ISU community members.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Core Values</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}><strong>Respect:</strong> Treat all users with courtesy and dignity</li>
            <li style={styles.listItem}><strong>Honesty:</strong> Be truthful in all listings and communications</li>
            <li style={styles.listItem}><strong>Safety:</strong> Prioritize the safety and security of all users</li>
            <li style={styles.listItem}><strong>Integrity:</strong> Act ethically and follow platform rules</li>
            <li style={styles.listItem}><strong>Community:</strong> Support and help fellow ISU members</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Acceptable Use</h2>
          <h3 style={styles.subsectionTitle}>✅ Do</h3>
          <ul style={styles.list}>
            <li style={styles.listItem}>Be honest about item condition and features</li>
            <li style={styles.listItem}>Respond to messages promptly and professionally</li>
            <li style={styles.listItem}>Honor your commitments and agreements</li>
            <li style={styles.listItem}>Meet in safe, public locations</li>
            <li style={styles.listItem}>Report suspicious or inappropriate behavior</li>
            <li style={styles.listItem}>Leave honest reviews and feedback</li>
            <li style={styles.listItem}>Price items fairly</li>
            <li style={styles.listItem}>Update listings promptly when sold</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Prohibited Conduct</h2>
          <h3 style={styles.subsectionTitle}>❌ Don't</h3>
          <ul style={styles.list}>
            <li style={styles.listItem}>Post false, misleading, or deceptive listings</li>
            <li style={styles.listItem}>Harass, threaten, or intimidate other users</li>
            <li style={styles.listItem}>Discriminate based on race, religion, gender, or other protected characteristics</li>
            <li style={styles.listItem}>Use profane, offensive, or inappropriate language</li>
            <li style={styles.listItem}>Engage in spam or irrelevant communications</li>
            <li style={styles.listItem}>Create fake accounts or impersonate others</li>
            <li style={styles.listItem}>Manipulate ratings or reviews</li>
            <li style={styles.listItem}>Attempt to circumvent platform fees</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Prohibited Items</h2>
          <p style={styles.text}>The following items may NOT be listed on RedBird Market:</p>
          <ul style={styles.list}>
            <li style={styles.listItem}>Illegal substances or drug paraphernalia</li>
            <li style={styles.listItem}>Weapons, ammunition, or explosives</li>
            <li style={styles.listItem}>Stolen or counterfeit goods</li>
            <li style={styles.listItem}>Alcohol or tobacco products</li>
            <li style={styles.listItem}>Prescription medications or medical devices</li>
            <li style={styles.listItem}>Adult content or services</li>
            <li style={styles.listItem}>Live animals</li>
            <li style={styles.listItem}>Hazardous materials</li>
            <li style={styles.listItem}>Academic dishonesty items (e.g., completed assignments)</li>
            <li style={styles.listItem}>Items that violate copyright or trademark laws</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Communication Standards</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}>Use respectful and professional language</li>
            <li style={styles.listItem}>Keep all communications on the platform</li>
            <li style={styles.listItem}>Respond to inquiries within 24-48 hours</li>
            <li style={styles.listItem}>Be clear and specific in all messages</li>
            <li style={styles.listItem}>Don't share personal contact information publicly</li>
            <li style={styles.listItem}>Report inappropriate messages immediately</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Consequences of Violations</h2>
          <p style={styles.text}>
            Violations of these guidelines may result in:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>Warning and required corrective action</li>
            <li style={styles.listItem}>Temporary suspension of account</li>
            <li style={styles.listItem}>Permanent ban from the platform</li>
            <li style={styles.listItem}>Removal of listings</li>
            <li style={styles.listItem}>Referral to ISU administration</li>
            <li style={styles.listItem}>Legal action for serious violations</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Reporting Violations</h2>
          <p style={styles.text}>
            If you encounter behavior that violates these guidelines:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>Use the "Report" button on listings or profiles</li>
            <li style={styles.listItem}>Provide detailed information about the violation</li>
            <li style={styles.listItem}>Include screenshots if applicable</li>
            <li style={styles.listItem}>Contact us through the <a href="/report-issue" style={styles.link}>Report Issue</a> page</li>
          </ul>
          <div style={styles.highlight}>
            <p style={styles.text}>
              We take all reports seriously and investigate them promptly. Your identity will be kept confidential.
            </p>
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Updates to Guidelines</h2>
          <p style={styles.text}>
            These guidelines may be updated periodically. Continued use of RedBird Market constitutes 
            acceptance of any changes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CommunityGuidelines;
