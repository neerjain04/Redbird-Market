import React from 'react';
import { infoPageStyles as styles } from './sharedStyles';

const CampusResources = () => {
  return (
    <div style={styles.pageContainer}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Campus Resources</h1>
<p style={styles.headerSubtitle}>Support services available to ISU students</p>
      </div>

      <div style={styles.contentContainer}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Academic Support</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}>
              <strong>Milner Library</strong>
              <br />Study spaces, research assistance, group study rooms
              <br />Location: 150 S. School St. | Phone: (309) 438-3450
            </li>
            <li style={styles.listItem}>
              <strong>Visor Center</strong>
              <br />Free tutoring for math, writing, and other subjects
              <br />Location: Fell Hall | Phone: (309) 438-7100
            </li>
            <li style={styles.listItem}>
              <strong>University Writing Center</strong>
              <br />One-on-one writing consultations
              <br />Location: Campus Box 4240 | Phone: (309) 438-2345
            </li>
            <li style={styles.listItem}>
              <strong>Academic Advising</strong>
              <br />Course planning and degree requirements
              <br />Contact your college advising office
            </li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Career Services</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}>
              <strong>Career Center</strong>
              <br />Resume help, interview prep, job search assistance
              <br />Location: Hovey Hall 319 | Phone: (309) 438-2161
            </li>
            <li style={styles.listItem}>
              <strong>Career Fairs</strong>
              <br />Network with employers, internship opportunities
            </li>
            <li style={styles.listItem}>
              <strong>Handshake</strong>
              <br />Job and internship portal for ISU students
            </li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Health & Wellness</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}>
              <strong>Student Health Services</strong>
              <br />Medical care, pharmacy, health insurance
              <br />Location: Student Services Building | Phone: (309) 438-2778
            </li>
            <li style={styles.listItem}>
              <strong>Student Counseling Services</strong>
              <br />Mental health support, therapy, crisis intervention
              <br />Location: Student Services Building | Phone: (309) 438-3655
            </li>
            <li style={styles.listItem}>
              <strong>Student Fitness Center</strong>
              <br />Gym equipment, group fitness classes, intramurals
              <br />Location: 100 N. University St. | Phone: (309) 438-7400
            </li>
            <li style={styles.listItem}>
              <strong>Health Promotion & Wellness</strong>
              <br />Nutrition counseling, stress management
              <br />Phone: (309) 438-2778
            </li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Safety & Security</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}>
              <strong>ISU Police Department</strong>
              <br />24/7 campus security and emergency response
              <br />Emergency: (309) 438-8631 | Non-Emergency: (309) 438-8631
            </li>
            <li style={styles.listItem}>
              <strong>Safe Walk Program</strong>
              <br />Evening escort service for students
              <br />Phone: (309) 438-8631
            </li>
            <li style={styles.listItem}>
              <strong>Emergency Blue Phones</strong>
              <br />Located throughout campus for immediate assistance
            </li>
            <li style={styles.listItem}>
              <strong>ISU Safe App</strong>
              <br />Mobile safety resources and emergency contacts
            </li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Student Support Services</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}>
              <strong>Dean of Students Office</strong>
              <br />Student advocacy and support
              <br />Location: Campus Box 3100 | Phone: (309) 438-2008
            </li>
            <li style={styles.listItem}>
              <strong>Student Access and Accommodation Services</strong>
              <br />Disability accommodations and support
              <br />Location: Student Services Building 350 | Phone: (309) 438-5853
            </li>
            <li style={styles.listItem}>
              <strong>Financial Aid Office</strong>
              <br />Scholarships, loans, and financial assistance
              <br />Location: Campus Box 2320 | Phone: (309) 438-2231
            </li>
            <li style={styles.listItem}>
              <strong>Multicultural Center</strong>
              <br />Cultural programs and diversity resources
              <br />Location: Bone Student Center | Phone: (309) 438-8551
            </li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Technology Resources</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}>
              <strong>Technology Support Center</strong>
              <br />Computer help, software support, ReggieNet assistance
              <br />Location: Julian Hall 127 | Phone: (309) 438-4357
            </li>
            <li style={styles.listItem}>
              <strong>Computer Labs</strong>
              <br />Free computer access across campus
            </li>
            <li style={styles.listItem}>
              <strong>WiFi & Internet</strong>
              <br />Campus-wide wireless network
            </li>
            <li style={styles.listItem}>
              <strong>Software Licenses</strong>
              <br />Free Microsoft Office, Adobe Creative Cloud for students
            </li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Housing & Dining</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}>
              <strong>University Housing Services</strong>
              <br />Residence halls and on-campus apartments
              <br />Location: Cardinal Court 100 | Phone: (309) 438-8611
            </li>
            <li style={styles.listItem}>
              <strong>Dining Services</strong>
              <br />Meal plans, dining locations, nutrition info
              <br />Phone: (309) 438-2651
            </li>
            <li style={styles.listItem}>
              <strong>Off-Campus Housing</strong>
              <br />Resources for finding apartments near campus
            </li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Student Involvement</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}>
              <strong>Bone Student Center</strong>
              <br />Student organization offices, meeting spaces, events
              <br />Location: 100 N. University St. | Phone: (309) 438-6078
            </li>
            <li style={styles.listItem}>
              <strong>Center for Community Engagement</strong>
              <br />Volunteer opportunities and service learning
              <br />Location: Campus Box 2200 | Phone: (309) 438-7400
            </li>
            <li style={styles.listItem}>
              <strong>Student Government Association</strong>
              <br />Student leadership and campus advocacy
            </li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Emergency Resources</h2>
          <div style={styles.highlight}>
            <ul style={styles.list}>
              <li style={styles.listItem}><strong>Campus Emergency:</strong> (309) 438-8631</li>
              <li style={styles.listItem}><strong>Mental Health Crisis:</strong> (309) 438-3655</li>
              <li style={styles.listItem}><strong>Sexual Assault Support:</strong> (309) 438-8770</li>
              <li style={styles.listItem}><strong>National Suicide Prevention:</strong> 988</li>
              <li style={styles.listItem}><strong>Title IX Office:</strong> (309) 438-3213</li>
            </ul>
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Additional Resources</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}><a href="https://illinoisstate.edu/campus-resources" target="_blank" rel="noopener noreferrer" style={styles.link}>Complete Campus Resources Directory</a></li>
            <li style={styles.listItem}><a href="https://my.illinoisstate.edu" target="_blank" rel="noopener noreferrer" style={styles.link}>MyISU Student Portal</a></li>
            <li style={styles.listItem}><a href="https://bone.illinoisstate.edu" target="_blank" rel="noopener noreferrer" style={styles.link}>Bone Student Center</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CampusResources;
