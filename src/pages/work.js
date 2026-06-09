// ============================================
// Work Page — Portfolio & Case Studies
// ============================================

export function renderWork() {
  const categories = ['All', 'FMCG', 'Real Estate', 'D2C', 'Product Design', 'Hospitality'];

  const projects = [
    { name: 'AURA', category: 'FMCG', desc: 'FMCG Brand Identity & Packaging', image: '/images/projects/aura.png', wide: true },
    { name: 'VISTA', category: 'Real Estate', desc: 'Luxury Real Estate Branding', image: '/images/projects/vista.png' },
    { name: 'KAI', category: 'D2C', desc: 'D2C Product Launch', image: '/images/projects/kai.png' },
    { name: 'SOLACE', category: 'Hospitality', desc: 'Boutique Hotel Brand Identity', image: '/images/projects/aura.png' },
    { name: 'NEXUS', category: 'Product Design', desc: 'SaaS Product Redesign', image: '/images/projects/kai.png', wide: true },
    { name: 'EMBER', category: 'FMCG', desc: 'Beverage Brand Launch', image: '/images/projects/vista.png' },
  ];

  return `
    <section class="work-page">
      <div class="container">
        <div class="work-page__header">
          <div class="section-label">
            <span class="section-label__line"></span>
            <span class="section-label__text">Our Work</span>
          </div>
          <h1 class="text-h1">Projects that<br>shape brands</h1>
          <p class="text-body-lg text-secondary" style="max-width: 550px; margin-top: var(--space-md);">
            A curated selection of brand identities, packaging systems, and product experiences
            we've designed for ambitious companies.
          </p>
        </div>

        <div class="work-filters" id="work-filters">
          ${categories.map((cat, i) => `
            <button class="tag ${i === 0 ? 'active' : ''}" data-filter="${cat.toLowerCase()}">${cat}</button>
          `).join('')}
        </div>

        <div class="work-grid" id="work-grid">
          ${projects.map(p => `
            <div class="project-card ${p.wide ? 'project-card--wide' : ''}" data-category="${p.category.toLowerCase()}">
              <img class="project-card__image" src="${p.image}" alt="${p.name} — ${p.desc}" loading="lazy" />
              <div class="project-card__overlay"></div>
              <div class="project-card__content">
                <span class="project-card__category">${p.desc}</span>
                <h3 class="project-card__title">${p.name}</h3>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

export function initWorkFilters() {
  const filters = document.getElementById('work-filters');
  const grid = document.getElementById('work-grid');
  if (!filters || !grid) return;

  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('.tag');
    if (!btn) return;

    // Update active state
    filters.querySelectorAll('.tag').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    const cards = grid.querySelectorAll('.project-card');

    cards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = '';
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        requestAnimationFrame(() => {
          card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        });
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => { card.style.display = 'none'; }, 400);
      }
    });
  });
}
