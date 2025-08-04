/**
 * Portfolio Website Scripts
 * This file contains all JavaScript functionality for the portfolio website
 */

// Wait for the DOM to be fully loaded before executing scripts
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeNavigation();
    initializePortfolioFilters();
    initializeProjectDetails();
    initializeContactForm();
    initializeScrollEffects();
    initializeSmoothScrolling();
});

/**
 * Smooth scrolling for navigation links
 */
function initializeSmoothScrolling() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Update active navigation link on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('nav a[href^="#"]');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

/**
 * Navigation functionality
 * Handles mobile navigation toggling and active state
 */
function initializeNavigation() {
    // Get current page URL
    const currentPage = window.location.pathname.split('/').pop();
    
    // Set active class based on current page
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
    
    // Add mobile menu functionality (for future implementation)
    // This would be expanded with a hamburger menu for mobile views
}

/**
 * Portfolio filtering functionality
 * Handles filtering projects by category
 */
function initializePortfolioFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');
    
    if (!filterButtons.length) return; // Only run on pages with filter buttons
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filterValue = this.getAttribute('data-filter');
            
            // Filter projects
            projectItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

/**
 * Project details functionality
 * Handles showing and hiding project details
 */
function initializeProjectDetails() {
    const projectLinks = document.querySelectorAll('.project-details a');
    const projectSections = document.querySelectorAll('.project-details-section');
    const closeButtons = document.querySelectorAll('.close-project');
    
    if (!projectLinks.length) return; // Only run on pages with project detail links
    
    // Show project details when clicking on a project
    projectLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Hide all project detail sections
            projectSections.forEach(section => {
                section.style.display = 'none';
            });
            
            // Get the target project section ID
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            // Show the target project section
            if (targetSection) {
                targetSection.style.display = 'block';
                
                // Smoothly scroll to the project details
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Hide project details when clicking on close button
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const section = this.closest('.project-details-section');
            if (section) {
                section.style.display = 'none';
            }
        });
    });
}

/**
 * Contact form functionality
 * Handles form validation and submission
 */
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            
            // Show loading state
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.textContent;
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            
            // Send form data to FormSubmit
            fetch('https://formsubmit.co/chanodyapraveen@gmail.com', {
                method: 'POST',
                body: formData
            })
            .then(response => {
                if (response.ok) {
                    // Show success message
                    contactForm.innerHTML = `
                        <div class="success-message">
                            <h3>Thank you for your message!</h3>
                            <p>I'll get back to you as soon as possible.</p>
                        </div>
                    `;
                } else {
                    throw new Error('Form submission failed');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                submitButton.textContent = originalButtonText;
                submitButton.disabled = false;
                alert('Sorry, there was a problem sending your message. Please try again.');
            });
        });
    }
}

/**
 * Scroll effects
 * Adds animations and effects on scroll
 */
function initializeScrollEffects() {
    // Add scroll-based animations
    const scrollAnimElements = document.querySelectorAll('.work-item, .skill-item, .timeline-item, .education-item, .project-item');
    
    if (!scrollAnimElements.length) return; // Only run if relevant elements exist
    
    // Simple scroll reveal effect using Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observe each element
    scrollAnimElements.forEach(element => {
        observer.observe(element);
    });
}

/**
 * Utility functions
 */

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Only smooth scroll for actual anchors, not for action links
        if (href !== '#' && href.startsWith('#') && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});