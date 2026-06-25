/**
 * Toast notification logic.
 */

const TOAST_DURATION = 3500;

/**
 * Show a toast notification. Adds 'show' class and removes it after the
 * configured duration.
 * @param {HTMLElement} toastEl - The toast container element.
 * @param {HTMLElement} toastTextEl - The element whose textContent is set.
 * @param {string} message - The message to display.
 * @param {number} [duration=3500] - Duration in ms before auto-hide.
 * @returns {number} The timeout ID (for clearing in tests).
 */
function showToast(toastEl, toastTextEl, message, duration = TOAST_DURATION) {
  toastTextEl.textContent = message;
  toastEl.classList.add('show');
  return setTimeout(() => toastEl.classList.remove('show'), duration);
}

module.exports = { showToast, TOAST_DURATION };
