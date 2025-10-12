import React from 'react';
import { COLORS, LAYOUT, TYPOGRAPHY } from '../constants';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.content}>
          {/* Brand Section */}
          <div style={styles.brandSection}>
            <h3 style={styles.brandName}>RedBird Market</h3>
            <p style={styles.brandDescription}>
              The official marketplace for Illinois State University students, faculty, and staff.
            </p>
          </div>

          {/* Links Sections */}
          <div style={styles.linksGrid}>
            <div style={styles.linkColumn}>
              <h4 style={styles.columnTitle}>Platform</h4>
              <ul style={styles.linkList}>
                <li><a href="#" style={styles.link}>How it Works</a></li>
                <li><a href="#" style={styles.link}>Safety Guidelines</a></li>
                <li><a href="#" style={styles.link}>Seller Resources</a></li>
                <li><a href="#" style={styles.link}>FAQ</a></li>
              </ul>
            </div>

            <div style={styles.linkColumn}>
              <h4 style={styles.columnTitle}>Legal</h4>
              <ul style={styles.linkList}>
                <li><a href="#" style={styles.link}>Terms of Service</a></li>
                <li><a href="#" style={styles.link}>Privacy Policy</a></li>
                <li><a href="#" style={styles.link}>Community Guidelines</a></li>
                <li><a href="#" style={styles.link}>Dispute Resolution</a></li>
              </ul>
            </div>

            <div style={styles.linkColumn}>
              <h4 style={styles.columnTitle}>Support</h4>
              <ul style={styles.linkList}>
                <li><a href="#" style={styles.link}>Help Center</a></li>
                <li><a href="#" style={styles.link}>Contact Us</a></li>
                <li><a href="#" style={styles.link}>Report Issue</a></li>
                <li><a href="#" style={styles.link}>Accessibility</a></li>
              </ul>
            </div>

            <div style={styles.linkColumn}>
              <h4 style={styles.columnTitle}>Community</h4>
              <ul style={styles.linkList}>
                <li><a href="#" style={styles.link}>Student Life</a></li>
                <li><a href="#" style={styles.link}>Campus Resources</a></li>
                <li><a href="#" style={styles.link}>ISU Website</a></li>
                <li><a href="#" style={styles.link}>Social Media</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div style={styles.bottomSection}>
          <div style={styles.bottomContent}>
            <p style={styles.copyright}>
              © {currentYear} RedBird Market. All rights reserved.
            </p>
            <p style={styles.disclaimer}>
              Exclusively for Illinois State University community members
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: COLORS.secondary,
    color: COLORS.text.onRed,
    marginTop: 'auto',
    paddingTop: LAYOUT.spacing.xxxl,
    paddingBottom: LAYOUT.spacing.lg,
  },
  container: {
    maxWidth: LAYOUT.maxWidth,
    margin: '0 auto',
    padding: `0 ${LAYOUT.containerPadding}`,
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: LAYOUT.spacing.xl,
  },
  brandSection: {
    marginBottom: LAYOUT.spacing.lg,
  },
  brandName: {
    ...TYPOGRAPHY.heading2,
    color: COLORS.white,
    marginBottom: LAYOUT.spacing.sm,
  },
  brandDescription: {
    ...TYPOGRAPHY.body,
    color: COLORS.gray,
    maxWidth: '400px',
    marginBottom: 0,
  },
  linksGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: LAYOUT.spacing.xl,
    marginBottom: LAYOUT.spacing.xl,
  },
  linkColumn: {
    display: 'flex',
    flexDirection: 'column',
  },
  columnTitle: {
    ...TYPOGRAPHY.heading3,
    color: COLORS.white,
    fontSize: '1.125rem',
    marginBottom: LAYOUT.spacing.md,
  },
  linkList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: LAYOUT.spacing.sm,
  },
  link: {
    color: COLORS.gray,
    textDecoration: 'none',
    fontSize: '0.875rem',
    lineHeight: '1.5',
    transition: 'color 0.2s ease',
    cursor: 'pointer',
  },
  bottomSection: {
    borderTop: `1px solid ${COLORS.grayDark}`,
    paddingTop: LAYOUT.spacing.lg,
    marginTop: LAYOUT.spacing.xl,
  },
  bottomContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: LAYOUT.spacing.sm,
    textAlign: 'center',
  },
  copyright: {
    ...TYPOGRAPHY.caption,
    color: COLORS.gray,
    marginBottom: 0,
  },
  disclaimer: {
    ...TYPOGRAPHY.caption,
    color: COLORS.grayDark,
    fontSize: '0.75rem',
    marginBottom: 0,
  },
};

// Add hover styles
const linkHoverStyle = `
  .footer-link:hover {
    color: ${COLORS.white} !important;
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.textContent = linkHoverStyle;
  document.head.appendChild(styleElement);
}

export default Footer;