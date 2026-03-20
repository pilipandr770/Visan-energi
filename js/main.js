/* ============================
   main.js — VISAN ENERGY
   ============================ */

'use strict';

// ── Preloader ──────────────────────────────────────────
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => preloader.classList.add('hidden'), 600);
});

// ── Smooth scroll ──────────────────────────────────────
function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const offset = 80;
    const y = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: y, behavior: 'smooth' });
}

// ── Header on scroll ───────────────────────────────────
const header = document.getElementById('header');
function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// ── Active nav highlight ────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
function updateActiveNav() {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) {
            link.classList.toggle('active', scrollY >= top && scrollY < top + height);
        }
    });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

// ── Mobile burger menu ─────────────────────────────────
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    nav.classList.toggle('open');
});
nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
        burger.classList.remove('open');
        nav.classList.remove('open');
    });
});

// ── Floating Particles ─────────────────────────────────
(function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    const count = 40;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 3 + 1;
        p.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${Math.random() * 100}%;
            animation-duration: ${Math.random() * 15 + 10}s;
            animation-delay: ${Math.random() * 10}s;
            --drift: ${(Math.random() - 0.5) * 200}px;
            opacity: 0;
        `;
        container.appendChild(p);
    }
})();

// ── Counter animation ──────────────────────────────────
function animateCounter(el, target, duration = 1500) {
    let start = null;
    const startVal = 0;
    function step(timestamp) {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(startVal + (target - startVal) * eased);
        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

// ── Intersection Observer ──────────────────────────────
const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el = entry.target;

        // Animate param cards with stagger
        if (el.classList.contains('param-card')) {
            const delay = parseInt(el.dataset.delay || 0);
            setTimeout(() => {
                el.classList.add('visible');
                // Animate numbers inside param cards
                el.querySelectorAll('[data-target]').forEach(num => {
                    animateCounter(num, parseInt(num.dataset.target));
                });
            }, delay);
        }

        // Animate step cards
        if (el.classList.contains('step')) {
            const index = parseInt(el.dataset.step || 1);
            setTimeout(() => el.classList.add('visible'), (index - 1) * 150);
        }

        io.unobserve(el);
    });
}, { threshold: 0.15 });

document.querySelectorAll('.param-card, .step').forEach(el => io.observe(el));

// ── Hero counter animation (triggered once visible) ────
const heroNums = document.querySelectorAll('.hero-stats [data-target]');
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            heroNums.forEach(el => animateCounter(el, parseInt(el.dataset.target), 1200));
            heroObserver.disconnect();
        }
    });
}, { threshold: 0.5 });
const heroStats = document.querySelector('.hero-stats');
if (heroStats) heroObserver.observe(heroStats);

// ── Contact Form ───────────────────────────────────────
function handleSubmit(e) {
    e.preventDefault();
    const form = document.getElementById('contactForm');
    const btn = form.querySelector('button[type="submit"]');
    const success = document.getElementById('formSuccess');

    btn.disabled = true;
    btn.innerHTML = '<span>Отправляется...</span>';

    // Simulate async send (replace with real endpoint as needed)
    setTimeout(() => {
        form.reset();
        btn.disabled = false;
        btn.innerHTML = '<span>Отправить сообщение</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
        success.classList.add('show');
        setTimeout(() => success.classList.remove('show'), 5000);
    }, 1200);
}

// ── Smooth anchor links in nav ─────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const id = a.getAttribute('href').slice(1);
        if (!id) return;
        const target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        scrollToSection(id);
    });
});
