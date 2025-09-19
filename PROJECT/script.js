// Library Management System JavaScript

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Library Management System loaded successfully');

    // Initialize components
    initSearch();
    initContactForm();
    initSmoothScrolling();
});

// Search functionality
function initSearch() {
    const searchForm = document.querySelector('.search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchInput = this.querySelector('.search-input');
            const searchOption = this.querySelector('.search-options');

            if (searchInput.value.trim() !== '') {
                alert(`Searching for: "${searchInput.value}" in ${searchOption.value}`);
                // In a real application, this would submit the search to a server
                searchInput.value = '';
            }
        });
    }
}

// Contact form handling
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Simple CAPTCHA validation
            const captchaInput = this.querySelector('input[type="text"]');
            if (captchaInput.value !== '7') {
                alert('Please enter the correct CAPTCHA answer (7)');
                return;
            }

            // Form validation
            const nameInput = this.querySelector('input[type="text"]');
            const emailInput = this.querySelector('input[type="email"]');
            const subjectInput = this.querySelectorAll('input[type="text"]')[1];
            const messageInput = this.querySelector('textarea');

            if (nameInput.value.trim() === '' ||
                emailInput.value.trim() === '' ||
                subjectInput.value.trim() === '' ||
                messageInput.value.trim() === '') {
                alert('Please fill in all fields');
                return;
            }

            // If all validations pass
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Additional functionality can be added as needed