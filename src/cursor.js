// ============================================
// Custom Cursor
// ============================================

export function initCursor() {
  // Skip on touch devices
  if ('ontouchstart' in window || window.matchMedia('(max-width: 768px)').matches) return;

  const cursor = document.getElementById('custom-cursor');
  const trail = document.getElementById('custom-cursor-trail');
  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // Smooth trail follow
  function animateTrail() {
    trailX += (mouseX - trailX) * 0.15;
    trailY += (mouseY - trailY) * 0.15;
    trail.style.left = trailX + 'px';
    trail.style.top = trailY + 'px';
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  // Hover effect on interactive elements
  document.addEventListener('mouseover', (e) => {
    const interactive = e.target.closest('a, button, .project-card, .service-block, .option-btn, .tag, .industry-card');
    if (interactive) {
      cursor.classList.add('cursor-hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    const interactive = e.target.closest('a, button, .project-card, .service-block, .option-btn, .tag, .industry-card');
    if (interactive) {
      cursor.classList.remove('cursor-hover');
    }
  });
}
