// ===================================
// Intersection Observer for Scroll Animations
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100); // Stagger animations
        }
    });
}, observerOptions);

// Observe all animatable elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.brand-story-content, .brand-story-visual, ' +
        '.timeline-item, .product-card, .benefit-card, ' +
        '.testimonial-card'
    );
    
    animatedElements.forEach(el => observer.observe(el));
});

// ===================================
// Navigation Scroll Effect
// ===================================

const nav = document.querySelector('.nav');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    lastScrollY = window.scrollY;
});

// ===================================
// Smooth Scroll for Navigation Links
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const navHeight = nav.offsetHeight;
            const targetPosition = target.offsetTop - navHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Mobile Navigation Toggle
// ===================================

const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        
        // Toggle aria-expanded
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !isExpanded);
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
    }
});

// ===================================
// Timeline Scroll Progress Indicator
// ===================================

const timelineItems = document.querySelectorAll('.timeline-item');

window.addEventListener('scroll', () => {
    timelineItems.forEach((item) => {
        const rect = item.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // Calculate progress (0 to 1)
        const progress = Math.max(0, Math.min(1, 
            1 - (rect.top - windowHeight * 0.7) / (windowHeight * 0.3)
        ));
        
        // Apply subtle scale effect based on scroll progress
        if (progress > 0 && progress < 1) {
            const scale = 0.95 + (progress * 0.05);
            item.style.transform = `scale(${scale})`;
        }
    });
});

// ===================================
// Testimonials Auto-rotation (Optional)
// ===================================

const testimonialCards = document.querySelectorAll('.testimonial-card');
let currentTestimonial = 0;

function rotateTestimonials() {
    // Simple highlight effect - can be customized
    testimonialCards.forEach((card, index) => {
        if (index === currentTestimonial) {
            card.style.transform = 'scale(1.02)';
            card.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.15)';
        } else {
            card.style.transform = 'scale(1)';
            card.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.08)';
        }
    });
    
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
}

// Auto-rotate every 5 seconds (optional - can be disabled)
if (testimonialCards.length > 0) {
    setInterval(rotateTestimonials, 5000);
}

// ===================================
// Parallax Effect for Hero Background
// ===================================

const heroBackground = document.querySelector('.hero-background');

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (heroBackground && scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroBackground.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// ===================================
// Lazy Loading for Future Images
// ===================================

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
        }
    });
});

// Observe all images with data-src attribute
document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ===================================
// Add Keyboard Navigation Support
// ===================================

document.addEventListener('keydown', (e) => {
    // ESC to close mobile menu
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
    }
});

// ===================================
// Console Welcome Message
// ===================================

console.log('%c Re:dam 🌿', 'font-size: 24px; font-weight: bold; color: #9b87f5;');
console.log('%c 흐트러진 리듬을 다시 담다', 'font-size: 14px; color: #666;');
console.log('%c 한의학 기반의 루틴 회복 솔루션', 'font-size: 12px; color: #999;');

// ===================================
// Performance Monitoring (Optional)
// ===================================

if ('PerformanceObserver' in window) {
    const perfObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            if (entry.entryType === 'largest-contentful-paint') {
                console.log('LCP:', entry.startTime);
            }
        }
    });
    
    perfObserver.observe({ entryTypes: ['largest-contentful-paint'] });
}

// ===================================
// Scroll to Top on Page Reload
// ===================================

window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
});

// Initialize smooth scrolling to top on load
window.addEventListener('load', () => {
    setTimeout(() => {
        window.scrollTo({
            top: 0,
            behavior: 'auto'
        });
    }, 100);
});
