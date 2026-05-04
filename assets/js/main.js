/* ============================================================
   PISET NEA — PORTFOLIO JAVASCRIPT
   All interactivity: nav, theme, scroll, skills, animations
   ============================================================ */

/* ===== STICKY HEADER ===== */
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
    scrollActive();
});

/* ===== MOBILE MENU ===== */
const navToggle = document.getElementById('nav-toggle');
const navMenu   = document.getElementById('nav-menu');
const navLinks  = document.querySelectorAll('.nav__link');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show');
        // Animate hamburger icon
        const icon = navToggle.querySelector('i');
        icon.classList.toggle('bx-menu');
        icon.classList.toggle('bx-x');
    });
}

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show');
        const icon = navToggle?.querySelector('i');
        if (icon) {
            icon.classList.add('bx-menu');
            icon.classList.remove('bx-x');
        }
    });
});

/* ===== ACTIVE LINK ON SCROLL ===== */
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.scrollY;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop    = section.offsetTop - 80;
        const sectionId     = section.getAttribute('id');
        const navLink       = document.querySelector(`.nav__list a[href*="${sectionId}"]`);

        if (!navLink) return;

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink.classList.add('active-link');
        } else {
            navLink.classList.remove('active-link');
        }
    });
}

/* ===== DARK / LIGHT THEME ===== */
const themeToggle = document.getElementById('theme-toggle');
const themeIcon   = document.getElementById('theme-icon');
const body        = document.body;

// Read saved preference
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
body.classList.toggle('light-theme', savedTheme === 'light');
updateThemeIcon();

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    const current = body.classList.contains('light-theme') ? 'light' : 'dark';
    localStorage.setItem('portfolio-theme', current);
    updateThemeIcon();
});

function updateThemeIcon() {
    const isLight = body.classList.contains('light-theme');
    themeIcon.className = isLight ? 'bx bx-sun' : 'bx bx-moon';
}

/* ===== SCROLL REVEAL (custom, fallback if ScrollReveal fails) ===== */
function setupReveal() {
    const revealEls = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Stagger delay based on index within parent
                const siblings = Array.from(entry.target.parentElement.children);
                const idx      = siblings.indexOf(entry.target);
                const delay    = Math.min(idx * 90, 400);

                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
}

setupReveal();

/* ===== SKILL BARS (animate on scroll into view) ===== */
function setupSkillBars() {
    const skillCategories = document.querySelectorAll('.skills__category');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fills = entry.target.querySelectorAll('.skills__fill');
                fills.forEach(fill => {
                    const targetWidth = fill.getAttribute('data-width');
                    fill.style.width  = targetWidth + '%';
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    skillCategories.forEach(cat => observer.observe(cat));
}

setupSkillBars();

/* ===== CONTACT FORM ===== */
const submitBtn    = document.getElementById('submit-btn');
const contactForm  = document.getElementById('contact-form');
const successMsg   = document.getElementById('contact-success');

if (submitBtn) {
    submitBtn.addEventListener('click', () => {
        // Basic validation
        const name    = document.getElementById('name')?.value.trim();
        const email   = document.getElementById('email')?.value.trim();
        const message = document.getElementById('message')?.value.trim();

        if (!name || !email || !message) {
            // Shake effect on empty required fields
            [name, email, message].forEach((val, i) => {
                const inputs = contactForm.querySelectorAll('.contact__input');
                if (!val && inputs[i]) {
                    inputs[i].style.borderColor = 'var(--second-color)';
                    setTimeout(() => {
                        inputs[i].style.borderColor = '';
                    }, 2000);
                }
            });
            return;
        }

        // Show success
        submitBtn.value = 'Sending...';
        submitBtn.style.opacity = '0.7';

        setTimeout(() => {
            contactForm.querySelectorAll('.contact__input').forEach(input => {
                input.value = '';
            });
            submitBtn.value   = 'Send Message →';
            submitBtn.style.opacity = '1';

            successMsg.classList.add('show');
            setTimeout(() => successMsg.classList.remove('show'), 5000);
        }, 800);
    });
}

/* ===== SCROLL REVEAL (using ScrollReveal library if loaded) ===== */
window.addEventListener('load', () => {
    if (typeof ScrollReveal !== 'undefined') {
        const sr = ScrollReveal({
            origin:   'bottom',
            distance: '40px',
            duration: 700,
            delay:    100,
            easing:   'cubic-bezier(0.4, 0, 0.2, 1)',
            reset:    false,
        });

        sr.reveal('.home__data',        { origin: 'left',  delay: 200 });
        sr.reveal('.home__visual',      { origin: 'right', delay: 300 });
        sr.reveal('.home__social-icon', { interval: 100,   delay: 400 });
        sr.reveal('.section__header',   { delay: 100 });
        sr.reveal('.about__img-wrap',   { origin: 'left',  delay: 200 });
        sr.reveal('.about__content',    { origin: 'right', delay: 300 });
        sr.reveal('.timeline__item',    { interval: 150 });
        sr.reveal('.contact__info',     { origin: 'left',  delay: 200 });
        sr.reveal('.contact__form',     { origin: 'right', delay: 300 });
        sr.reveal('.project__card',     { interval: 100 });
        sr.reveal('.skills__category',  { interval: 100 });
    }
});

/* ===== SMOOTH SCROLL POLYFILL for older browsers ===== */
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

/* ===== TYPING EFFECT on hero role text (optional enhancement) ===== */
function typingEffect() {
    const roleEl = document.querySelector('.home__title-role');
    if (!roleEl) return;

    const originalText = roleEl.textContent;
    const roles = [
        '// Web Developer',
        '// Frontend Dev',
        '// Backend Dev',
        '// UI/UX Learner',
        '// Web Developer',
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let deleting  = false;
    let paused    = false;

    roleEl.style.borderRight = '2px solid var(--first-color)';
    roleEl.style.paddingRight = '4px';

    function type() {
        if (paused) {
            setTimeout(type, 1200);
            paused = false;
            return;
        }

        const current = roles[roleIndex];

        if (!deleting) {
            roleEl.textContent = current.slice(0, charIndex + 1);
            charIndex++;
            if (charIndex === current.length) {
                paused    = true;
                deleting  = true;
            }
        } else {
            roleEl.textContent = current.slice(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                deleting   = false;
                roleIndex  = (roleIndex + 1) % roles.length;
            }
        }

        const speed = deleting ? 50 : 90;
        setTimeout(type, speed);
    }

    // Small delay before starting
    setTimeout(type, 1500);
}

typingEffect();