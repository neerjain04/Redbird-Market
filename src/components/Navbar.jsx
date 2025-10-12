import React, { useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../services/firebase";
import { signOut } from "firebase/auth";
import { COLORS, LAYOUT } from "../constants";

const Navbar = React.memo(({ user, needsVerify }) => {
  const navigate = useNavigate();

  const handleLogout = useCallback(async () => {
    try {
      await signOut(auth);
      alert("You have been logged out.");
      navigate("/");
    } catch (error) {
      alert("Failed to log out.");
    }
  }, [navigate]);

  const goToHome = useCallback(() => {
    if (user && user.emailVerified) {
      navigate("/market");
    } else {
      navigate("/");
    }
  }, [user, navigate]);

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <div 
          style={styles.logo} 
          onClick={goToHome}
          onMouseOver={(e) => {
            e.target.style.transform = 'scale(1.02)';
            e.target.style.textShadow = '0 2px 4px rgba(0, 0, 0, 0.2)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.textShadow = 'none';
          }}
        >
          RedBird Market
        </div>
        
        <div style={styles.navigation}>
          {user && (
            <ul style={styles.links}>
              <li>
                <Link 
                  to="/seller-dashboard" 
                  style={styles.link}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                    e.target.style.transform = 'translateY(-1px)';
                    e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link 
                  to="/add-listing" 
                  style={styles.link}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                    e.target.style.transform = 'translateY(-1px)';
                    e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  Sell
                </Link>
              </li>
              <li>
                <Link 
                  to="/my-listings" 
                  style={styles.link}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                    e.target.style.transform = 'translateY(-1px)';
                    e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  My Items
                </Link>
              </li>
              <li>
                <Link 
                  to="/transactions" 
                  style={styles.link}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                    e.target.style.transform = 'translateY(-1px)';
                    e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  Orders
                </Link>
              </li>
              <li>
                <Link 
                  to="/direct" 
                  style={styles.link}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                    e.target.style.transform = 'translateY(-1px)';
                    e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  Messages
                </Link>
              </li>
              <li>
                <Link 
                  to="/notifications" 
                  style={styles.link}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                    e.target.style.transform = 'translateY(-1px)';
                    e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  Notifications
                </Link>
              </li>
              <li>
                <Link 
                  to="/calendar" 
                  style={styles.link}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                    e.target.style.transform = 'translateY(-1px)';
                    e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  Calendar
                </Link>
              </li>
              <li>
                <Link 
                  to="/profile" 
                  style={styles.link}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                    e.target.style.transform = 'translateY(-1px)';
                    e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  Profile
                </Link>
              </li>
            </ul>
          )}
          
          {user && (
            <button 
              onClick={handleLogout} 
              style={styles.logoutButton}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = COLORS.accent;
                e.target.style.color = COLORS.text.onYellow;
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.2)';
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = COLORS.white;
                e.target.style.color = COLORS.primary;
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
              }}
            >
              Sign Out
            </button>
          )}
        </div>
      </div>
    </nav>
  );
});

const styles = {
  navbar: {
    backgroundColor: COLORS.primary,
    borderBottom: `2px solid ${COLORS.primaryDark}`,
    boxShadow: '0 4px 12px rgba(206, 17, 38, 0.15)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    minHeight: '72px',
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: `${LAYOUT.spacing.lg} ${LAYOUT.spacing.xl}`,
    minHeight: '72px',
  },
  logo: {
    color: COLORS.white,
    cursor: 'pointer',
    fontSize: '1.75rem',
    fontWeight: '800',
    letterSpacing: '-0.025em',
    textTransform: 'none',
    margin: 0,
    transition: 'all 0.2s ease',
    '&:hover': {
      transform: 'scale(1.02)',
    },
  },
  navigation: {
    display: 'flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.xxl,
  },
  links: {
    display: 'flex',
    gap: '2px',
    alignItems: 'center',
    listStyle: 'none',
    margin: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: LAYOUT.borderRadius.lg,
    padding: LAYOUT.spacing.xs,
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  link: {
    color: COLORS.white,
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: '500',
    padding: `${LAYOUT.spacing.md} ${LAYOUT.spacing.lg}`,
    borderRadius: LAYOUT.borderRadius.md,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    whiteSpace: 'nowrap',
    position: 'relative',
    letterSpacing: '0.025em',
    display: 'block',
  },
  logoutButton: {
    backgroundColor: COLORS.white,
    color: COLORS.primary,
    border: `2px solid ${COLORS.white}`,
    borderRadius: LAYOUT.borderRadius.md,
    padding: `${LAYOUT.spacing.md} ${LAYOUT.spacing.xl}`,
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    letterSpacing: '0.025em',
    '&:hover': {
      backgroundColor: COLORS.accent,
      color: COLORS.text.onYellow,
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
    },
  },
};

export default Navbar;
