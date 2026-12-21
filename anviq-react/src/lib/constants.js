/** Shared links and settings */
export const SIGNUP_URL = 'https://dev.arogyalabs.ai/signup?trial=true';

/** Same email check for every form */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Page → product theme (only the primary colour changes). Every other page uses "hero" (Rose Red). */
export const PRODUCT_THEME = {
  '/scribe': 'product-d', // Teal (secondary flips to Red)
  '/radiology': 'product-c', // Orchid
  '/rx': 'product-b', // Orange
};

export const openSignupTab = () => window.open(SIGNUP_URL, '_blank', 'noopener,noreferrer');
