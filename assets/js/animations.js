/* =============================================================
   animations.js — Scroll Reveal + Micro-interactions
   Link AFTER script.js:
   <script src="./assets/js/animations.js"></script>
   ============================================================= */

'use strict';

// ─────────────────────────────────────────────────────────────
// 1. SCROLL REVEAL — add .reveal to elements, observer fires .is-visible
// ─────────────────────────────────────────────────────────────

function initScrollReveal() {
  // Elements to reveal on scroll
  const revealSelectors = [
    '.about-text p',
    '.service-item',
    '.timeline-item',
    '.certificate-card',
    '.project-item',
    '.contact-form',
    '.mapbox',
    '.cv-section',
    '.social-item',
    '.contact-item',
  ];

  const allReveal = document.querySelectorAll(revealSelectors.join(', '));
  allReveal.forEach(el => {
    // Never add reveal to anything inside the case study overlay
    if (!el.closest('.case-study-overlay') && !el.closest('#csModalInner')) {
      el.classList.add('reveal');
    }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // fire once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  });

  allReveal.forEach(el => observer.observe(el));
}


// ─────────────────────────────────────────────────────────────
// 2. TYPEWRITER for the job title in sidebar
// ─────────────────────────────────────────────────────────────

function initTypewriter() {
  const titleEl = document.querySelector('.info-content .title');
  if (!titleEl) return;

  const roles = [
    'FullStack Developer',
    'Problem Solver',
    'DSA Enthusiast',
    'UI/UX Explorer',
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isPaused = false;

  function type() {
    const current = roles[roleIndex];

    if (isPaused) {
      isPaused = false;
      setTimeout(type, 1200);
      return;
    }

    if (!isDeleting) {
      titleEl.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        isPaused = true;
        isDeleting = true;
      }
    } else {
      titleEl.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }

    const speed = isDeleting ? 55 : 95;
    setTimeout(type, isPaused ? 1500 : speed);
  }

  // slight delay so page load feels clean
  setTimeout(type, 1000);
}


// ─────────────────────────────────────────────────────────────
// 3. CURSOR GLOW — soft amber glow that follows the mouse
// ─────────────────────────────────────────────────────────────

function initCursorGlow() {
  // Only on non-touch devices
  if (window.matchMedia('(hover: none)').matches) return;

  const glow = document.createElement('div');
  glow.id = 'cursor-glow';
  glow.style.cssText = `
    position: fixed;
    width: 320px;
    height: 320px;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    background: radial-gradient(circle, rgba(255,179,71,0.07) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: opacity 0.4s ease;
    opacity: 0;
  `;
  document.body.appendChild(glow);

  let mx = 0, my = 0;
  let cx = 0, cy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    glow.style.opacity = '1';
  });

  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
  });

  // Smooth follow with lerp
  function loop() {
    cx += (mx - cx) * 0.1;
    cy += (my - cy) * 0.1;
    glow.style.left = cx + 'px';
    glow.style.top  = cy + 'px';
    requestAnimationFrame(loop);
  }
  loop();
}


// ─────────────────────────────────────────────────────────────
// 4. NAVBAR — active link ripple click effect
// ─────────────────────────────────────────────────────────────

function initNavRipple() {
  document.querySelectorAll('.navbar-link').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
        background: rgba(255, 179, 71, 0.2);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleAnim 0.5s ease-out forwards;
        pointer-events: none;
      `;

      // Ensure button is positioned
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 550);
    });
  });

  // Inject keyframe once
  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
      @keyframes rippleAnim {
        to { transform: scale(2.5); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}


// ─────────────────────────────────────────────────────────────
// 5. COUNTER ANIMATION — animate numbers when visible
//    Add data-count="9.05" to any element to animate it
// ─────────────────────────────────────────────────────────────

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const isFloat = el.dataset.count.includes('.');
      const duration = 1400;
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = eased * target;
        el.textContent = isFloat ? value.toFixed(2) : Math.floor(value);
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}


// ─────────────────────────────────────────────────────────────
// 6. TILT EFFECT — subtle 3D tilt on service & project cards
// ─────────────────────────────────────────────────────────────

function initTilt() {
  if (window.matchMedia('(hover: none)').matches) return;

  const tiltEls = document.querySelectorAll('.service-item, .certificate-card');
  // filter out anything inside overlay
  const safeTiltEls = Array.from(tiltEls).filter(el => !el.closest('.case-study-overlay'));

  safeTiltEls.forEach(el => {
    el.addEventListener('mousemove', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -6;
      const rotY = ((x - cx) / cx) * 6;

      this.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
      this.style.transition = 'transform 0.1s ease';
    });

    el.addEventListener('mouseleave', function () {
      this.style.transform = '';
      this.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
    });
  });
}


// ─────────────────────────────────────────────────────────────
// 7. PAGE SWITCH — re-trigger reveals when switching tabs
// ─────────────────────────────────────────────────────────────

function initPageSwitchReveal() {
  document.querySelectorAll('[data-nav-link]').forEach(link => {
    link.addEventListener('click', () => {
      // Small delay so the new article gets .active first
      setTimeout(() => {
        const activeArticle = document.querySelector('article.active');
        if (!activeArticle) return;

        // Re-observe hidden reveals inside newly active article
        activeArticle.querySelectorAll('.reveal:not(.is-visible)').forEach(el => {
          el.classList.add('is-visible');
        });
      }, 80);
    });
  });
}


// ─────────────────────────────────────────────────────────────
// INIT ALL
// ─────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initTypewriter();
  initCursorGlow();
  initNavRipple();
  initCounters();
  initTilt();
  initPageSwitchReveal();
});