/* ══════════════════════════════════════════════════════════
   VOLTRA Shared JavaScript Utilities
   Consolidated from repeated patterns across the codebase.
   ══════════════════════════════════════════════════════════ */

/**
 * Validates an email address against a standard pattern.
 * Previously duplicated in contactForm and newsletterForm handlers.
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Creates an IntersectionObserver that triggers a callback once per element.
 * Previously duplicated for scroll-reveal and counter animations.
 * @param {NodeList|Element[]} elements - Elements to observe
 * @param {function(Element): void} onIntersect - Callback when element enters viewport
 * @param {object} [options] - IntersectionObserver options
 */
function observeOnce(elements, onIntersect, options = {}) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                onIntersect(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, options);

    elements.forEach(el => observer.observe(el));
    return observer;
}

/**
 * Toggles a CSS class on an element based on a scroll threshold.
 * Previously duplicated for navbar.scrolled and backToTop.visible.
 * @param {Element} element - Target element
 * @param {string} className - Class to toggle
 * @param {number} threshold - Scroll position (px) at which to add the class
 */
function scrollClassToggle(element, className, threshold) {
    if (window.scrollY > threshold) {
        element.classList.add(className);
    } else {
        element.classList.remove(className);
    }
}

/**
 * Calculates normalized mouse position relative to an element's bounds.
 * Previously duplicated in hero parallax and hero card tilt handlers.
 * Returns values in range [-0.5, 0.5] for both axes.
 * @param {MouseEvent} event
 * @param {Element} element
 * @returns {{x: number, y: number}}
 */
function getRelativeMousePos(event, element) {
    const rect = element.getBoundingClientRect();
    return {
        x: (event.clientX - rect.left) / rect.width - 0.5,
        y: (event.clientY - rect.top) / rect.height - 0.5
    };
}

/**
 * Handles form submission with validation and toast feedback.
 * Previously duplicated between contactForm and newsletterForm.
 * @param {string} formId - The form element ID
 * @param {Array<{field: string|null, validate: function(HTMLFormElement): boolean, message: string}>} validations
 * @param {string} successMessage - Message shown on successful submission
 */
function handleFormSubmit(formId, validations, successMessage) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        for (const rule of validations) {
            if (!rule.validate(form)) {
                showToast(rule.message);
                return;
            }
        }
        showToast(successMessage);
        form.reset();
    });
}

/**
 * Shows a toast notification.
 * @param {string} message
 */
function showToast(message) {
    const toast = document.getElementById('customToast');
    const toastText = document.getElementById('toastText');
    toastText.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
}
