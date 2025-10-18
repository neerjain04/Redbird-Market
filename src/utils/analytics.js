// analytics.js
// Helper functions for tracking custom events in Google Analytics

import { analytics, logEvent } from '../services/firebase';

/**
 * Log a custom event to Google Analytics
 * @param {string} eventName - Name of the event
 * @param {object} eventParams - Additional parameters for the event
 */
export const trackEvent = (eventName, eventParams = {}) => {
  if (analytics) {
    logEvent(analytics, eventName, eventParams);
  }
};

// User Actions
export const trackSignUp = (method = 'email') => {
  trackEvent('sign_up', { method });
};

export const trackLogin = (method = 'email') => {
  trackEvent('login', { method });
};

export const trackLogout = () => {
  trackEvent('logout');
};

// Listing Actions
export const trackViewListing = (listingId, listingTitle, category) => {
  trackEvent('view_item', {
    item_id: listingId,
    item_name: listingTitle,
    item_category: category
  });
};

export const trackAddListing = (category, price) => {
  trackEvent('add_listing', {
    category,
    value: price
  });
};

export const trackEditListing = (listingId) => {
  trackEvent('edit_listing', {
    item_id: listingId
  });
};

export const trackDeleteListing = (listingId) => {
  trackEvent('delete_listing', {
    item_id: listingId
  });
};

// Market Actions
export const trackSearch = (searchTerm, filters = {}) => {
  trackEvent('search', {
    search_term: searchTerm,
    ...filters
  });
};

export const trackViewMarket = (filters = {}) => {
  trackEvent('view_market', filters);
};

// Purchase Actions
export const trackBeginCheckout = (listingId, listingTitle, price) => {
  trackEvent('begin_checkout', {
    item_id: listingId,
    item_name: listingTitle,
    value: price,
    currency: 'USD'
  });
};

export const trackPurchase = (transactionId, listingId, listingTitle, price) => {
  trackEvent('purchase', {
    transaction_id: transactionId,
    item_id: listingId,
    item_name: listingTitle,
    value: price,
    currency: 'USD'
  });
};

// Messaging Actions
export const trackSendMessage = (recipientId) => {
  trackEvent('send_message', {
    recipient_id: recipientId
  });
};

export const trackViewMessages = () => {
  trackEvent('view_messages');
};

// Profile Actions
export const trackViewProfile = (userId) => {
  trackEvent('view_profile', {
    user_id: userId
  });
};

export const trackEditProfile = () => {
  trackEvent('edit_profile');
};

export const trackBeccomeSeller = () => {
  trackEvent('become_seller');
};

// Notification Actions
export const trackViewNotifications = () => {
  trackEvent('view_notifications');
};

export const trackScheduleMeeting = (listingId) => {
  trackEvent('schedule_meeting', {
    item_id: listingId
  });
};

// Help & Support
export const trackReportIssue = (category) => {
  trackEvent('report_issue', {
    issue_category: category
  });
};

export const trackViewHelp = (page) => {
  trackEvent('view_help', {
    help_page: page
  });
};

// Engagement
export const trackShare = (contentType, contentId) => {
  trackEvent('share', {
    content_type: contentType,
    item_id: contentId
  });
};

export const trackFilter = (filterType, filterValue) => {
  trackEvent('filter', {
    filter_type: filterType,
    filter_value: filterValue
  });
};
