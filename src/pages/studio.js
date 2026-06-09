// ============================================
// Studio Page — Philosophy & Team
// ============================================

export function renderStudio() {
  const values = [
    {
      num: '01',
      title: 'Strategy First',
      desc: 'Design without strategy is decoration. We start every project by understanding your business, your market, and your audience before we touch a single pixel.',
    },
    {
      num: '02',
      title: 'Design with Intention',
      desc: 'Every element earns its place. We believe in purposeful design — where every color, typeface, and layout decision serves a clear strategic objective.',
    },
    {
      num: '03',
      title: 'Built to Scale',
      desc: "Brands aren't static. We design flexible systems that grow with your business, maintaining consistency across channels, markets, and teams.",
    },
  ];

  return `
    <section class="studio-page">
      <div class="container">
        <div class="studio-hero">
          <div class="section-label">
            <span class="section-label__line"></span>
            <span class="section-label__text">About Kineto</span>
          </div>
          <h1 class="studio-hero__title">
            We are a product branding & design studio building brands people remember.
          </h1>
          <p class="studio-hero__text">
            Kineto Studio was founded on a simple belief: the best brands are not just seen — they are felt.
            We combine strategic thinking with world-class design to create brand experiences that
            move people, shape perceptions, and drive business growth.
          </p>
        </div>

        <div class="divider"></div>

        <div class="fade-up">
          <div class="section-label">
            <span class="section-label__line"></span>
            <span class="section-label__text">Our Values</span>
          </div>
          <h2 class="text-h2" style="margin-bottom: var(--space-lg);">What guides our work</h2>
        </div>

        <div class="studio-values">
          ${values.map(v => `
            <div class="studio-value fade-up">
              <span class="studio-value__number">${v.num}</span>
              <h3 class="studio-value__title">${v.title}</h3>
              <p class="studio-value__desc">${v.desc}</p>
            </div>
          `).join('')}
        </div>

        <div class="divider"></div>

        <!-- Philosophy -->
        <div class="philosophy-section" style="padding: var(--space-2xl) 0;">
          <h2 class="philosophy-quote fade-up">
            Where strategy meets design<br>
            and products become <em>brands.</em>
          </h2>
        </div>

        <div class="divider"></div>

        <!-- Approach -->
        <div class="fade-up" style="margin-top: var(--space-xl);">
          <div class="section-label">
            <span class="section-label__line"></span>
            <span class="section-label__text">Our Approach</span>
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-2xl); margin-top: var(--space-lg);">
            <div>
              <h3 class="text-h3" style="margin-bottom: var(--space-sm);">Research-Driven</h3>
              <p class="text-body text-secondary" style="line-height: 1.8;">
                We never start with aesthetics. Every project begins with deep research into your market,
                competitors, and audience. This ensures our creative decisions are grounded in insight, not assumption.
              </p>
            </div>
            <div>
              <h3 class="text-h3" style="margin-bottom: var(--space-sm);">Collaborative Process</h3>
              <p class="text-body text-secondary" style="line-height: 1.8;">
                We work as an extension of your team. Our process is transparent, iterative, and designed
                to bring your vision to life while pushing creative boundaries.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
