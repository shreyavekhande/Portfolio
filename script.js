/* ==========================================================================
   Shreya Vekhande | Portfolio scripts
   ========================================================================== */

(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header state + back-to-top visibility ---------- */
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');

  const handleScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    backToTop.classList.toggle('is-visible', y > 640);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  /* ---------- Mobile navigation ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  const setMenu = (open) => {
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    navLinks.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  navToggle.addEventListener('click', () => {
    setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      setMenu(false);
      navToggle.focus();
    }
  });

  /* ---------- Active navigation highlighting ---------- */
  const navAnchors = Array.from(navLinks.querySelectorAll('a[href^="#"]'))
    .filter((a) => a.getAttribute('href').length > 1);

  const linkFor = (id) => navAnchors.find((a) => a.getAttribute('href') === `#${id}`);

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navAnchors.forEach((a) => a.classList.remove('is-active'));
        const link = linkFor(entry.target.id);
        if (link) link.classList.add('is-active');
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );

  document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Animated professional titles ---------- */
  const titles = ['AI/ML Engineer', 'Python Developer', 'Machine Learning Enthusiast'];
  const rotatingEl = document.getElementById('rotatingTitle');
  let titleIndex = 0;

  if (rotatingEl && !prefersReducedMotion) {
    setInterval(() => {
      rotatingEl.classList.add('is-out');
      setTimeout(() => {
        titleIndex = (titleIndex + 1) % titles.length;
        rotatingEl.textContent = titles[titleIndex];
        rotatingEl.classList.remove('is-out');
      }, 350);
    }, 2800);
  }

  /* ---------- Placeholder links (no URL added yet) ----------
     Links marked data-pending stay inactive until a real URL replaces href="#". */
  document.querySelectorAll('a[data-pending]').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (link.getAttribute('href') === '#' || link.getAttribute('href') === '') {
        e.preventDefault();
      }
    });
  });

  /* ---------- Certificate lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;
  let lastTrigger = null;

  const openLightbox = (src, trigger) => {
    if (!lightbox) return;
    lightboxImg.src = src;
    lightbox.hidden = false;
    requestAnimationFrame(() => lightbox.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
    lastTrigger = trigger;
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => {
      lightbox.hidden = true;
      lightboxImg.src = '';
    }, prefersReducedMotion ? 0 : 300);
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll('.cert-thumb').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(btn.dataset.full, btn));
  });

  if (lightbox) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }
})();
