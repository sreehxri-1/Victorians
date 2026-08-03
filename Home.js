/*
  VICTORIANS - Home Page Renderer
  Features a hero section with smooth entry animations, custom taglines, and CTA redirects.
*/
window.renderHome = function renderHome() {
  const settings = cmsDb.getSettings();
  const home = cmsDb.getHome();
  const team = cmsDb.getTeam();
  const works = cmsDb.getWorks();
  const achievements = cmsDb.getAchievements();

  // Create count summaries for metrics
  const totalMembers = team.length;
  const totalProjects = works.length;
  const totalAchievements = achievements.length;

  return `
    <div class="page-wrapper container animate-fade-in">
      
      <!-- Hero Section -->
      <section class="hero-section">
        <!-- Background Loop Video if configured -->
        ${home.heroBgVideoUrl ? `
          <div class="hero-bg-video-container">
            ${home.heroBgVideoUrl.toLowerCase().includes(".gif") ? `
              <img src="${home.heroBgVideoUrl}" alt="Background GIF" style="width: 100%; height: 100%; object-fit: cover;" />
            ` : window.isYoutubeUrl(home.heroBgVideoUrl) ? (() => {
              const extractId = (url) => {
                let id = "";
                if (url.includes("youtube.com/watch")) {
                  const params = new URLSearchParams(url.split("?")[1]);
                  id = params.get("v");
                } else if (url.includes("youtu.be/")) {
                  id = url.split("youtu.be/")[1]?.split("?")[0];
                } else if (url.includes("youtube.com/embed/")) {
                  id = url.split("youtube.com/embed/")[1]?.split("?")[0];
                }
                return id || "";
              };
              const ytId = extractId(home.heroBgVideoUrl);
              return `<iframe src="https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&loop=1&playlist=${ytId}&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3" frameborder="0" allow="autoplay; encrypted-media" style="width: 100%; height: 100%; object-fit: cover; border: none;"></iframe>`;
            })() : `
              <video src="${home.heroBgVideoUrl}" autoplay muted loop playsinline style="width: 100%; height: 100%; object-fit: cover; border: none;"></video>
            `}
            <div class="hero-bg-video-overlay"></div>
          </div>
        ` : ""}
        
        <div class="hero-content">
          <div class="hero-tagline-badge">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 0.2rem;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            ${settings.tagline}
          </div>
          <h1 class="hero-title">${home.heroTitle}</h1>
          <p class="hero-desc">${home.heroSubtitle}</p>
          
          <div class="hero-actions">
            ${home.ctaPrimaryText ? `
              <a href="${home.ctaPrimaryUrl || '#/works'}" class="glass-btn glass-btn-primary">
                <span>${home.ctaPrimaryText}</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </a>
            ` : ""}
            ${home.ctaSecondaryText ? `
              <a href="${home.ctaSecondaryUrl || '#/contact'}" class="glass-btn glass-btn-secondary">
                <span>${home.ctaSecondaryText}</span>
              </a>
            ` : ""}
          </div>
        </div>
        
        <div class="hero-graphics">
          <div class="hero-glow-card">
            ${(() => {
              const visualType = home.heroVisualType || "logo";
              const visualUrl = home.heroVisualUrl || "";
              
              if (visualType === "logo") {
                return `
                  <div class="hero-logo-container">
                    <div class="logo-spinner-ring animate-rotate"></div>
                    <img src="${settings.logoBase64 || 'public/logo.jpg'}" alt="${settings.siteName}" class="hero-animated-logo" />
                  </div>
                `;
              } else if (visualType === "gif" && visualUrl) {
                return `
                  <img src="${visualUrl}" alt="Hero GIF" style="width: 100%; height: 100%; object-fit: cover;" />
                `;
              } else if (visualType === "video" && visualUrl) {
                if (window.isYoutubeUrl(visualUrl)) {
                  // Local helper to extract YouTube ID
                  const extractId = (url) => {
                    let id = "";
                    if (url.includes("youtube.com/watch")) {
                      const params = new URLSearchParams(url.split("?")[1]);
                      id = params.get("v");
                    } else if (url.includes("youtu.be/")) {
                      id = url.split("youtu.be/")[1]?.split("?")[0];
                    } else if (url.includes("youtube.com/embed/")) {
                      id = url.split("youtube.com/embed/")[1]?.split("?")[0];
                    }
                    return id || "";
                  };
                  const ytId = extractId(visualUrl);
                  return `
                    <iframe src="https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&loop=1&playlist=${ytId}&controls=0&showinfo=0&rel=0&modestbranding=1" frameborder="0" allow="autoplay; encrypted-media" style="width: 100%; height: 100%; object-fit: cover; pointer-events: none; border: none;"></iframe>
                  `;
                } else {
                  return `
                    <video src="${visualUrl}" autoplay muted loop playsinline style="width: 100%; height: 100%; object-fit: cover; outline: none; border: none;"></video>
                  `;
                }
              } else {
                return `
                  <div class="hero-logo-container">
                    <div class="logo-spinner-ring animate-rotate"></div>
                    <img src="${settings.logoBase64 || 'public/logo.jpg'}" alt="${settings.siteName}" class="hero-animated-logo" />
                  </div>
                `;
              }
            })()}
            
            <!-- Dynamic visual floating block overlay -->
            <div style="position: absolute; bottom: 2rem; left: 2rem; right: 2rem; padding: 1.2rem; z-index: 3;" class="glass-panel-gold">
              <h3 style="font-family: var(--font-heading); color: #ffffff; font-size: 1.05rem; margin-bottom: 0.15rem;">Push Your Limits</h3>
              <p style="font-size: 0.75rem; color: rgba(255,255,255,0.85); font-weight: 500;">Corporate Excellence to Victory.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Dynamic Corporate Metrics -->
      <section style="margin-top: 6rem; margin-bottom: 4rem;">
        <div class="admin-stats-grid">
          <div class="glass-panel admin-stat-card">
            <div class="admin-stat-num">${totalProjects}</div>
            <div class="admin-stat-label">Works Completed</div>
          </div>
          <div class="glass-panel admin-stat-card">
            <div class="admin-stat-num">${totalMembers}</div>
            <div class="admin-stat-label">Expert Pioneers</div>
          </div>
          <div class="glass-panel admin-stat-card">
            <div class="admin-stat-num">${totalAchievements}</div>
            <div class="admin-stat-label">Elite Accomplishments</div>
          </div>
        </div>
      </section>

      <!-- Short Welcome Intro -->
      <section style="margin-top: 4rem; margin-bottom: 2rem;">
        <div class="glass-panel" style="padding: 3rem; display: flex; flex-direction: column; gap: 1.5rem; border-color: rgba(212, 175, 55, 0.25);">
          <span style="font-family: var(--font-heading); font-size: 0.8rem; font-weight: 700; color: var(--accent-gold); letter-spacing: 0.2em; text-transform: uppercase;">Who We Are</span>
          <h2 style="font-family: var(--font-heading); font-size: 2.2rem; font-weight: 800; line-height: 1.2;">Unifying Elegance & Innovation</h2>
          <p style="color: var(--text-secondary); max-width: 800px; font-size: 1.05rem;">
            At <strong>${settings.siteName}</strong>, we don't just build websites or systems; we create legacy portfolios. We collaborate with world-class leaders to bring dynamic, responsive design structures to life. Explore our about page or portfolio to see how we forge victories.
          </p>
          <div>
            <a href="#/about" class="glass-btn glass-btn-secondary" style="margin-top: 0.5rem;">
              <span>Read Our Story</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
          </div>
        </div>
      </section>

    </div>
  `;
}
