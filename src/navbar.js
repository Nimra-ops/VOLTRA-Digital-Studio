/**
 * Navbar scroll behavior utilities.
 */

const SCROLL_THRESHOLD = 60;
const BACK_TO_TOP_THRESHOLD = 500;

/**
 * Determine whether the navbar should have the 'scrolled' class.
 * @param {number} scrollY
 * @returns {boolean}
 */
function shouldNavBeScrolled(scrollY) {
  return scrollY > SCROLL_THRESHOLD;
}

/**
 * Determine whether the back-to-top button should be visible.
 * @param {number} scrollY
 * @returns {boolean}
 */
function shouldShowBackToTop(scrollY) {
  return scrollY > BACK_TO_TOP_THRESHOLD;
}

/**
 * Given an array of sections (each with offsetTop and id), return the id of
 * the currently active section based on scroll position.
 * @param {{ offsetTop: number, id: string }[]} sections
 * @param {number} scrollY
 * @param {number} [offset=120]
 * @returns {string}
 */
function getActiveSection(sections, scrollY, offset = 120) {
  let current = '';
  for (const section of sections) {
    const sectionTop = section.offsetTop - offset;
    if (scrollY >= sectionTop) {
      current = section.id;
    }
  }
  return current;
}

module.exports = {
  SCROLL_THRESHOLD,
  BACK_TO_TOP_THRESHOLD,
  shouldNavBeScrolled,
  shouldShowBackToTop,
  getActiveSection,
};
