// ============================================
// Kineto Studio — Main Entry
// ============================================

// Styles
import './styles/index.css';
import './styles/layout.css';
import './styles/typography.css';
import './styles/components.css';
import './styles/nav.css';
import './styles/hero.css';
import './styles/work.css';
import './styles/services.css';
import './styles/industries.css';
import './styles/process.css';
import './styles/contact.css';
import './styles/pages.css';

// Modules
import { registerRoute, initRouter } from './router.js';
import { initTheme } from './theme.js';
import { initCursor } from './cursor.js';
import { initCounters } from './counter.js';
import { initAnimations, animateProjectCards, animateMetrics, animateIndustries, animatePageHeader } from './animations.js';

// Pages
import { renderHome, generateHeroGrid } from './pages/home.js';
import { renderWork, initWorkFilters } from './pages/work.js';
import { renderServices } from './pages/services.js';
import { renderStudio } from './pages/studio.js';
import { renderInsights } from './pages/insights.js';
import { renderContact, initContactForm } from './pages/contact.js';

// ---- Register Routes ----
registerRoute('/', renderHome);
registerRoute('/work', renderWork);
registerRoute('/services', renderServices);
registerRoute('/studio', renderStudio);
registerRoute('/insights', renderInsights);
registerRoute('/contact', renderContact);

// ---- Initialize App ----
function init() {
  initTheme();
  initCursor();
  initMobileNav();
  initRouter();

  // Hide loader after initial load
  setTimeout(() => {
    const loader = document.getElementById('page-loader');
    if (loader) loader.classList.add('loaded');
  }, 1400);
}

// ---- Route Change Handler ----
window.addEventListener('routeChange', (e) => {
  const { path } = e.detail;

  // Small delay to allow DOM to render
  requestAnimationFrame(() => {
    setTimeout(() => {
      // Page-specific initialization
      switch (path) {
        case '/':
          generateHeroGrid();
          initAnimations();
          animateProjectCards();
          animateMetrics();
          animateIndustries();
          initCounters();
          break;

        case '/work':
          initWorkFilters();
          animatePageHeader();
          animateProjectCards();
          break;

        case '/services':
          animatePageHeader();
          initAnimations();
          break;

        case '/studio':
          animatePageHeader();
          initAnimations();
          break;

        case '/insights':
          animatePageHeader();
          initAnimations();
          break;

        case '/contact':
          initContactForm();
          animatePageHeader();
          break;

        default:
          initAnimations();
          break;
      }
    }, 50);
  });
});

// ---- Mobile Navigation ----
function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      mobileNav.classList.toggle('active');
      document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });
  }
}

// ---- Start ----
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
