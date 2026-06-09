/**
 * Accessible Portfolio Website - JavaScript
 * Handles interactive features and accessibility enhancements
 */

// ====================================
// Mobile Menu Toggle
// ====================================

function initMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const menu = document.getElementById('nav-menu');

    if (!toggle || !menu) return;

    toggle.addEventListener('click', function () {
        const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', !isExpanded);
        menu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const links = menu.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', function () {
            toggle.setAttribute('aria-expanded', 'false');
            menu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
        if (!e.target.closest('header')) {
            toggle.setAttribute('aria-expanded', 'false');
            menu.classList.remove('active');
        }
    });
}

// ====================================
// Form Validation
// ====================================

function initFormValidation() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    // Validate on blur
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function () {
            validateField(this);
        });
    });

    // Handle form submission
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        
        let isValid = true;
        const fields = form.querySelectorAll('input[required], select[required], textarea[required]');
        
        fields.forEach(field => {
            if (!validateField(field)) {
                isValid = false;
            }
        });

        if (isValid) {
            submitForm();
        }
    });

    // Handle form reset
    form.addEventListener('reset', function () {
        clearAllErrors();
    });
}

function validateField(field) {
    const value = field.value.trim();
    const errorElement = document.getElementById(field.id + '-error');
    let error = '';

    // Check if field is required and empty
    if (field.hasAttribute('required') && !value) {
        error = 'This field is required';
    }
    // Email validation
    else if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            error = 'Please enter a valid email address';
        }
    }
    // Phone validation (if not empty)
    else if (field.type === 'tel' && value) {
        const phoneRegex = /^[\d\s+\-()]+$/;
        if (!phoneRegex.test(value)) {
            error = 'Please enter a valid phone number';
        }
    }
    // Message length validation
    else if (field.id === 'message' && value) {
        if (value.length < 10) {
            error = 'Message must be at least 10 characters';
        } else if (value.length > 2000) {
            error = 'Message must be no more than 2000 characters';
        }
    }
    // Consent checkbox
    else if (field.id === 'consent' && !field.checked) {
        error = 'You must agree to be contacted';
    }

    // Update error display
    if (errorElement) {
        if (error) {
            errorElement.textContent = error;
            field.setAttribute('aria-invalid', 'true');
            field.setAttribute('aria-describedby', field.id + '-error');
        } else {
            errorElement.textContent = '';
            field.setAttribute('aria-invalid', 'false');
            field.removeAttribute('aria-describedby');
        }
    }

    return !error;
}

function clearAllErrors() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const errors = form.querySelectorAll('.error-message');
    errors.forEach(error => {
        error.textContent = '';
    });

    const fields = form.querySelectorAll('input, select, textarea');
    fields.forEach(field => {
        field.setAttribute('aria-invalid', 'false');
        field.removeAttribute('aria-describedby');
    });
}

function submitForm() {
    const form = document.getElementById('contact-form');
    const statusElement = document.getElementById('form-status');

    if (!form || !statusElement) return;

    // Collect form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Show loading state
    statusElement.textContent = 'Sending your message...';
    statusElement.className = 'form-status';

    // Simulate form submission (in production, this would send to a server)
    setTimeout(function () {
        // Show success message
        statusElement.textContent = 'Thank you! Your message has been sent successfully. I\'ll get back to you soon.';
        statusElement.className = 'form-status success';

        // Reset form after success
        form.reset();
        clearAllErrors();

        // Scroll to status message
        statusElement.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Clear success message after 5 seconds
        setTimeout(function () {
            statusElement.textContent = '';
            statusElement.className = 'form-status';
        }, 5000);
    }, 1500);

    console.log('Form data:', data);
}

// ====================================
// FAQ Accordion
// ====================================

function initFAQAccordion() {
    const faqButtons = document.querySelectorAll('.faq-button');

    faqButtons.forEach(button => {
        button.addEventListener('click', function () {
            toggleFAQItem(this);
        });

        // Keyboard navigation: Enter and Space to toggle
        button.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFAQItem(this);
            }

            // Arrow keys for navigation
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                const nextButton = button.closest('.faq-item')?.nextElementSibling?.querySelector('.faq-button');
                if (nextButton) nextButton.focus();
            }
            if (e.key === 'ArrowUp') {
                e.preventDefault();
                const prevButton = button.closest('.faq-item')?.previousElementSibling?.querySelector('.faq-button');
                if (prevButton) prevButton.focus();
            }
        });
    });
}

function toggleFAQItem(button) {
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    const answerId = button.getAttribute('aria-controls');
    const answer = document.getElementById(answerId);

    if (!answer) return;

    // Close all other items
    document.querySelectorAll('.faq-button').forEach(btn => {
        btn.setAttribute('aria-expanded', 'false');
        const id = btn.getAttribute('aria-controls');
        const el = document.getElementById(id);
        if (el) el.hidden = true;
    });

    // Toggle current item
    if (!isExpanded) {
        button.setAttribute('aria-expanded', 'true');
        answer.hidden = false;
        answer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// ====================================
// Project Filter
// ====================================

function initProjectFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length === 0) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            const filter = this.getAttribute('data-filter');

            // Update button states
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });
            this.classList.add('active');
            this.setAttribute('aria-pressed', 'true');

            // Filter projects
            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category')?.split(' ') || [];
                const shouldShow = filter === 'all' || categories.includes(filter);
                card.style.display = shouldShow ? '' : 'none';
            });

            // Announce to screen readers
            announceToScreenReader(`Showing ${filter === 'all' ? 'all projects' : filter + ' projects'}`);
        });
    });
}

// ====================================
// Screen Reader Announcements
// ====================================

function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'sr-only';
    announcement.textContent = message;

    document.body.appendChild(announcement);

    // Remove after announcement
    setTimeout(() => {
        announcement.remove();
    }, 1000);
}

// ====================================
// Keyboard Navigation Enhancement
// ====================================

function enhanceKeyboardNavigation() {
    // Implement custom focus management
    document.addEventListener('keydown', function (e) {
        // Escape key to close mobile menu
        if (e.key === 'Escape') {
            const toggle = document.querySelector('.mobile-menu-toggle');
            const menu = document.getElementById('nav-menu');
            if (toggle && menu && menu.classList.contains('active')) {
                toggle.setAttribute('aria-expanded', 'false');
                menu.classList.remove('active');
                toggle.focus();
            }
        }
    });
}

// ====================================
// Smooth Scroll for Anchor Links
// ====================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });

                // Set focus after scroll
                setTimeout(() => {
                    if (target.tabIndex === -1) {
                        target.tabIndex = -1;
                    }
                    target.focus();
                }, 500);
            }
        });
    });
}

// ====================================
// Detect Dark Mode Preference
// ====================================

function detectDarkMode() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // User prefers dark mode
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    // Listen for changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    });
}

// ====================================
// Initialization
// ====================================

function init() {
    // Initialize all features
    initMobileMenu();
    initFormValidation();
    initFAQAccordion();
    initProjectFilter();
    enhanceKeyboardNavigation();
    initSmoothScroll();
    detectDarkMode();

    console.log('Portfolio website initialized');
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ====================================
// Utility Functions
// ====================================

/**
 * Check if element is in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Debounce function for performance
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function for performance
 */
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => {
                inThrottle = false;
            }, limit);
        }
    };
}
