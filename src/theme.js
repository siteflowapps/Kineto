// ============================================
// Theme — Dark / Light Toggle
// ============================================

export function initTheme() {
  const toggle = document.getElementById('theme-toggle');

  // Check saved preference or system preference
  const savedTheme = localStorage.getItem('kineto-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = savedTheme || (prefersDark ? 'dark' : 'light');

  document.documentElement.setAttribute('data-theme', theme);

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('kineto-theme', next);
  });
}
