/**
 * Scroll-reveal observer configuration.
 */

const REVEAL_OPTIONS = {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px',
};

const COUNTER_OPTIONS = {
  threshold: 0.5,
};

/**
 * Create an IntersectionObserver callback that adds a CSS class when an element
 * enters the viewport and then unobserves it.
 * @param {string} className - The class to add (e.g. 'visible').
 * @returns {(entries: IntersectionObserverEntry[], observer: IntersectionObserver) => void}
 */
function createRevealCallback(className) {
  return (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add(className);
        observer.unobserve(entry.target);
      }
    });
  };
}

module.exports = { REVEAL_OPTIONS, COUNTER_OPTIONS, createRevealCallback };
