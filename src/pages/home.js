// ============================================
// Homepage — All 10 Sections
// ============================================

export function renderHome() {
  return `
    ${heroSection()}
    ${featuredWork()}
    ${whatWeDo()}
    ${industriesSection()}
    ${philosophySection()}
    ${processSection()}
    ${caseStudiesPreview()}
    ${clientLogos()}
    ${metricsSection()}
    ${contactCTA()}
  `;
}

// ---- 1. Hero ----
function heroSection() {
  const title = 'KINETO STUDIO';
  const words = title.split(' ');
  const chars = words.map(word => {
    const charsHtml = word.split('').map(char => `<span class="hero-title__char">${char}</span>`).join('');
    return `<span class="hero-title__word" style="white-space: nowrap;">${charsHtml}</span>`;
  }).join('<span class="hero-title__char" style="width: 0.35em; display: inline-block;">&nbsp;</span>');

  return `
    <section class="hero" id="hero-section">
      <!-- Animated Grid -->
      <div class="hero-grid" id="hero-grid"></div>

      <!-- Floating Kinetic Words -->
      <div class="hero-floating">
        <span class="hero-floating__word">MOVE</span>
        <span class="hero-floating__word">CREATE</span>
        <span class="hero-floating__word">BUILD</span>
        <span class="hero-floating__word">LAUNCH</span>
        <span class="hero-floating__word">GROW</span>
      </div>

      <!-- Content -->
      <div class="hero-content">
        <h1 class="hero-title">${chars}</h1>
        <p class="hero-subtitle">
          Designing brands, products and experiences that move people.
          From product to perception — we create identities that shape markets.
        </p>
        <div class="hero-ctas">
          <a href="/work" class="btn btn--primary btn--large" data-link>View Work <span class="btn-arrow">→</span></a>
          <a href="/contact" class="btn btn--outline btn--large" data-link>Start a Project</a>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="hero-scroll">
        <span class="hero-scroll__text">Scroll</span>
        <div class="hero-scroll__line"></div>
      </div>
    </section>
  `;
}

// ---- 2. Featured Work ----
function featuredWork() {
  const projects = [
    {
      name: 'KAI',
      category: 'D2C Product Launch',
      desc: 'End-to-end brand and product design for a consumer electronics startup entering the market.',
      image: '/images/projects/kai.png',
      slug: 'kai',
      wide: true,
    },
    {
      name: 'AURA',
      category: 'FMCG Brand Identity & Packaging',
      desc: 'A premium skincare line built from strategy to shelf — positioning, identity, and packaging design.',
      image: '/images/projects/aura.png',
      slug: 'aura',
    },
    {
      name: 'VISTA',
      category: 'Luxury Real Estate Branding',
      desc: 'Complete brand identity for a landmark residential development — from naming to sales collateral.',
      image: '/images/projects/vista.png',
      slug: 'vista',
    },
  ];

  return `
    <section class="featured-work section" id="featured-work">
      <div class="container">
        <div class="featured-work__header fade-up">
          <div class="section-label">
            <span class="section-label__line"></span>
            <span class="section-label__text">Selected Work</span>
          </div>
          <h2 class="text-h1">Projects that<br>move markets</h2>
        </div>
        <div class="featured-work__grid work-grid">
          ${projects.map(p => `
            <a href="/work" class="project-card ${p.wide ? 'project-card--wide' : ''}" data-link data-project="${p.slug}">
              <img class="project-card__image" src="${p.image}" alt="${p.name} — ${p.category}" loading="lazy" />
              <div class="project-card__overlay"></div>
              <div class="project-card__content">
                <span class="project-card__category">${p.category}</span>
                <h3 class="project-card__title">${p.name}</h3>
                <p class="project-card__desc">${p.desc}</p>
              </div>
            </a>
          `).join('')}
        </div>
        <div style="text-align: center; margin-top: var(--space-xl);" class="fade-up">
          <a href="/work" class="btn btn--ghost" data-link>View All Projects <span class="btn-arrow">→</span></a>
        </div>
      </div>
    </section>
  `;
}

// ---- 3. What We Do ----
function whatWeDo() {
  const services = [
    { num: '01', title: 'Brand Strategy', desc: 'Positioning, Naming, Messaging — the foundation that makes every creative decision meaningful.' },
    { num: '02', title: 'Visual Identity', desc: 'Logos, Systems, Guidelines — cohesive visual languages that make brands instantly recognizable.' },
    { num: '03', title: 'Packaging Design', desc: 'FMCG, Retail, Consumer Products — shelf presence that captures attention and drives purchase.' },
    { num: '04', title: 'Product Design', desc: 'Digital Products & Experiences — interfaces and interactions that users love to use.' },
    { num: '05', title: 'Marketing Design', desc: 'Campaigns, Social, Launch Assets — creative that amplifies brand stories across every channel.' },
    { num: '06', title: 'Real Estate Branding', desc: 'Projects, Brochures, Sales Assets — premium positioning for landmark developments.' },
  ];

  return `
    <section class="services-section section" id="services-section">
      <div class="container">
        <div class="fade-up" style="margin-bottom: var(--space-2xl);">
          <div class="section-label">
            <span class="section-label__line"></span>
            <span class="section-label__text">What We Do</span>
          </div>
          <h2 class="text-h1">Capabilities built<br>for growth</h2>
        </div>
        <div class="services-grid">
          ${services.map(s => `
            <div class="service-block">
              <span class="service-block__number">${s.num}</span>
              <h3 class="service-block__title">${s.title}</h3>
              <p class="service-block__desc">${s.desc}</p>
              <div class="service-block__arrow">→</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

// ---- 4. Industries ----
function industriesSection() {
  const industries = ['FMCG', 'D2C', 'Real Estate', 'Hospitality', 'Retail', 'Technology', 'Healthcare', 'Luxury'];

  return `
    <section class="section" id="industries-section">
      <div class="container">
        <div class="fade-up" style="margin-bottom: var(--space-xl);">
          <div class="section-label">
            <span class="section-label__line"></span>
            <span class="section-label__text">Industries</span>
          </div>
          <h2 class="text-h2">Sectors we shape</h2>
        </div>
        <div class="industries-grid">
          ${industries.map(ind => `
            <div class="industry-card">
              <span class="industry-card__name">${ind}</span>
              <span class="industry-card__line"></span>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

// ---- 5. Philosophy ----
function philosophySection() {
  return `
    <section class="philosophy-section section" id="philosophy-section">
      <div class="container container--narrow">
        <div class="section-label" style="justify-content: center;">
          <span class="section-label__line"></span>
          <span class="section-label__text">Our Philosophy</span>
          <span class="section-label__line"></span>
        </div>
        <h2 class="philosophy-quote">
          Great brands aren't decorated.<br>
          They're designed <em>from the inside out.</em>
        </h2>
        <div class="philosophy-pillars">
          <div class="philosophy-pillar">
            <div class="philosophy-pillar__from">Strategy</div>
            <div class="philosophy-pillar__arrow">↓</div>
            <div class="philosophy-pillar__to">Creates Clarity</div>
          </div>
          <div class="philosophy-pillar">
            <div class="philosophy-pillar__from">Design</div>
            <div class="philosophy-pillar__arrow">↓</div>
            <div class="philosophy-pillar__to">Creates Desire</div>
          </div>
          <div class="philosophy-pillar">
            <div class="philosophy-pillar__from">Consistency</div>
            <div class="philosophy-pillar__arrow">↓</div>
            <div class="philosophy-pillar__to">Creates Trust</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ---- 6. Process ----
function processSection() {
  const steps = [
    { num: '01', title: 'Discover', desc: 'Research, audits, and stakeholder interviews to understand your market, audience, and competitive landscape.' },
    { num: '02', title: 'Define', desc: 'Brand positioning, messaging architecture, and strategic foundations that guide every creative decision.' },
    { num: '03', title: 'Design', desc: 'Visual identity, packaging systems, and brand guidelines — bringing strategy to life through design.' },
    { num: '04', title: 'Deliver', desc: 'Launch-ready assets, templates, and guidelines. Everything your team needs to deploy the brand consistently.' },
    { num: '05', title: 'Grow', desc: 'Ongoing creative support, campaign design, and brand evolution as your business scales and markets shift.' },
  ];

  return `
    <section class="process-section section section--dark" id="process-section">
      <div class="container container--narrow">
        <div class="fade-up" style="margin-bottom: var(--space-2xl); text-align: center;">
          <div class="section-label" style="justify-content: center;">
            <span class="section-label__line"></span>
            <span class="section-label__text">Our Process</span>
            <span class="section-label__line"></span>
          </div>
          <h2 class="text-h1">How we work</h2>
        </div>
        <div class="process-timeline">
          <div class="process-timeline__line-fill"></div>
          ${steps.map(s => `
            <div class="process-step">
              <div class="process-step__dot"></div>
              <span class="process-step__number">Step ${s.num}</span>
              <h3 class="process-step__title">${s.title}</h3>
              <p class="process-step__desc">${s.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

// ---- 7. Case Studies Preview ----
function caseStudiesPreview() {
  const studies = [
    { brand: 'AURA', challenge: 'Enter a saturated skincare market with a new premium positioning.', outcome: '300% increase in shelf visibility within 6 months.' },
    { brand: 'VISTA', challenge: 'Differentiate a luxury residential project in a crowded urban market.', outcome: '85% of units sold pre-launch through brand-driven marketing.' },
    { brand: 'KAI', challenge: 'Launch a D2C electronics brand with zero market presence.', outcome: '50K units sold in first quarter with brand recognition above 40%.' },
  ];

  return `
    <section class="section" id="case-studies-preview">
      <div class="container">
        <div class="fade-up" style="margin-bottom: var(--space-2xl);">
          <div class="section-label">
            <span class="section-label__line"></span>
            <span class="section-label__text">Case Studies</span>
          </div>
          <h2 class="text-h2">Results that matter</h2>
        </div>
        <div class="grid grid--3">
          ${studies.map(s => `
            <div class="card fade-up" style="padding: var(--space-xl);">
              <span class="text-label">${s.brand}</span>
              <h4 class="text-h4" style="margin: var(--space-sm) 0;">${s.challenge}</h4>
              <p class="text-small text-secondary" style="margin-bottom: var(--space-md);">${s.outcome}</p>
              <a href="/work" class="btn btn--ghost text-small" data-link>Read Case Study →</a>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

// ---- 8. Client Logos ----
function clientLogos() {
  const logos = ['Lumina', 'Vertex', 'Horizon', 'Cascade', 'Apex', 'Prism', 'Atlas', 'Nova'];

  return `
    <section class="logos-section section" id="client-logos">
      <div class="container">
        <div class="section-label fade-up" style="justify-content: center; margin-bottom: var(--space-xl);">
          <span class="section-label__line"></span>
          <span class="section-label__text">Trusted By</span>
          <span class="section-label__line"></span>
        </div>
        <div class="logos-grid">
          ${logos.map(l => `<span class="logo-item">${l}</span>`).join('')}
        </div>
      </div>
    </section>
  `;
}

// ---- 9. Metrics ----
function metricsSection() {
  const metrics = [
    { number: 50, suffix: '+', label: 'Brands Created' },
    { number: 120, suffix: '+', label: 'Products Designed' },
    { number: 10, suffix: '+', label: 'Industries' },
    { number: 5, suffix: '+', label: 'Years Experience' },
  ];

  return `
    <section class="metrics-section section" id="metrics-section">
      <div class="container">
        <div class="metrics-grid">
          ${metrics.map(m => `
            <div class="metric-item">
              <div class="metric-item__number">
                <span data-counter="${m.number}">0</span><span class="metric-item__suffix">${m.suffix}</span>
              </div>
              <div class="metric-item__label">${m.label}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

// ---- 10. Contact CTA ----
function contactCTA() {
  return `
    <section class="contact-cta-section section" id="contact-cta">
      <div class="container container--narrow">
        <div class="section-label fade-up" style="justify-content: center;">
          <span class="section-label__line"></span>
          <span class="section-label__text">Get In Touch</span>
          <span class="section-label__line"></span>
        </div>
        <h2 class="contact-cta__title fade-up">
          Let's build something<br>people remember.
        </h2>
        <div class="fade-up">
          <a href="/contact" class="btn btn--primary btn--large" data-link>Start a Project <span class="btn-arrow">→</span></a>
        </div>
      </div>
    </section>
  `;
}

// ---- Hero Grid Generator ----
export function generateHeroGrid() {
  const grid = document.getElementById('hero-grid');
  if (!grid) return;

  const lines = [];
  // Horizontal lines
  for (let i = 0; i <= 8; i++) {
    lines.push(`<div class="hero-grid__line hero-grid__line--h" style="top: ${i * 12.5}%"></div>`);
  }
  // Vertical lines
  for (let i = 0; i <= 10; i++) {
    lines.push(`<div class="hero-grid__line hero-grid__line--v" style="left: ${i * 10}%"></div>`);
  }
  grid.innerHTML = lines.join('');
}
