// Register GSAP ScrollTrigger Plugin
gsap.registerPlugin(ScrollTrigger);

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(26, 26, 26, 0.98)';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(26, 26, 26, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Smooth scroll for navigation links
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

// GSAP Scroll-Up Animations
// Hero section animation
gsap.from('.hero-content', {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
        trigger: '.hero',
        start: 'top bottom',
        end: 'top center',
        toggleActions: 'play none none reverse'
    }
});

// About section animation
gsap.from('.about-content', {
    y: 80,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
        trigger: '.about',
        start: 'top bottom',
        end: 'top center',
        toggleActions: 'play none none reverse'
    }
});

// Section headers animation
gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: header,
            start: 'top bottom',
            end: 'top center',
            toggleActions: 'play none none reverse'
        }
    });
});

// Menu items animation
gsap.utils.toArray('.menu-item').forEach((item, index) => {
    gsap.from(item, {
        y: 80,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.1,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'top center',
            toggleActions: 'play none none reverse'
        }
    });
});

// Gallery items animation
gsap.utils.toArray('.gallery-item').forEach((item, index) => {
    gsap.from(item, {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.1,
        ease: 'back.out(1.7)',
        scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'top center',
            toggleActions: 'play none none reverse'
        }
    });
});

// Stats animation
gsap.utils.toArray('.stat-item').forEach((stat, index) => {
    gsap.from(stat, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.2,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.stats',
            start: 'top bottom',
            end: 'top center',
            toggleActions: 'play none none reverse'
        }
    });
});

// Contact section animation
gsap.from('.contact-content', {
    y: 80,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
        trigger: '.contact',
        start: 'top bottom',
        end: 'top center',
        toggleActions: 'play none none reverse'
    }
});

// Footer animation
gsap.from('.footer-content', {
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: 'power2.out',
    scrollTrigger: {
        trigger: '.footer',
        start: 'top bottom',
        end: 'top center',
        toggleActions: 'play none none reverse'
    }
});

// Form submission handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
}

// CTA button handler
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        const contactSection = document.querySelector('#contact');
        contactSection.scrollIntoView({ behavior: 'smooth' });
    });
}

