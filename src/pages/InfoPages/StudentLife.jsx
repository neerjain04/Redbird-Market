import React from 'react';
import { useNavigate } from 'react-router-dom';
import { infoPageStyles as styles } from './sharedStyles';
import { COLORS } from '../../constants';

const StudentLife = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.pageContainer}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>ISU Student Life</h1>
        <p style={styles.headerSubtitle}>Connect with campus life at Illinois State University</p>
      </div>

      <div style={styles.contentContainer}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Welcome to RedBird Nation</h2>
          <p style={styles.text}>
            Redbird Markets is proud to serve the Illinois State University community. 
            Beyond buying and selling, we're here to help you connect with everything ISU has to offer.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Campus Organizations</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}><strong>Student Government Association:</strong> Get involved in campus leadership</li>
            <li style={styles.listItem}><strong>Registered Student Organizations:</strong> 300+ clubs to join</li>
            <li style={styles.listItem}><strong>Greek Life:</strong> Fraternities and sororities</li>
            <li style={styles.listItem}><strong>Intramural Sports:</strong> Stay active with campus athletics</li>
            <li style={styles.listItem}><strong>Student Media:</strong> Vidette newspaper, WZND radio</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Campus Events</h2>
          <p style={styles.text}>
            Find items for campus events on Redbird Markets:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}><strong>Homecoming:</strong> Spirit gear, decorations, tailgating supplies</li>
            <li style={styles.listItem}><strong>Big Red Basketball:</strong> Game day essentials</li>
            <li style={styles.listItem}><strong>Festivals:</strong> Student organization event items</li>
            <li style={styles.listItem}><strong>Concerts & Shows:</strong> Tickets and merchandise</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Academic Resources</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}><strong>Milner Library:</strong> Study spaces and resources</li>
            <li style={styles.listItem}><strong>Tutoring Services:</strong> Academic support</li>
            <li style={styles.listItem}><strong>Writing Center:</strong> Essay help</li>
            <li style={styles.listItem}><strong>Career Center:</strong> Internship and job assistance</li>
            <li style={styles.listItem}><strong>Academic Advising:</strong> Course planning support</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Living on Campus</h2>
          <p style={styles.text}>
            Find dorm essentials and apartment furniture on Redbird Markets:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}><strong>Residence Halls:</strong> Watterson, Manchester, Hewett-Manchester</li>
            <li style={styles.listItem}><strong>Apartments:</strong> Cardinal Court, Off-campus housing</li>
            <li style={styles.listItem}><strong>Dining:</strong> Meal plan options, on-campus dining</li>
            <li style={styles.listItem}><strong>Redbird Markets Items:</strong> Mini fridges, loft beds, decor</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Getting Around Campus</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}><strong>Campus Shuttle:</strong> Free transportation</li>
            <li style={styles.listItem}><strong>Bike Rentals:</strong> Sustainable transportation</li>
            <li style={styles.listItem}><strong>Parking:</strong> Student parking permits</li>
            <li style={styles.listItem}><strong>Redbird Markets:</strong> Buy and sell bikes, parking passes, and more</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Health & Wellness</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}><strong>Student Health Services:</strong> Medical care on campus</li>
            <li style={styles.listItem}><strong>Counseling Services:</strong> Mental health support</li>
            <li style={styles.listItem}><strong>Student Fitness Center:</strong> Gym and recreation</li>
            <li style={styles.listItem}><strong>Wellness Programs:</strong> Stress management and healthy living</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Important Links</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}><a href="https://illinoisstate.edu" target="_blank" rel="noopener noreferrer" style={styles.link}>ISU Official Website</a></li>
            <li style={styles.listItem}><a href="https://my.illinoisstate.edu" target="_blank" rel="noopener noreferrer" style={styles.link}>MyISU Portal</a></li>
            <li style={styles.listItem}><a href="https://bone.illinoisstate.edu" target="_blank" rel="noopener noreferrer" style={styles.link}>Bone Student Center</a></li>
            <li style={styles.listItem}><a href="https://recreation.illinoisstate.edu" target="_blank" rel="noopener noreferrer" style={styles.link}>Campus Recreation</a></li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Connect on Redbird Markets</h2>
          <p style={styles.text}>
            Join thousands of ISU students buying and selling on campus:
          </p>
          <div style={{display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '20px'}}>
            <button
              style={styles.button}
              onClick={() => navigate('/market')}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = `0 6px 20px ${COLORS.primary}40`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `0 4px 12px ${COLORS.primary}30`;
              }}
            >
              Browse Marketplace
            </button>
            <button
              style={{...styles.button, background: 'transparent', color: COLORS.primary, border: `2px solid ${COLORS.primary}`}}
              onClick={() => navigate('/add-listing')}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.background = COLORS.primary;
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = COLORS.primary;
              }}
            >
              List an Item
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentLife;
