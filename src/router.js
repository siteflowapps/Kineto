// ============================================
// Router — Client-side SPA Navigation
// ============================================

const routes = {};
let currentPath = null;

export function registerRoute(path, handler) {
  routes[path] = handler;
}

export function navigateTo(path) {
  if (path === currentPath) return;
  window.history.pushState({}, '', path);
  handleRoute();
}

export function handleRoute() {
  const path = window.location.pathname;
  currentPath = path;

  // Find matching route
  const handler = routes[path] || routes['/'];

  if (handler) {
    const app = document.getElementById('app');

    // Fade out
    app.style.opacity = '0';
    app.style.transform = 'translateY(10px)';

    setTimeout(() => {
      app.innerHTML = handler();
      app.style.opacity = '1';
      app.style.transform = 'translateY(0)';

      // Update active nav link
      updateActiveNav(path);

      // Scroll to top
      window.scrollTo(0, 0);

      // Dispatch custom event for animations to hook into
      window.dispatchEvent(new CustomEvent('routeChange', { detail: { path } }));
    }, 300);
  }
}

function updateActiveNav(path) {
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === path || (path === '/' && href === '/'));
  });
}

export function initRouter() {
  // Style the app container for transitions
  const app = document.getElementById('app');
  app.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

  // Handle link clicks
  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-link]');
    if (link) {
      e.preventDefault();
      const href = link.getAttribute('href');

      // Close mobile nav if open
      const mobileNav = document.getElementById('mobile-nav');
      const navToggle = document.getElementById('nav-toggle');
      if (mobileNav && mobileNav.classList.contains('active')) {
        mobileNav.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
      }

      navigateTo(href);
    }
  });

  // Handle browser back/forward
  window.addEventListener('popstate', handleRoute);

  // Initial route
  handleRoute();
}
