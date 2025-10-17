import React from 'react';
import { infoPageStyles as styles } from './sharedStyles';

const DisputeResolution = () => {
  return (
    <div style={styles.pageContainer}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Dispute Resolution</h1>
        <p style={styles.headerSubtitle}>
          Resolving issues fairly and efficiently
        </p>
      </div>

      <div style={styles.contentContainer}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Our Approach</h2>
          <p style={styles.text}>
            While most transactions on RedBird Market proceed smoothly, we understand that disputes can occur. 
            Our dispute resolution process helps buyers and sellers resolve conflicts fairly.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Common Types of Disputes</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}>Item not as described</li>
            <li style={styles.listItem}>Item not received or delivered</li>
            <li style={styles.listItem}>Payment issues</li>
            <li style={styles.listItem}>Communication problems</li>
            <li style={styles.listItem}>Meeting or scheduling conflicts</li>
            <li style={styles.listItem}>Pricing disagreements</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Resolution Process</h2>
          
          <div style={{marginBottom: '32px'}}>
            <h3 style={styles.subsectionTitle}>Step 1: Direct Communication</h3>
            <p style={styles.text}>
              First, try to resolve the issue directly with the other party through our messaging system.
            </p>
            <ul style={styles.list}>
              <li style={styles.listItem}>Clearly explain the issue</li>
              <li style={styles.listItem}>Provide evidence (photos, screenshots)</li>
              <li style={styles.listItem}>Propose a reasonable solution</li>
              <li style={styles.listItem}>Remain professional and respectful</li>
            </ul>
          </div>

          <div style={{marginBottom: '32px'}}>
            <h3 style={styles.subsectionTitle}>Step 2: File a Dispute</h3>
            <p style={styles.text}>
              If direct communication doesn't resolve the issue, file a formal dispute through our platform.
            </p>
            <ul style={styles.list}>
              <li style={styles.listItem}>Go to the transaction in your Order History</li>
              <li style={styles.listItem}>Click "File a Dispute"</li>
              <li style={styles.listItem}>Provide detailed information and evidence</li>
              <li style={styles.listItem}>Submit within 7 days of the transaction</li>
            </ul>
          </div>

          <div style={{marginBottom: '32px'}}>
            <h3 style={styles.subsectionTitle}>Step 3: Platform Review</h3>
            <p style={styles.text}>
              Our team will review the dispute and all evidence provided by both parties.
            </p>
            <ul style={styles.list}>
              <li style={styles.listItem}>Review typically takes 3-5 business days</li>
              <li style={styles.listItem}>Both parties may be contacted for additional information</li>
              <li style={styles.listItem}>Decision is based on evidence and platform policies</li>
              <li style={styles.listItem}>Final decision is communicated to both parties</li>
            </ul>
          </div>

          <div style={{marginBottom: '32px'}}>
            <h3 style={styles.subsectionTitle}>Step 4: Resolution</h3>
            <p style={styles.text}>
              Based on our review, we'll implement an appropriate resolution:
            </p>
            <ul style={styles.list}>
              <li style={styles.listItem}>Full or partial refund</li>
              <li style={styles.listItem}>Item return arrangement</li>
              <li style={styles.listItem}>Account warning or restrictions</li>
              <li style={styles.listItem}>No action (if claim is unfounded)</li>
            </ul>
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Evidence Guidelines</h2>
          <p style={styles.text}>
            To support your dispute claim, provide:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}><strong>Photos/Videos:</strong> Clear images of the item and any issues</li>
            <li style={styles.listItem}><strong>Screenshots:</strong> Message conversations and listing details</li>
            <li style={styles.listItem}><strong>Receipts:</strong> Payment confirmation and transaction records</li>
            <li style={styles.listItem}><strong>Timeline:</strong> Dates and times of relevant events</li>
            <li style={styles.listItem}><strong>Description:</strong> Detailed explanation of the problem</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Buyer Protection</h2>
          <div style={styles.highlight}>
            <h3 style={styles.highlightTitle}>We Protect Buyers When:</h3>
            <ul style={styles.list}>
              <li style={styles.listItem}>Item is significantly different from description</li>
              <li style={styles.listItem}>Item is damaged and not disclosed</li>
              <li style={styles.listItem}>Item is counterfeit or stolen</li>
              <li style={styles.listItem}>Seller fails to deliver as agreed</li>
              <li style={styles.listItem}>Transaction processed but item never received</li>
            </ul>
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Seller Protection</h2>
          <div style={styles.highlight}>
            <h3 style={styles.highlightTitle}>We Protect Sellers When:</h3>
            <ul style={styles.list}>
              <li style={styles.listItem}>Item was accurately described</li>
              <li style={styles.listItem}>Buyer refuses pickup after agreement</li>
              <li style={styles.listItem}>Buyer makes false claims</li>
              <li style={styles.listItem}>Buyer attempts fraud or abuse</li>
              <li style={styles.listItem}>All terms were met as agreed</li>
            </ul>
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Prevention Tips</h2>
          <p style={styles.text}>
            Avoid disputes by following these best practices:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>Thoroughly inspect items before completing transaction</li>
            <li style={styles.listItem}>Take photos or videos during pickup</li>
            <li style={styles.listItem}>Keep all communications on the platform</li>
            <li style={styles.listItem}>Clearly document agreements and terms</li>
            <li style={styles.listItem}>Test electronic items when possible</li>
            <li style={styles.listItem}>Use secure payment methods</li>
            <li style={styles.listItem}>Ask questions before committing</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Appeals Process</h2>
          <p style={styles.text}>
            If you disagree with our dispute resolution decision:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>Submit an appeal within 3 days of the decision</li>
            <li style={styles.listItem}>Provide new evidence or information</li>
            <li style={styles.listItem}>Explain why you believe the decision was incorrect</li>
            <li style={styles.listItem}>Appeals are reviewed by a senior team member</li>
            <li style={styles.listItem}>Appeal decisions are final</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Contact Support</h2>
          <p style={styles.text}>
            For questions about dispute resolution, <a href="/contact-us" style={styles.link}>contact our support team</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DisputeResolution;
