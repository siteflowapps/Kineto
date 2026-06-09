// ============================================
// Contact Page — Lead Generation
// ============================================

export function renderContact() {
  return `
    <section class="contact-page">
      <div class="container">
        <div class="contact-layout">
          <div class="contact-info">
            <div class="section-label">
              <span class="section-label__line"></span>
              <span class="section-label__text">Contact</span>
            </div>
            <h1 class="contact-info__title">
              Let's build something people remember.
            </h1>
            <p class="contact-info__text">
              Whether you're launching a new brand, redesigning an existing one, or need ongoing creative
              support — we'd love to hear about your project.
            </p>
            <div class="contact-info__details">
              <div class="contact-detail">
                <span class="contact-detail__label">Email</span>
                <span class="contact-detail__value"><a href="mailto:hello@kineto.studio">hello@kineto.studio</a></span>
              </div>
              <div class="contact-detail">
                <span class="contact-detail__label">Response Time</span>
                <span class="contact-detail__value">Within 24 hours</span>
              </div>
              <div class="contact-detail">
                <span class="contact-detail__label">Based In</span>
                <span class="contact-detail__value">India · Working Globally</span>
              </div>
            </div>
          </div>

          <div class="contact-form" id="contact-form">
            <!-- Project Type -->
            <div class="contact-form__section">
              <h3 class="contact-form__section-title">What type of project?</h3>
              <div class="option-group" id="project-type-options">
                <button class="option-btn" data-value="fmcg">FMCG</button>
                <button class="option-btn" data-value="real-estate">Real Estate</button>
                <button class="option-btn" data-value="d2c">D2C</button>
                <button class="option-btn" data-value="saas">SaaS</button>
                <button class="option-btn" data-value="hospitality">Hospitality</button>
                <button class="option-btn" data-value="retail">Retail</button>
                <button class="option-btn" data-value="other">Other</button>
              </div>
            </div>

            <!-- Contact Info -->
            <div class="contact-form__section">
              <h3 class="contact-form__section-title">Your details</h3>
              <div class="contact-form__row">
                <div class="form-group">
                  <label class="form-label" for="contact-name">Name</label>
                  <input class="form-input" type="text" id="contact-name" placeholder="Your full name" />
                </div>
                <div class="form-group">
                  <label class="form-label" for="contact-email">Email</label>
                  <input class="form-input" type="email" id="contact-email" placeholder="your@email.com" />
                </div>
              </div>
              <div class="form-group">
                <label class="form-label" for="contact-company">Company / Brand</label>
                <input class="form-input" type="text" id="contact-company" placeholder="Company or brand name" />
              </div>
            </div>

            <!-- Project Details -->
            <div class="contact-form__section">
              <h3 class="contact-form__section-title">Project details</h3>
              <div class="contact-form__row">
                <div class="form-group">
                  <label class="form-label" for="contact-budget">Budget Range</label>
                  <select class="form-select" id="contact-budget">
                    <option value="" disabled selected>Select range</option>
                    <option value="10k-25k">₹10L – ₹25L</option>
                    <option value="25k-50k">₹25L – ₹50L</option>
                    <option value="50k-100k">₹50L – ₹1Cr</option>
                    <option value="100k+">₹1Cr+</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label" for="contact-timeline">Timeline</label>
                  <select class="form-select" id="contact-timeline">
                    <option value="" disabled selected>Select timeline</option>
                    <option value="1-2months">1 – 2 months</option>
                    <option value="2-4months">2 – 4 months</option>
                    <option value="4-6months">4 – 6 months</option>
                    <option value="6months+">6+ months</option>
                  </select>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label" for="contact-message">Tell us about your project</label>
                <textarea class="form-textarea" id="contact-message" placeholder="Brief description of your project, goals, and any specific requirements..."></textarea>
              </div>
            </div>

            <button class="btn btn--primary btn--large contact-form__submit" id="contact-submit">
              Send Inquiry <span class="btn-arrow">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initContactForm() {
  // Option buttons toggle
  const optionGroups = document.querySelectorAll('.option-group');
  optionGroups.forEach(group => {
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('.option-btn');
      if (!btn) return;

      // Allow multiple selection
      btn.classList.toggle('active');
    });
  });

  // Form submission
  const submitBtn = document.getElementById('contact-submit');
  if (submitBtn) {
    submitBtn.addEventListener('click', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name')?.value;
      const email = document.getElementById('contact-email')?.value;

      if (!name || !email) {
        // Simple validation feedback
        if (!name) document.getElementById('contact-name').style.borderBottomColor = '#E54D42';
        if (!email) document.getElementById('contact-email').style.borderBottomColor = '#E54D42';
        return;
      }

      // Show success
      const form = document.getElementById('contact-form');
      form.innerHTML = `
        <div class="contact-success">
          <div class="contact-success__icon">✓</div>
          <h3 class="text-h2">Thank you!</h3>
          <p class="text-body text-secondary" style="margin-top: var(--space-sm); max-width: 400px; margin-left: auto; margin-right: auto;">
            We've received your inquiry and will respond within 24 hours.
            We're excited to learn more about your project.
          </p>
        </div>
      `;
    });
  }
}
