/*
  VICTORIANS - About Page Renderer
  Shows Vision, Mission, Objectives, Team Story, and Why Choose Us parameters dynamically.
*/
window.renderAbout = function renderAbout() {
  const about = cmsDb.getAbout();

  return `
    <div class="page-wrapper container animate-fade-in">
      
      <!-- Section Title Header -->
      <header class="section-header">
        <span class="section-subtitle">Our Foundation</span>
        <h1 class="section-title">About Our Legacy</h1>
      </header>

      <!-- Vision & Mission Side-by-Side -->
      <section class="about-grid">
        <div class="glass-panel about-card" style="border-left: 4px solid var(--accent-gold);">
          <div class="about-card-title">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            Our Mission
          </div>
          <p style="color: var(--text-secondary); font-size: 1.05rem; line-height: 1.7;">
            ${about.mission}
          </p>
        </div>

        <div class="glass-panel about-card" style="border-left: 4px solid var(--accent-gold);">
          <div class="about-card-title">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
            Our Vision
          </div>
          <p style="color: var(--text-secondary); font-size: 1.05rem; line-height: 1.7;">
            ${about.vision}
          </p>
        </div>
      </section>

      <!-- Story & Objectives Split -->
      <section class="about-grid" style="margin-top: 4rem; align-items: start;">
        <div>
          <h2 style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 700; margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.8rem;">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--accent-gold);"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="M12 6v6l4 2"></path></svg>
            The Team Story
          </h2>
          <p style="color: var(--text-secondary); line-height: 1.8; font-size: 1rem;">
            ${about.story}
          </p>
        </div>

        <div class="glass-panel" style="padding: 2.5rem;">
          <h2 style="font-family: var(--font-heading); font-size: 1.5rem; font-weight: 700; margin-bottom: 1.5rem;">Our Core Objectives</h2>
          <ul class="about-objectives">
            ${(about.objectives || []).map(obj => `
              <li style="color: var(--text-secondary); font-size: 0.95rem;">${obj}</li>
            `).join("")}
          </ul>
        </div>
      </section>

      <!-- Why Choose Us Grid -->
      <section style="margin-top: 6rem;">
        <header class="section-header" style="margin-bottom: 3rem;">
          <span class="section-subtitle">Excellence Factors</span>
          <h2 class="section-title">Why Choose Us?</h2>
        </header>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem;">
          ${(about.whyChooseUs || []).map((item, idx) => `
            <div class="glass-panel" style="padding: 2rem; position: relative;">
              <div style="position: absolute; top: 1.5rem; right: 1.5rem; font-family: var(--font-heading); font-size: 2.5rem; font-weight: 800; color: rgba(212, 175, 55, 0.1); line-height: 1;">
                0${idx + 1}
              </div>
              <h3 style="font-family: var(--font-heading); font-size: 1.25rem; font-weight: 700; color: var(--accent-gold); margin-bottom: 0.8rem;">
                ${item.title}
              </h3>
              <p style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">
                ${item.desc}
              </p>
            </div>
          `).join("")}
        </div>
      </section>

    </div>
  `;
}
