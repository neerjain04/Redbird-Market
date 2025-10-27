import React from 'react';
import { infoPageStyles as styles } from './sharedStyles';
import { COLORS, TYPOGRAPHY } from '../../constants';
import aboutUsImage1 from '../../assets/About_us_Image_1.jpg';

const AboutUs = () => {
  return (
    <div style={portfolioStyles.pageContainer}>
      {/* Hero Section */}
      <div style={portfolioStyles.heroSection}>
        <div style={portfolioStyles.heroContent}>
          <div style={portfolioStyles.heroText}>
            <h1 style={portfolioStyles.heroTitle}>Hi, I'm Neer Jain</h1>
            <h2 style={portfolioStyles.heroSubtitle}>Computer Science Student & Founder of Redbird Markets</h2>
            <p style={portfolioStyles.heroDescription}>
              I'm a Computer Science student at Illinois State University, and the creator of Redbird Markets — 
              a student-built marketplace designed exclusively for ISU students, faculty, and staff.
            </p>
          </div>
          <div style={portfolioStyles.heroImage}>
            <img 
              src={aboutUsImage1} 
              alt="Neer Jain - Founder of Redbird Markets" 
              style={portfolioStyles.heroImageActual}
            />
          </div>
        </div>
      </div>

      <div style={portfolioStyles.contentContainer}>
        {/* Origin Story Section */}
        <section style={portfolioStyles.section}>
          <h2 style={portfolioStyles.sectionTitle}>The Story Behind Redbird Markets</h2>
          <div style={portfolioStyles.storyGrid}>
            <div style={portfolioStyles.storyText}>
              <p style={portfolioStyles.text}>
                I started Redbird Markets because I saw a gap on campus — there wasn't a safe, centralized way 
                for students to buy, sell, and connect within our own community. So I built one.
              </p>
              <p style={portfolioStyles.text}>
                From late-night brainstorming sessions in Milner Library to countless hours of coding, testing, 
                and feedback from friends, this platform became something bigger than I imagined — a project that 
                connects Redbirds through trust, technology, and teamwork.
              </p>
            </div>
            <div style={portfolioStyles.storyImage}>
              <div style={portfolioStyles.imagePlaceholder}>
                <p style={portfolioStyles.imagePlaceholderText}>Coding Photo</p>
                <p style={portfolioStyles.imagePlaceholderSubtext}>"Testing the first prototype in the ISU Innovation Hub"</p>
              </div>
            </div>
          </div>
        </section>

        {/* Journey Section */}
        <section style={portfolioStyles.section}>
          <h2 style={portfolioStyles.sectionTitle}>How It Started</h2>
          <p style={portfolioStyles.text}>
            When I joined ISU, I became deeply involved in student life and leadership — serving as President of 
            ITSA (Information Technology Students of America), CAST Senator, and later as Student Life Senator 
            within the Student Government Association (SGA).
          </p>
          <p style={portfolioStyles.text}>
            Through these roles, I met hundreds of students who had great ideas but limited access to tools or 
            platforms that supported them. That's where the idea for Redbird Markets was born — a secure marketplace 
            built by students, for students.
          </p>
          <p style={portfolioStyles.text}>
            This project combines everything I'm passionate about — technology, leadership, design, and creating 
            real change that people can see and use every day.
          </p>
        </section>

        {/* Platform Features */}
        <section style={portfolioStyles.section}>
          <h2 style={portfolioStyles.sectionTitle}>What Redbird Markets Means to Me</h2>
          <p style={portfolioStyles.text}>
            Redbird Markets isn't just code and servers — it's a community effort. Every listing, every message, 
            every meet-up represents the kind of collaboration that makes ISU special.
          </p>
          
          <div style={portfolioStyles.featuresGrid}>
            <div style={portfolioStyles.featureCard}>
              <h3 style={portfolioStyles.featureTitle}>Verified ISU-only signups</h3>
              <p style={portfolioStyles.featureDescription}>Keeping our community safe and trusted</p>
            </div>
            <div style={portfolioStyles.featureCard}>
              <h3 style={portfolioStyles.featureTitle}>Direct messaging</h3>
              <p style={portfolioStyles.featureDescription}>Connect buyers and sellers seamlessly</p>
            </div>
            <div style={portfolioStyles.featureCard}>
              <h3 style={portfolioStyles.featureTitle}>Meetup scheduling</h3>
              <p style={portfolioStyles.featureDescription}>Location tools for safe exchanges</p>
            </div>
            <div style={portfolioStyles.featureCard}>
              <h3 style={portfolioStyles.featureTitle}>Secure payments</h3>
              <p style={portfolioStyles.featureDescription}>Stripe-powered transaction system</p>
            </div>
          </div>

          <p style={portfolioStyles.text}>
            I built it not just as a website, but as a movement that brings students together — responsibly, 
            creatively, and safely.
          </p>
        </section>

        {/* Leadership Journey */}
        <section style={portfolioStyles.section}>
          <h2 style={portfolioStyles.sectionTitle}>My Journey at ISU</h2>
          <div style={portfolioStyles.achievementGrid}>
            <div style={portfolioStyles.achievementCard}>
              <h3 style={portfolioStyles.achievementTitle}>ITSA President</h3>
              <p style={portfolioStyles.achievementDescription}>
                Led the Information Technology Students of America chapter, organizing major campus events 
                like the IT Internship Fair and AI Pathways series with Microsoft and IBM.
              </p>
            </div>
            <div style={portfolioStyles.achievementCard}>
              <h3 style={portfolioStyles.achievementTitle}>SGA Senator</h3>
              <p style={portfolioStyles.achievementDescription}>
                Served as CAST Senator and Student Life Senator in SGA, advocating for technology students 
                and campus innovation initiatives.
              </p>
            </div>
            <div style={portfolioStyles.achievementCard}>
              <h3 style={portfolioStyles.achievementTitle}>Research & Conferences</h3>
              <p style={portfolioStyles.achievementDescription}>
                Presented AI research and projects under ISU faculty mentorship, representing ISU at 
                research and leadership conferences.
              </p>
            </div>
          </div>
          
          <div style={portfolioStyles.leadershipImage}>
            <div style={portfolioStyles.imagePlaceholder}>
              <p style={portfolioStyles.imagePlaceholderText}>Leadership Photo</p>
              <p style={portfolioStyles.imagePlaceholderSubtext}>"Presenting Redbird Markets at the CAST Council"</p>
            </div>
          </div>

          <p style={portfolioStyles.text}>
            All these experiences shaped how I think about leadership — not as a title, but as a chance to create impact. 
            And Redbird Markets is my way of giving something back to the campus that gave me those opportunities.
          </p>
        </section>

        {/* Future Vision */}
        <section style={portfolioStyles.section}>
          <h2 style={portfolioStyles.sectionTitle}>What's Next</h2>
          <p style={portfolioStyles.text}>
            Redbird Markets will keep growing — new features, new partnerships, and maybe one day, expanding to 
            other campuses. But ISU will always be home — this project started here, and its foundation will 
            always belong to Redbirds.
          </p>
        </section>

        {/* Contact Section */}
        <section style={portfolioStyles.contactSection}>
          <h2 style={portfolioStyles.sectionTitle}>Let's Connect</h2>
          <p style={portfolioStyles.text}>
            If you'd like to connect, collaborate, or share ideas, reach out anytime!
          </p>
          <div style={portfolioStyles.contactLinks}>
            <a href="https://instagram.com/redbirdmarkets.isu" target="_blank" rel="noopener noreferrer" style={portfolioStyles.contactLink}>
              Instagram: @redbirdmarkets.isu
            </a>
            <a href="https://linkedin.com/in/neerjain04" target="_blank" rel="noopener noreferrer" style={portfolioStyles.contactLink}>
              LinkedIn: linkedin.com/in/neerjain04
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

// Portfolio-style custom styles
const portfolioStyles = {
  pageContainer: {
    minHeight: '100vh',
    backgroundColor: '#fafafa',
  },
  
  // Hero Section
  heroSection: {
    background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.primaryDark} 100%)`,
    color: 'white',
    padding: '80px 20px',
    position: 'relative',
    overflow: 'hidden',
  },
  heroContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1fr 300px',
    gap: '60px',
    alignItems: 'center',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
      gap: '40px',
      textAlign: 'center',
    },
  },
  heroText: {
    maxWidth: '600px',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: '700',
    marginBottom: '16px',
    lineHeight: '1.1',
    background: 'linear-gradient(45deg, #ffffff, #f0f0f0)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  heroSubtitle: {
    fontSize: '1.5rem',
    fontWeight: '400',
    marginBottom: '24px',
    opacity: '0.9',
    lineHeight: '1.4',
  },
  heroDescription: {
    fontSize: '1.1rem',
    lineHeight: '1.6',
    opacity: '0.85',
    marginBottom: '0',
  },
  heroImage: {
    display: 'flex',
    justifyContent: 'center',
  },
  heroImageActual: {
    width: '280px',
    height: '320px',
    objectFit: 'cover',
    borderRadius: '16px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
    border: `4px solid white`,
  },
  
  // Content Container
  contentContainer: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '80px 20px',
  },
  
  // Section Styles
  section: {
    marginBottom: '80px',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: '32px',
    textAlign: 'center',
    position: 'relative',
  },
  
  // Story Grid
  storyGrid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '60px',
    alignItems: 'center',
    marginBottom: '40px',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
      gap: '40px',
    },
  },
  storyText: {
    fontSize: '1.1rem',
  },
  storyImage: {
    display: 'flex',
    justifyContent: 'center',
  },
  

  
  // Features Grid
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '24px',
    margin: '40px 0',
  },
  featureCard: {
    background: 'white',
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    border: `2px solid ${COLORS.lightGray}`,
    transition: 'all 0.3s ease',
  },
  featureTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: '8px',
  },
  featureDescription: {
    fontSize: '0.95rem',
    color: COLORS.text.secondary,
    lineHeight: '1.5',
    margin: '0',
  },
  
  // Achievement Grid
  achievementGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '32px',
    marginBottom: '60px',
  },
  achievementCard: {
    background: 'white',
    padding: '32px',
    borderRadius: '16px',
    boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
    border: `3px solid ${COLORS.lightGray}`,
    position: 'relative',
    overflow: 'hidden',
  },
  achievementTitle: {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: '16px',
    position: 'relative',
    zIndex: '2',
  },
  achievementDescription: {
    fontSize: '1rem',
    lineHeight: '1.6',
    color: COLORS.text.primary,
    margin: '0',
    position: 'relative',
    zIndex: '2',
  },
  
  // Leadership Image
  leadershipImage: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '40px',
  },
  
  // Contact Section
  contactSection: {
    background: `linear-gradient(135deg, ${COLORS.primary}15, ${COLORS.primaryDark}15)`,
    padding: '60px 40px',
    borderRadius: '20px',
    textAlign: 'center',
    border: `2px solid ${COLORS.primary}30`,
  },
  contactLinks: {
    display: 'flex',
    justifyContent: 'center',
    gap: '40px',
    marginTop: '32px',
    flexWrap: 'wrap',
  },
  contactLink: {
    color: COLORS.primary,
    textDecoration: 'none',
    fontSize: '1.1rem',
    fontWeight: '600',
    padding: '12px 24px',
    borderRadius: '8px',
    border: `2px solid ${COLORS.primary}`,
    transition: 'all 0.3s ease',
  },
  
  // Text Styles
  text: {
    fontSize: '1.1rem',
    lineHeight: '1.7',
    color: COLORS.text.primary,
    marginBottom: '24px',
    textAlign: 'left',
  },
  
  // Image Placeholders (for you to replace with actual photos)
  imagePlaceholder: {
    width: '280px',
    height: '320px',
    background: `linear-gradient(135deg, ${COLORS.lightGray}, #e0e0e0)`,
    borderRadius: '16px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
    border: `3px dashed ${COLORS.primary}50`,
  },
  imagePlaceholderText: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: '12px',
    textAlign: 'center',
  },
  imagePlaceholderSubtext: {
    fontSize: '0.9rem',
    color: COLORS.text.secondary,
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: '1.4',
    margin: '0',
  },
};

export default AboutUs;