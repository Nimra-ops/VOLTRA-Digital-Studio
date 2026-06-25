/**
 * Validation utilities for forms.
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate an email address.
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  return EMAIL_REGEX.test(email.trim());
}

/**
 * Validate contact form fields.
 * Returns an error message string or null if valid.
 * @param {{ name: string, email: string, message: string }} fields
 * @returns {string|null}
 */
function validateContactForm({ name, email, message }) {
  if (!name || !name.trim()) {
    return 'Please enter your name.';
  }
  if (!isValidEmail(email)) {
    return 'Please enter a valid email address.';
  }
  if (!message || !message.trim()) {
    return 'Please describe your project.';
  }
  return null;
}

/**
 * Validate newsletter email.
 * Returns an error message string or null if valid.
 * @param {string} email
 * @returns {string|null}
 */
function validateNewsletterEmail(email) {
  if (!isValidEmail(email)) {
    return 'Please enter a valid email address.';
  }
  return null;
}

module.exports = { isValidEmail, validateContactForm, validateNewsletterEmail };
