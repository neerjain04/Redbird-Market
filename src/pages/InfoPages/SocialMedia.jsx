import React from 'react';
import { infoPageStyles as styles } from './sharedStyles';
import { COLORS } from '../../constants';

const SocialMedia = () => {
  const socialLinks = [
    {
      platform: 'Instagram',
      handle: '@redbirdmarket',
      url: 'https://instagram.com/redbirdmarket',
      description: 'Follow for featured listings, student spotlights, and campus events',
      icon: '📸'
    },
    {
      platform: 'Twitter/X',
      handle: '@redbirdmarket',
      url: 'https://twitter.com/redbirdmarket',
      description: 'Quick updates, marketplace tips, and community announcements',
      icon: '🐦'
    },
    {
      platform: 'Facebook',
      handle: 'Redbird Markets',
      url: 'https://facebook.com/redbirdmarket',
      description: 'Join our community group for buying/selling discussions',
      icon: '👥'
    },
    {
      platform: 'TikTok',
      handle: '@redbirdmarket',
      url: 'https://tiktok.com/@redbirdmarket',
      description: 'Fun videos, marketplace hacks, and student life content',
      icon: '🎵'
    }
  ];

  return (
    <div style={styles.pageContainer}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Connect With Us</h1>
        <p style={styles.headerSubtitle}>Join the Redbird Markets community on social media</p>
      </div>

      <div style={styles.contentContainer}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Follow Our Social Media</h2>
          <p style={styles.text}>
            Stay connected with Redbird Markets on your favorite platforms. Get updates on new features, 
            featured listings, campus events, and connect with fellow ISU students.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
          marginBottom: '40px'
        }}>
          {socialLinks.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'white',
                padding: '24px',
                borderRadius: '12px',
                border: `2px solid ${COLORS.lightGray}`,
                textDecoration: 'none',
                color: 'inherit',
                transition: 'all 0.2s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = COLORS.primary;
                e.currentTarget.style.boxShadow = `0 6px 20px ${COLORS.primary}20`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = COLORS.lightGray;
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{fontSize: '40px', marginBottom: '12px'}}>{social.icon}</div>
              <h3 style={{...styles.subsectionTitle, marginTop: 0}}>{social.platform}</h3>
              <p style={{...styles.text, color: COLORS.primary, fontWeight: 600, marginBottom: '8px'}}>
                {social.handle}
              </p>
              <p style={{...styles.text, fontSize: '14px', margin: 0}}>
                {social.description}
              </p>
            </a>
          ))}
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>What We Share</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}><strong>Featured Listings:</strong> Unique items, great deals, and popular products</li>
            <li style={styles.listItem}><strong>Student Spotlights:</strong> Success stories from our community</li>
            <li style={styles.listItem}><strong>Marketplace Tips:</strong> Selling strategies, photography tips, safety reminders</li>
            <li style={styles.listItem}><strong>Campus Events:</strong> ISU events where you can find items or meet buyers</li>
            <li style={styles.listItem}><strong>Platform Updates:</strong> New features, improvements, and announcements</li>
            <li style={styles.listItem}><strong>Community Content:</strong> User-generated content and testimonials</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Tag Us!</h2>
          <p style={styles.text}>
            Share your Redbird Markets finds and experiences! Use our hashtags to be featured:
          </p>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            marginTop: '16px'
          }}>
            {['#RedBirdMarket', '#ISUMarketplace', '#ReggieDeals', '#ISUStudents', '#RedBirdNation'].map((tag) => (
              <span
                key={tag}
                style={{
                  background: `linear-gradient(135deg, ${COLORS.primary}15, ${COLORS.primaryDark}15)`,
                  color: COLORS.primary,
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: 600,
                  border: `2px solid ${COLORS.primary}30`
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Community Guidelines</h2>
          <p style={styles.text}>
            When engaging with us on social media, please remember:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>Be respectful and kind to other community members</li>
            <li style={styles.listItem}>No spam, scams, or inappropriate content</li>
            <li style={styles.listItem}>Follow each platform's terms of service</li>
            <li style={styles.listItem}>Report any concerning behavior to moderators</li>
            <li style={styles.listItem}>Keep discussions relevant to the marketplace and ISU community</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Get Featured</h2>
          <div style={styles.highlight}>
            <p style={styles.text}>
              <strong>Want to be featured on our social media?</strong>
            </p>
            <ul style={styles.list}>
              <li style={styles.listItem}>Share photos of your marketplace finds</li>
              <li style={styles.listItem}>Tag @redbirdmarket in your posts</li>
              <li style={styles.listItem}>Use our hashtags #RedBirdMarket #ISUMarketplace</li>
              <li style={styles.listItem}>Share your success stories and positive experiences</li>
              <li style={styles.listItem}>DM us your best marketplace tips and tricks</li>
            </ul>
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Contact Through Social Media</h2>
          <p style={styles.text}>
            Our social media team monitors messages and comments regularly. For customer support inquiries:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>DM us on any platform for quick questions</li>
            <li style={styles.listItem}>Comment on our posts for public discussions</li>
            <li style={styles.listItem}>For urgent issues, use our <a href="/contact-us" style={styles.link}>Contact Form</a></li>
            <li style={styles.listItem}>Response time: Within 24 hours on weekdays</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Stay Updated</h2>
          <p style={styles.text}>
            Don't miss out on important updates, exclusive deals, and community events. 
            Follow us on all platforms to stay in the loop with everything happening at Redbird Markets!
          </p>
        </div>
      </div>
    </div>
  );
};

export default SocialMedia;
