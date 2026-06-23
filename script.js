/* Sushmanth Katamreddy — Portfolio
   Mobile menu, scroll reveal, 3D tilts, parallax, cursor follower */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // --- Mobile menu ---
  const menuBtn = document.querySelector('.nav__menu-btn');
  const menu = document.querySelector('.nav__links');
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', () => {
      menu.classList.toggle('is-open');
      menuBtn.textContent = menu.classList.contains('is-open') ? 'Close' : 'Menu';
    });
    menu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        if (menu.classList.contains('is-open')) {
          menu.classList.remove('is-open');
          menuBtn.textContent = 'Menu';
        }
      });
    });
  }

  // --- Scroll reveal ---
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
  }

  // --- 3D mouse-tracking tilt on cards ---
  if (hasHover && !prefersReducedMotion) {
    const tiltCards = document.querySelectorAll('.stat-card, .work-card, .ux-card, .cap-card');
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        // Subtle 3D tilt — max 4 degrees
        const rotateY = ((x - centerX) / centerX) * 3.5;
        const rotateX = -((y - centerY) / centerY) * 3.5;
        card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // --- Cursor follower ---
  if (hasHover && !prefersReducedMotion) {
    const follower = document.createElement('div');
    follower.className = 'cursor-follower';
    document.body.appendChild(follower);

    let mouseX = 0, mouseY = 0, currentX = 0, currentY = 0;
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    // Smooth follow with lerp
    function animate() {
      currentX += (mouseX - currentX) * 0.15;
      currentY += (mouseY - currentY) * 0.15;
      follower.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animate);
    }
    animate();

    // Show on dark sections only
    const darkSections = document.querySelectorAll('.hero, .section--dark, .quote-band, .clients-wall, .contact, .case-hero-v2, .case-section--dark, .about-hero, .case-nav, .bottom-footer');
    if ('IntersectionObserver' in window) {
      const visibleDarkSections = new Set();
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            visibleDarkSections.add(entry.target);
          } else {
            visibleDarkSections.delete(entry.target);
          }
        });
        if (visibleDarkSections.size > 0) {
          follower.classList.add('is-visible');
        } else {
          follower.classList.remove('is-visible');
        }
      }, { threshold: 0.1 });
      darkSections.forEach(s => obs.observe(s));
    }

    // Enlarge cursor on links and buttons
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', () => follower.classList.add('is-large'));
      el.addEventListener('mouseleave', () => follower.classList.remove('is-large'));
    });
  }

  // --- Hero 3D mouse-tracked perspective (v10) ---
  // Replaces the old scroll-parallax. Layers live at different translateZ depths,
  // mouse position rotates the stage to create a 3D camera-look effect.
  if (hasHover && !prefersReducedMotion) {
    const hero = document.querySelector('.hero');
    const stage = document.querySelector('.hero__3d-stage');

    if (hero && stage) {
      let targetRotX = 0, targetRotY = 0;
      let currentRotX = 0, currentRotY = 0;
      let rafActive = false;

      function smoothRotate() {
        // Lerp toward target for smooth follow
        currentRotX += (targetRotX - currentRotX) * 0.08;
        currentRotY += (targetRotY - currentRotY) * 0.08;
        stage.style.transform = `rotateX(${currentRotX}deg) rotateY(${currentRotY}deg)`;

        // Keep animating until close enough to target
        if (Math.abs(targetRotX - currentRotX) > 0.01 || Math.abs(targetRotY - currentRotY) > 0.01) {
          requestAnimationFrame(smoothRotate);
        } else {
          rafActive = false;
        }
      }

      function startRaf() {
        if (!rafActive) {
          rafActive = true;
          requestAnimationFrame(smoothRotate);
        }
      }

      hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;   // -0.5 to 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        // Max ±6° rotation — subtle but felt
        targetRotY = x * 12;
        targetRotX = -y * 8;
        startRaf();
      });

      hero.addEventListener('mouseleave', () => {
        targetRotX = 0;
        targetRotY = 0;
        startRaf();
      });
    }
  }

  // --- Capability pill-row toggle ---
  document.querySelectorAll('.cap-row').forEach(row => {
    row.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') return;
      row.classList.toggle('is-open');
    });
  });

  // --- Filter tabs — actual filtering, not just visual ---
  const filters = document.querySelectorAll('.work-filter');
  const allCards = document.querySelectorAll('.work-card[data-categories], .featured-project[data-categories]');
  filters.forEach(f => {
    f.addEventListener('click', () => {
      // Visual: toggle active state
      filters.forEach(other => other.classList.remove('is-active'));
      f.classList.add('is-active');

      // Filter cards
      const filter = f.dataset.filter;
      allCards.forEach(card => {
        const cats = (card.dataset.categories || '').split(' ');
        const matches = filter === 'all' || cats.includes(filter);
        if (matches) {
          card.style.display = '';
          // Re-trigger reveal animation
          card.classList.remove('is-visible');
          requestAnimationFrame(() => card.classList.add('is-visible'));
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --- Back to top smooth scroll ---
  document.querySelectorAll('[data-scroll-top]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // --- Footer year ---
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
