/*
  VICTORIANS - Footer Component
  Renders responsive corporate footer with dynamic social media links.
*/
window.renderFooter = function renderFooter() {
  const settings = cmsDb.getSettings();
  const socials = settings.socialLinks || {};

  return `
    <footer class="glass-panel" style="border-radius: 0; border-bottom: none; border-left: none; border-right: none; margin-top: auto; padding: 3rem 0;">
      <div class="container" style="display: flex; flex-direction: column; align-items: center; gap: 1.5rem; text-align: center;">
        <div style="font-family: var(--font-heading); font-weight: 800; font-size: 1.5rem; letter-spacing: 0.2em; color: var(--text-primary);">
          ${settings.siteName}
        </div>
        
        <p style="font-size: 0.9rem; color: var(--text-secondary); max-width: 600px; line-height: 1.5;">
          ${settings.tagline}
        </p>
        
        <div style="display: flex; gap: 1rem; margin: 0.5rem 0;">
          ${socials.facebook ? `
            <a href="${socials.facebook}" target="_blank" class="social-icon-btn" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
          ` : ""}
          ${socials.instagram ? `
            <a href="${socials.instagram}" target="_blank" class="social-icon-btn" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-instagram"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
          ` : ""}
          ${socials.linkedin ? `
            <a href="${socials.linkedin}" target="_blank" class="social-icon-btn" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
          ` : ""}
          ${socials.github ? `
            <a href="${socials.github}" target="_blank" class="social-icon-btn" aria-label="GitHub">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-github"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
          ` : ""}
        </div>
        
        <div style="width: 100px; height: 1px; background: var(--border-color);"></div>
        
        <p style="font-size: 0.8rem; color: var(--text-muted);">
          ${settings.footerText}
        </p>
      </div>
    </footer>
  `;
}
