// ============================================
// Insights Page — Articles & Design Thinking
// ============================================

export function renderInsights() {
  const articles = [
    {
      title: 'Why Brand Strategy Is Your Best Investment',
      category: 'Strategy',
      date: 'May 2026',
      readTime: '6 min read',
      excerpt: 'In a market where products are increasingly similar, brand strategy is the only sustainable competitive advantage.',
    },
    {
      title: 'The Packaging Paradox: Less Design, More Impact',
      category: 'Packaging',
      date: 'Apr 2026',
      readTime: '5 min read',
      excerpt: 'How reducing visual noise on shelf can actually increase product visibility and purchase intent.',
    },
    {
      title: 'From D2C to Retail: Scaling Brand Identity',
      category: 'Branding',
      date: 'Mar 2026',
      readTime: '8 min read',
      excerpt: 'What happens when your digitally-native brand needs to work in physical retail environments.',
    },
    {
      title: 'Real Estate Branding Beyond the Brochure',
      category: 'Real Estate',
      date: 'Feb 2026',
      readTime: '7 min read',
      excerpt: 'Premium real estate projects need premium brand experiences — here\'s how to create them.',
    },
    {
      title: 'Color Psychology in FMCG Packaging',
      category: 'Design',
      date: 'Jan 2026',
      readTime: '4 min read',
      excerpt: 'How strategic color choices can influence purchase decisions in supermarket aisles.',
    },
    {
      title: 'Building Design Systems That Scale',
      category: 'Systems',
      date: 'Dec 2025',
      readTime: '6 min read',
      excerpt: 'Why brand guidelines fail and how design systems succeed in maintaining consistency at scale.',
    },
  ];

  // Generate consistent colors for article placeholders
  const colors = ['#E8DDD3', '#D3DDE8', '#DDE8D3', '#E8D3D3', '#D3E8E4', '#E4D3E8'];

  return `
    <section class="insights-page">
      <div class="container">
        <div class="insights-header">
          <div class="section-label">
            <span class="section-label__line"></span>
            <span class="section-label__text">Insights</span>
          </div>
          <h1 class="text-h1">Thinking about<br>brands & design</h1>
          <p class="text-body-lg text-secondary" style="max-width: 550px; margin-top: var(--space-md);">
            Perspectives on strategy, design, packaging, and building brands
            that matter in today's marketplace.
          </p>
        </div>

        <div class="articles-grid">
          ${articles.map((a, i) => `
            <article class="article-card fade-up">
              <div class="article-card__image-wrap">
                <div class="article-card__image" style="background: ${colors[i % colors.length]}; display: flex; align-items: center; justify-content: center; width: 100%; aspect-ratio: 16/10;">
                  <span style="font-family: var(--font-display); font-size: 2rem; font-weight: 700; opacity: 0.15; text-transform: uppercase;">${a.category}</span>
                </div>
              </div>
              <div class="article-card__body">
                <span class="article-card__category">${a.category}</span>
                <h3 class="article-card__title">${a.title}</h3>
                <p class="text-small text-secondary" style="margin-bottom: var(--space-sm); line-height: 1.6;">${a.excerpt}</p>
                <div class="article-card__meta">
                  <span>${a.date}</span>
                  <span>·</span>
                  <span>${a.readTime}</span>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}
