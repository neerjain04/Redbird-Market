import React, { useCallback, useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { auth, db } from "../services/firebase";
import { signOut } from "firebase/auth";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { COLORS, LAYOUT } from "../constants";
import "./Navbar.css";

const Navbar = React.memo(({ user, needsVerify }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [hasUnreadMessages, setHasUnreadMessages] = useState(false);
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(false);
  const isWelcomePage = location.pathname === '/' || location.pathname === '/welcome';

  // Scroll detection for welcome page
  useEffect(() => {
    if (!isWelcomePage) {
      setIsScrolled(false);
      return;
    }

    const handleScroll = () => {
      // Hero section is 100vh, trigger exactly when leaving the red section
      const scrollThreshold = window.innerHeight - 72; // Subtract navbar height for perfect timing
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > scrollThreshold);
    };

    // Set initial state
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isWelcomePage]);

  // Listen for unread messages
  useEffect(() => {
    if (!user) {
      setHasUnreadMessages(false);
      return;
    }

    const messagesQuery = query(
      collection(db, 'messages'),
      where('receiverId', '==', user.uid),
      where('read', '==', false)
    );

    const unsubscribe = onSnapshot(messagesQuery, (snapshot) => {
      setHasUnreadMessages(!snapshot.empty);
    }, (error) => {
      console.error('Error listening to messages:', error);
    });

    return () => unsubscribe();
  }, [user]);

  // Listen for unread notifications
  useEffect(() => {
    if (!user) {
      setHasUnreadNotifications(false);
      return;
    }

    const notificationsQuery = query(
      collection(db, 'notifications'),
      where('userId', '==', user.uid),
      where('read', '==', false)
    );

    const unsubscribe = onSnapshot(notificationsQuery, (snapshot) => {
      setHasUnreadNotifications(!snapshot.empty);
    }, (error) => {
      console.error('Error listening to notifications:', error);
    });

    return () => unsubscribe();
  }, [user]);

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

  // Dynamic styles based on scroll state and page
  const getNavbarStyles = () => {
    if (isWelcomePage) {
      return isScrolled ? styles.navbar : styles.navbarTransparent;
    }
    return styles.navbar;
  };

  const getTextColor = () => {
    if (isWelcomePage && !isScrolled) {
      return COLORS.text.primary; // Dark text on white navbar
    }
    return COLORS.white; // White text on red navbar
  };

  const getLogoColor = () => {
    if (isWelcomePage && !isScrolled) {
      return COLORS.primary; // Red logo on white navbar
    }
    return COLORS.white; // White logo on red navbar
  };

  const getLogoStyles = () => ({
    ...styles.logo,
    color: getLogoColor(),
  });

  const getLinkStyles = () => ({
    ...styles.link,
    color: getTextColor(),
  });

  const getLinksContainerStyles = () => {
    if (isWelcomePage && !isScrolled) {
      return {
        ...styles.links,
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        border: '1px solid rgba(0, 0, 0, 0.1)',
      };
    }
    return styles.links;
  };

  const getLogoutButtonStyles = () => {
    if (isWelcomePage && !isScrolled) {
      return {
        ...styles.logoutButton,
        backgroundColor: COLORS.primary,
        color: COLORS.white,
        border: `2px solid ${COLORS.primary}`,
      };
    }
    return styles.logoutButton;
  };

  const getLinkHoverHandlers = () => ({
    onMouseOver: (e) => {
      const hoverBg = isWelcomePage && !isScrolled ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.15)';
      e.target.style.backgroundColor = hoverBg;
      e.target.style.transform = 'translateY(-1px)';
      e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    },
    onMouseOut: (e) => {
      e.target.style.backgroundColor = 'transparent';
      e.target.style.transform = 'translateY(0)';
      e.target.style.boxShadow = 'none';
    }
  });

  const getLogoutHoverHandlers = () => ({
    onMouseOver: (e) => {
      if (isWelcomePage && !isScrolled) {
        // On white navbar: hover to darker red
        e.target.style.backgroundColor = '#9d0d1d';
        e.target.style.color = COLORS.white;
        e.target.style.borderColor = '#9d0d1d';
      } else {
        // On red navbar: hover to slightly darker white with red text
        e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
        e.target.style.color = COLORS.primary;
        e.target.style.borderColor = COLORS.white;
      }
      e.target.style.transform = 'translateY(-2px)';
      e.target.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.2)';
    },
    onMouseOut: (e) => {
      const defaultStyles = getLogoutButtonStyles();
      e.target.style.backgroundColor = defaultStyles.backgroundColor;
      e.target.style.color = defaultStyles.color;
      e.target.style.borderColor = defaultStyles.border.split(' ')[2]; // Extract color from border
      e.target.style.transform = 'translateY(0)';
      e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    }
  });

  const getNotificationDotStyles = () => ({
    position: 'absolute',
    top: '8px',
    right: '8px',
    width: '8px',
    height: '8px',
    backgroundColor: '#22c55e', // Green color for notifications
    borderRadius: '50%',
    border: '2px solid ' + (isWelcomePage && !isScrolled ? 'rgba(255, 255, 255, 0.95)' : COLORS.primary),
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
    animation: 'pulse 2s infinite',
    zIndex: 1,
  });

  return (
    <nav style={getNavbarStyles()}>
      <div style={styles.container}>
        <div 
          style={getLogoStyles()} 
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
          RedBird Markets
        </div>
        
        <div style={styles.navigation}>
          {user && (
            <ul style={getLinksContainerStyles()}>
              <li>
                <Link 
                  to="/seller-dashboard" 
                  style={getLinkStyles()}
                  {...getLinkHoverHandlers()}
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link 
                  to="/add-listing" 
                  style={getLinkStyles()}
                  {...getLinkHoverHandlers()}
                >
                  Sell
                </Link>
              </li>
              <li>
                <Link 
                  to="/my-listings" 
                  style={getLinkStyles()}
                  {...getLinkHoverHandlers()}
                >
                  My Items
                </Link>
              </li>
              <li>
                <Link 
                  to="/transactions" 
                  style={getLinkStyles()}
                  {...getLinkHoverHandlers()}
                >
                  Orders
                </Link>
              </li>
              <li style={{position: 'relative'}}>
                <Link 
                  to="/direct" 
                  style={getLinkStyles()}
                  {...getLinkHoverHandlers()}
                >
                  Messages
                </Link>
                {hasUnreadMessages && (
                  <span style={getNotificationDotStyles()}></span>
                )}
              </li>
              <li style={{position: 'relative'}}>
                <Link 
                  to="/notifications" 
                  style={getLinkStyles()}
                  {...getLinkHoverHandlers()}
                >
                  Notifications
                </Link>
                {hasUnreadNotifications && (
                  <span style={getNotificationDotStyles()}></span>
                )}
              </li>
              <li>
                <Link 
                  to="/calendar" 
                  style={getLinkStyles()}
                  {...getLinkHoverHandlers()}
                >
                  Calendar
                </Link>
              </li>
              <li>
                <Link 
                  to="/profile" 
                  style={getLinkStyles()}
                  {...getLinkHoverHandlers()}
                >
                  Profile
                </Link>
              </li>
            </ul>
          )}
          
          {user && (
            <button 
              onClick={handleLogout} 
              style={getLogoutButtonStyles()}
              {...getLogoutHoverHandlers()}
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
    boxShadow: '0 2px 8px rgba(206, 17, 38, 0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    minHeight: '72px',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  navbarTransparent: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 2px 20px rgba(0, 0, 0, 0.08)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    minHeight: '72px',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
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
