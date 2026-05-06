/**
 * LEVERIDGE - Main JavaScript
 * Handles: Mobile Navigation, Scroll Animations, & Hero Carousel
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. SELECTIONS ---
    const toggleBtn = document.querySelector('.mobile-nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelector('.nav-links');
    const navIcon = document.querySelector('.nav-icon');
    const header = document.querySelector('.header');
    const body = document.body;

    // --- 2. MOBILE NAV TOGGLE LOGIC ---
    // Updated to target .main-nav for the full-screen mobile overlay
    if (toggleBtn && mainNav) {
        toggleBtn.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('active');

            // Update Icon based on state
            if (isOpen) {
                if (navIcon) navIcon.setAttribute('data-lucide', 'x');
                body.style.overflow = 'hidden';
            } else {
                if (navIcon) navIcon.setAttribute('data-lucide', 'menu');
                body.style.overflow = 'auto';
            }

            // Re-render Lucide icons
            if (window.lucide) lucide.createIcons();
        });
    }

    // Close menu when a navigation link is clicked
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                if (navIcon) navIcon.setAttribute('data-lucide', 'menu');
                body.style.overflow = 'auto';
                if (window.lucide) lucide.createIcons();
            }
        });
    });

    // --- 3. HEADER SCROLL EFFECT ---
    const handleScroll = () => {
        if (window.scrollY > 40) {
            header.style.background = 'rgba(246, 241, 231, 0.95)';
            header.style.boxShadow = '0 10px 30px rgba(31, 53, 40, 0.08)';
            header.style.padding = '12px 0';
        } else {
            header.style.background = 'rgba(246, 241, 231, 0.85)';
            header.style.boxShadow = 'none';
            header.style.padding = '16px 0';
        }
    };

    window.addEventListener('scroll', handleScroll);

    // --- 4. HERO CAROUSEL LOGIC ---
    const slides = document.querySelectorAll('.carousel-slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        const slideInterval = 6000; // 6 seconds for a premium feel

        const nextSlide = () => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        };

        // Initialize Carousel
        setInterval(nextSlide, slideInterval);
    }

    // --- 5. SCROLL REVEAL ANIMATION (INTERSECTION OBSERVER) ---
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -60px 0px"
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // If the revealed element is a card grid, stagger the children
                const cards = entry.target.querySelectorAll('.glass-card, .methodology-card');
                if (cards.length > 0) {
                    cards.forEach((card, index) => {
                        card.style.animationDelay = `${index * 0.15}s`;
                    });
                }

                // Unobserve once animation is triggered
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => revealObserver.observe(el));

    // --- 6. INITIALIZE ICONS ---
    if (window.lucide) {
        lucide.createIcons();
    }
});