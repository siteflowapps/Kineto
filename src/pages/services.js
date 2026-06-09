// ============================================
// Services Page — Detailed Capabilities
// ============================================

export function renderServices() {
  const services = [
    {
      title: 'Brand Strategy',
      desc: 'Every great brand starts with a clear strategy. We define your positioning, craft your narrative, and build the strategic foundation that makes every creative decision purposeful.',
      capabilities: ['Brand Positioning', 'Naming', 'Messaging Architecture', 'Competitive Analysis', 'Audience Research', 'Brand Story'],
    },
    {
      title: 'Visual Identity',
      desc: 'Your visual identity is how the world recognizes you. We design cohesive systems — from logos to color palettes — that are distinctive, scalable, and built to last.',
      capabilities: ['Logo Design', 'Color Systems', 'Typography', 'Iconography', 'Brand Guidelines', 'Visual Language'],
    },
    {
      title: 'Packaging Design',
      desc: 'On the shelf, you have seconds to win. We design packaging that captures attention, communicates value, and drives purchase decisions for FMCG and retail brands.',
      capabilities: ['Structural Design', 'Label Design', 'Retail Packaging', 'Sustainability', 'Production Ready Files', 'Range Architecture'],
    },
    {
      title: 'Product Design',
      desc: 'We create digital products and experiences that people love to use. From concept to launch, we design interfaces that are intuitive, engaging, and conversion-focused.',
      capabilities: ['UX Strategy', 'UI Design', 'Prototyping', 'Design Systems', 'User Testing', 'Product Launches'],
    },
    {
      title: 'Marketing Design',
      desc: 'Amplify your brand story across every channel. We create campaign assets, social content, and launch materials that maintain brand consistency while driving engagement.',
      capabilities: ['Campaign Design', 'Social Media', 'Digital Ads', 'Print Collateral', 'Presentations', 'Launch Assets'],
    },
    {
      title: 'Real Estate Branding',
      desc: 'We position developments as destinations. From project naming to sales collateral, we create premium brand experiences that accelerate sales and justify price premiums.',
      capabilities: ['Project Naming', 'Brand Identity', 'Sales Brochures', 'Signage', 'Model Suite Design', 'Marketing Websites'],
    },
  ];

  return `
    <section class="services-page">
      <div class="container">
        <div class="services-page__header">
          <div class="section-label">
            <span class="section-label__line"></span>
            <span class="section-label__text">Services</span>
          </div>
          <h1 class="text-h1">What we do,<br>and how we do it</h1>
          <p class="text-body-lg text-secondary" style="max-width: 600px; margin-top: var(--space-md);">
            We offer a full spectrum of branding and design services — from strategy through execution.
            Each engagement is tailored to your specific goals and industry.
          </p>
        </div>

        ${services.map((s, i) => `
          <div class="service-detail fade-up">
            <div class="service-detail__inner">
              <div>
                <span class="text-label">0${i + 1}</span>
                <h2 class="text-h2" style="margin-top: var(--space-xs);">${s.title}</h2>
              </div>
              <div>
                <p class="text-body-lg text-secondary" style="line-height: 1.8;">${s.desc}</p>
                <div class="service-detail__capabilities">
                  ${s.capabilities.map(c => `<span class="tag">${c}</span>`).join('')}
                </div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}
