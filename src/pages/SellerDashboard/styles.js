// src/components/SellerDashboard/styles.js
import { COLORS, LAYOUT, TYPOGRAPHY, CARD_STYLES } from '../../constants';

// Common styles used throughout the component
export const commonStyles = {
  title: {
    ...TYPOGRAPHY.heading1,
    color: COLORS.primary.main,
    marginBottom: LAYOUT.spacing.sm,
  },
  
  subtitle: {
    fontSize: '1.1rem',
    color: COLORS.text.secondary,
    marginBottom: LAYOUT.spacing.xl,
  },
  
  cardTitle: {
    ...TYPOGRAPHY.heading3,
    color: COLORS.text.primary,
    marginBottom: LAYOUT.spacing.sm,
  },
  
  bodyText: {
    fontSize: '1rem',
    lineHeight: '1.5',
    color: COLORS.text.secondary,
  },
  
  sectionTitle: {
    ...TYPOGRAPHY.heading2,
    color: COLORS.text.primary,
    marginBottom: LAYOUT.spacing.lg,
    display: 'flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.sm,
  },
};

// Setup page styles for non-sellers
export const setupStyles = {
  heroSection: {
    ...CARD_STYLES.elevated,
    textAlign: 'center',
    padding: LAYOUT.spacing.xl,
    maxWidth: '800px',
    margin: '0 auto',
    background: 'linear-gradient(135deg, rgba(206, 17, 38, 0.02), rgba(249, 208, 22, 0.02))',
  },
  
  iconContainer: {
    marginBottom: LAYOUT.spacing.lg,
  },
  
  rocketIcon: {
    fontSize: '4rem',
    marginBottom: LAYOUT.spacing.md,
  },
  
  title: commonStyles.title,
  
  subtitle: commonStyles.subtitle,
  
  benefitsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: LAYOUT.spacing.md,
    marginBottom: LAYOUT.spacing.xl,
  },
  
  benefitCard: {
    ...CARD_STYLES.default,
    textAlign: 'center',
    padding: LAYOUT.spacing.lg,
    transition: 'all 0.3s ease',
    ':hover': {
      transform: 'translateY(-4px)',
    },
  },
  
  benefitIcon: {
    fontSize: '2.5rem',
    marginBottom: LAYOUT.spacing.md,
  },
  
  benefitTitle: commonStyles.cardTitle,
  
  benefitText: commonStyles.bodyText,
  
  setupCard: {
    ...CARD_STYLES.elevated,
    padding: LAYOUT.spacing.xl,
    background: 'linear-gradient(135deg, #CE1126, #A00E1F)',
    color: 'white',
    textAlign: 'center',
  },
  
  setupTitle: {
    ...TYPOGRAPHY.heading2,
    color: 'white',
    marginBottom: LAYOUT.spacing.md,
  },
  
  setupText: {
    fontSize: '1.1rem',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: LAYOUT.spacing.lg,
  },
  
  setupButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.sm,
    padding: `${LAYOUT.spacing.md} ${LAYOUT.spacing.xl}`,
    backgroundColor: COLORS.accent.main,
    color: '#333',
    textDecoration: 'none',
    borderRadius: LAYOUT.borderRadius.lg,
    fontWeight: '600',
    fontSize: '1.1rem',
    transition: 'all 0.3s ease',
    ':hover': {
      transform: 'translateY(-2px)',
      backgroundColor: COLORS.accent.hover,
    },
  },
  
  buttonText: {
    fontWeight: '600',
  },
  
  buttonArrow: {
    fontSize: '1.2rem',
    transition: 'transform 0.3s ease',
  },
};

// Main dashboard styles
export const dashboardStyles = {
  header: {
    background: 'linear-gradient(135deg, #CE1126 0%, #A00E1F 100%)',
    borderRadius: LAYOUT.borderRadius.xl,
    padding: LAYOUT.spacing.xl,
    marginBottom: LAYOUT.spacing.xl,
    color: 'white',
  },
  
  headerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: LAYOUT.spacing.md,
  },
  
  welcomeSection: {
    flex: 1,
  },
  
  title: {
    ...TYPOGRAPHY.heading1,
    color: 'white',
    marginBottom: LAYOUT.spacing.xs,
  },
  
  subtitle: {
    fontSize: '1.1rem',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  
  statusBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: `${LAYOUT.spacing.sm} ${LAYOUT.spacing.md}`,
    borderRadius: LAYOUT.borderRadius.full,
    backdropFilter: 'blur(10px)',
  },
  
  statusIcon: {
    fontSize: '1.2rem',
  },
  
  statusText: {
    fontWeight: '600',
    fontSize: '0.9rem',
  },
  
  section: {
    marginBottom: LAYOUT.spacing.xl,
  },
  
  sectionTitle: commonStyles.sectionTitle,
  
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: LAYOUT.spacing.md,
  },
  
  statCard: {
    ...CARD_STYLES.elevated,
    padding: LAYOUT.spacing.lg,
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.md,
    transition: 'all 0.3s ease',
    ':hover': {
      transform: 'translateY(-4px)',
    },
  },
  
  statIcon: {
    fontSize: '2.5rem',
    flexShrink: 0,
  },
  
  statContent: {
    flex: 1,
  },
  
  statLabel: {
    fontSize: '0.85rem',
    fontWeight: '500',
    marginBottom: LAYOUT.spacing.xs,
    opacity: 0.9,
  },
  
  statValue: {
    ...TYPOGRAPHY.heading3,
    fontWeight: '700',
    marginBottom: LAYOUT.spacing.xs,
  },
  
  statPeriod: {
    fontSize: '0.85rem',
    opacity: 0.8,
  },
  
  actionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: LAYOUT.spacing.md,
  },
  
  actionCard: {
    ...CARD_STYLES.interactive,
    display: 'flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.md,
    padding: LAYOUT.spacing.lg,
    textDecoration: 'none',
    color: COLORS.text.primary,
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  
  actionIcon: {
    fontSize: '2rem',
    flexShrink: 0,
  },
  
  actionContent: {
    flex: 1,
  },
  
  actionTitle: commonStyles.cardTitle,
  
  actionText: commonStyles.bodyText,
  
  actionArrow: {
    fontSize: '1.5rem',
    color: COLORS.primary.main,
    transition: 'transform 0.3s ease',
  },
  
  salesContainer: {
    display: 'grid',
    gap: LAYOUT.spacing.md,
  },
  
  saleCard: {
    ...CARD_STYLES.default,
    padding: LAYOUT.spacing.md,
  },
  
  saleHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: LAYOUT.spacing.sm,
  },
  
  saleItem: {
    flex: 1,
  },
  
  saleTitle: commonStyles.cardTitle,
  
  saleDate: {
    fontSize: '0.85rem',
    color: COLORS.text.secondary,
  },
  
  saleAmount: {
    ...TYPOGRAPHY.heading3,
    color: COLORS.primary.main,
    fontWeight: '700',
  },
  
  saleBuyer: {
    fontSize: '0.85rem',
    color: COLORS.text.secondary,
    paddingTop: LAYOUT.spacing.sm,
    borderTop: `1px solid ${COLORS.border.light}`,
  },
  
  emptyState: {
    ...CARD_STYLES.default,
    textAlign: 'center',
    padding: LAYOUT.spacing.xxl,
  },
  
  emptyIcon: {
    fontSize: '4rem',
    marginBottom: LAYOUT.spacing.lg,
  },
  
  emptyTitle: {
    ...TYPOGRAPHY.heading3,
    color: COLORS.text.primary,
    marginBottom: LAYOUT.spacing.md,
  },
  
  emptyText: {
    fontSize: '1.1rem',
    color: COLORS.text.secondary,
    marginBottom: LAYOUT.spacing.lg,
  },
  
  emptyButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.sm,
    ...CARD_STYLES.interactive,
    padding: `${LAYOUT.spacing.md} ${LAYOUT.spacing.lg}`,
    textDecoration: 'none',
    color: COLORS.primary.main,
    fontWeight: '600',
  },
  
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: LAYOUT.spacing.md,
  },
  
  infoCard: {
    ...CARD_STYLES.default,
    padding: LAYOUT.spacing.lg,
    display: 'flex',
    alignItems: 'flex-start',
    gap: LAYOUT.spacing.md,
  },
  
  infoIcon: {
    fontSize: '2rem',
    flexShrink: 0,
    marginTop: LAYOUT.spacing.xs,
  },
  
  infoContent: {
    flex: 1,
  },
  
  infoTitle: commonStyles.cardTitle,
  
  infoText: commonStyles.bodyText,
};