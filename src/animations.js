// ============================================
// Animations — GSAP + ScrollTrigger
// ============================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {
  // Kill all existing ScrollTriggers before re-initializing
  ScrollTrigger.getAll().forEach(st => st.kill());

  // Wait a tick for DOM to settle
  requestAnimationFrame(() => {
    animateHero();
    animateFadeElements();
    animateServiceBlocks();
    animateProcessTimeline();
    animatePhilosophy();
    animateFloatingWords();
    animateNavScroll();
  });
}

// ---- Hero Animation ----
function animateHero() {
  const heroChars = document.querySelectorAll('.hero-title__char');
  const subtitle = document.querySelector('.hero-subtitle');
  const ctas = document.querySelector('.hero-ctas');
  const scrollIndicator = document.querySelector('.hero-scroll');

  if (!heroChars.length) return;

  const tl = gsap.timeline({ delay: 0.5 });

  tl.to(heroChars, {
    y: 0,
    duration: 0.8,
    stagger: 0.03,
    ease: 'power3.out',
  })
  .to(subtitle, {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: 'power3.out',
  }, '-=0.3')
  .to(ctas, {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: 'power3.out',
  }, '-=0.4')
  .to(scrollIndicator, {
    opacity: 1,
    duration: 0.5,
    ease: 'power2.out',
  }, '-=0.2');
}

// ---- Fade-up elements on scroll ----
function animateFadeElements() {
  const elements = document.querySelectorAll('.fade-up, .section-label, [data-animate]');

  elements.forEach(el => {
    gsap.fromTo(el, {
      opacity: 0,
      y: 40,
    }, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
      },
    });
  });
}

// ---- Service Blocks stagger ----
function animateServiceBlocks() {
  const blocks = document.querySelectorAll('.service-block');
  if (!blocks.length) return;

  gsap.fromTo(blocks, {
    opacity: 0,
    y: 50,
  }, {
    opacity: 1,
    y: 0,
    duration: 0.7,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.services-grid',
      start: 'top 80%',
      once: true,
    },
  });
}

// ---- Process Timeline ----
function animateProcessTimeline() {
  const steps = document.querySelectorAll('.process-step');
  const lineFill = document.querySelector('.process-timeline__line-fill');

  if (!steps.length) return;

  steps.forEach((step, i) => {
    gsap.fromTo(step, {
      opacity: 0.3,
    }, {
      opacity: 1,
      duration: 0.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: step,
        start: 'top 70%',
        once: true,
        onEnter: () => step.classList.add('active'),
      },
    });
  });

  // Animate the line fill
  if (lineFill) {
    gsap.to(lineFill, {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: '.process-timeline',
        start: 'top 60%',
        end: 'bottom 40%',
        scrub: 1,
      },
    });
  }
}

// ---- Philosophy section ----
function animatePhilosophy() {
  const quote = document.querySelector('.philosophy-quote');
  const pillars = document.querySelectorAll('.philosophy-pillar');

  if (quote) {
    gsap.fromTo(quote, {
      opacity: 0,
      y: 30,
    }, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: quote,
        start: 'top 80%',
        once: true,
      },
    });
  }

  if (pillars.length) {
    gsap.fromTo(pillars, {
      opacity: 0,
      y: 30,
    }, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.philosophy-pillars',
        start: 'top 80%',
        once: true,
      },
    });
  }
}

// ---- Floating kinetic words ----
function animateFloatingWords() {
  const words = document.querySelectorAll('.hero-floating__word');
  if (!words.length) return;

  words.forEach((word, i) => {
    gsap.to(word, {
      x: (i % 2 === 0) ? '+=30' : '-=30',
      y: (i % 2 === 0) ? '-=20' : '+=20',
      duration: 8 + i * 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  });
}

// ---- Nav scroll behavior ----
function animateNavScroll() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;

  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
      if (self.direction === 1 && window.scrollY > 80) {
        nav.classList.add('scrolled');
      } else if (window.scrollY <= 80) {
        nav.classList.remove('scrolled');
      }
    },
  });
}

// ---- Project cards parallax ----
export function animateProjectCards() {
  const cards = document.querySelectorAll('.project-card');
  if (!cards.length) return;

  cards.forEach(card => {
    const img = card.querySelector('.project-card__image');
    if (!img) return;

    gsap.fromTo(img, {
      yPercent: -8,
    }, {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: {
        trigger: card,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });
  });

  // Stagger cards in
  gsap.fromTo(cards, {
    opacity: 0,
    y: 60,
  }, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: cards[0],
      start: 'top 85%',
      once: true,
    },
  });
}

// ---- Metrics counters animation ----
export function animateMetrics() {
  const metrics = document.querySelectorAll('.metric-item');
  if (!metrics.length) return;

  gsap.fromTo(metrics, {
    opacity: 0,
    y: 30,
  }, {
    opacity: 1,
    y: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.metrics-grid',
      start: 'top 80%',
      once: true,
    },
  });
}

// ---- Industries marquee ----
export function animateIndustries() {
  const cards = document.querySelectorAll('.industry-card');
  if (!cards.length) return;

  gsap.fromTo(cards, {
    opacity: 0,
    scale: 0.95,
  }, {
    opacity: 1,
    scale: 1,
    duration: 0.5,
    stagger: 0.06,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.industries-grid',
      start: 'top 80%',
      once: true,
    },
  });
}

// ---- Generic page header animation ----
export function animatePageHeader() {
  const headers = document.querySelectorAll('.work-page__header, .services-page__header, .insights-header, .studio-hero, .contact-info');

  headers.forEach(header => {
    gsap.fromTo(header, {
      opacity: 0,
      y: 30,
    }, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.2,
    });
  });
}
