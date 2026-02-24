// ===================================
// Mobile Navigation Toggle
// ===================================
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const body = document.body;

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    body.classList.toggle('menu-open');
});

// Close menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        body.classList.remove('menu-open');
    });
});

// ===================================
// Navbar Scroll Effect
// ===================================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===================================
// Smooth Scroll for Safari
// ===================================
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

// ===================================
// Projects Slider
// ===================================
const projectSlides = document.querySelectorAll('.project-slide');
const projectDots = document.querySelectorAll('.project-dot');

let currentProject = 0;
const totalProjects = projectSlides.length;

function showProject(index) {
    // Wrap around
    if (index >= totalProjects) index = 0;
    if (index < 0) index = totalProjects - 1;

    currentProject = index;

    // Update slides
    projectSlides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });

    // Update all dots (both desktop and mobile)
    projectDots.forEach((dot) => {
        const dotIndex = parseInt(dot.getAttribute('data-index'));
        dot.classList.remove('active');
        if (dotIndex === index) {
            dot.classList.add('active');
        }
    });
}

// Arrow navigation - use event delegation for all prev/next buttons
document.addEventListener('click', (e) => {
    const prevBtn = e.target.closest('.projects-nav--prev, .projects-nav--prev-mobile');
    const nextBtn = e.target.closest('.projects-nav--next, .projects-nav--next-mobile');

    if (prevBtn) {
        e.preventDefault();
        showProject(currentProject - 1);
    }
    if (nextBtn) {
        e.preventDefault();
        showProject(currentProject + 1);
    }
});

// Dot navigation
projectDots.forEach((dot) => {
    dot.addEventListener('click', () => {
        const index = parseInt(dot.getAttribute('data-index'));
        showProject(index);
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    const projectsSection = document.querySelector('.projects');
    const rect = projectsSection.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

    if (isVisible) {
        if (e.key === 'ArrowLeft') {
            showProject(currentProject - 1);
        } else if (e.key === 'ArrowRight') {
            showProject(currentProject + 1);
        }
    }
});

// Touch swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

const projectsTrack = document.querySelector('.projects-track');

if (projectsTrack) {
    projectsTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    projectsTrack.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
}

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next
            showProject(currentProject + 1);
        } else {
            // Swipe right - prev
            showProject(currentProject - 1);
        }
    }
}

// ===================================
// Testimonials Slider
// ===================================
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
const testimonialDots = document.querySelectorAll('.testimonial-dot');

let currentTestimonial = 0;
const totalTestimonials = testimonialSlides.length;

function showTestimonial(index) {
    // Wrap around
    if (index >= totalTestimonials) index = 0;
    if (index < 0) index = totalTestimonials - 1;

    currentTestimonial = index;

    // Update slides
    testimonialSlides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });

    // Update dots
    testimonialDots.forEach((dot) => {
        const dotIndex = parseInt(dot.getAttribute('data-index'));
        dot.classList.remove('active');
        if (dotIndex === index) {
            dot.classList.add('active');
        }
    });
}

// Arrow navigation for testimonials
document.addEventListener('click', (e) => {
    const prevBtn = e.target.closest('.testimonials-nav--prev');
    const nextBtn = e.target.closest('.testimonials-nav--next');

    if (prevBtn) {
        e.preventDefault();
        showTestimonial(currentTestimonial - 1);
    }
    if (nextBtn) {
        e.preventDefault();
        showTestimonial(currentTestimonial + 1);
    }
});

// Dot navigation for testimonials
testimonialDots.forEach((dot) => {
    dot.addEventListener('click', () => {
        const index = parseInt(dot.getAttribute('data-index'));
        showTestimonial(index);
    });
});

// Touch swipe for testimonials
const testimonialsTrack = document.querySelector('.testimonials-track');

if (testimonialsTrack) {
    let testimonialTouchStartX = 0;

    testimonialsTrack.addEventListener('touchstart', (e) => {
        testimonialTouchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    testimonialsTrack.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].screenX;
        const diff = testimonialTouchStartX - touchEndX;
        const swipeThreshold = 50;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                showTestimonial(currentTestimonial + 1);
            } else {
                showTestimonial(currentTestimonial - 1);
            }
        }
    }, { passive: true });
}
