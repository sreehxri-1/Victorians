window.renderContact = function renderContact() {
  const contact = cmsDb.getContact();
  const settings = cmsDb.getSettings();

  const pageHtml = `
    <div class="page-wrapper container animate-fade-in">
      
      <!-- Header -->
      <header class="section-header">
        <span class="section-subtitle">Reach Out</span>
        <h1 class="section-title">Contact Us</h1>
      </header>

      <div class="contact-grid">
        <!-- Details Column -->
        <div class="contact-details">
          
          <div class="glass-panel" style="padding: 2rem;">
            <h2 style="font-family: var(--font-heading); font-size: 1.4rem; font-weight: 700; margin-bottom: 1.5rem; color: var(--accent-gold);">
              Corporate Headquarters
            </h2>
            
            <div style="display: flex; flex-direction: column; gap: 1.5rem;">
              <div class="contact-item">
                <div class="contact-item-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                </div>
                <div>
                  <h3 class="contact-item-title">Address</h3>
                  <p class="contact-item-val">${contact.address}</p>
                </div>
              </div>

              <div class="contact-item">
                <div class="contact-item-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </div>
                <div>
                  <h3 class="contact-item-title">Phone</h3>
                  <p class="contact-item-val">${contact.phone}</p>
                </div>
              </div>

              <div class="contact-item">
                <div class="contact-item-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </div>
                <div>
                  <h3 class="contact-item-title">Email</h3>
                  <a href="mailto:${contact.email}" class="contact-item-val" style="color: var(--accent-gold);">${contact.email}</a>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Map Embed Frame -->
          ${contact.mapsUrl ? `
            <div class="glass-panel contact-map-card">
              <iframe class="contact-map-iframe" src="${contact.mapsUrl}" allowfullscreen="" loading="lazy"></iframe>
            </div>
          ` : ""}

        </div>

        <!-- Form Column -->
        <div class="glass-panel contact-form-panel">
          <h2 style="font-family: var(--font-heading); font-size: 1.5rem; font-weight: 700; margin-bottom: 2rem;">
            Send A Message
          </h2>
          
          <form id="contact-form-node">
            <div class="contact-form-row">
              <div class="contact-form-group">
                <label for="contact-name" class="glass-label">Your Name</label>
                <input type="text" id="contact-name" class="glass-input" required placeholder="e.g. John Doe" />
              </div>
              
              <div class="contact-form-group">
                <label for="contact-email" class="glass-label">Email Address</label>
                <input type="email" id="contact-email" class="glass-input" required placeholder="name@company.com" />
              </div>
            </div>
            
            <div class="contact-form-group">
              <label for="contact-subject" class="glass-label">Subject</label>
              <input type="text" id="contact-subject" class="glass-input" required placeholder="What is this regarding?" />
            </div>
            
            <div class="contact-form-group">
              <label for="contact-body" class="glass-label">Message details</label>
              <textarea id="contact-body" class="glass-input" required rows="6" placeholder="Describe your inquiry..." style="resize: vertical;"></textarea>
            </div>
            
            <div style="margin-top: 2rem;">
              <button type="submit" class="glass-btn glass-btn-primary" style="width: 100%;">
                <span>Submit Inquiry</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              </button>
            </div>
          </form>
        </div>
      </div>

    </div>
  `;

  return pageHtml;
}

window.initContact = function initContact() {
  const form = document.getElementById("contact-form-node");
  if (form) {
    form.onsubmit = (e) => {
      e.preventDefault();

      const name = document.getElementById("contact-name").value;
      const email = document.getElementById("contact-email").value;
      const subject = document.getElementById("contact-subject").value;
      const body = document.getElementById("contact-body").value;

      // Save into CMS messages database
      cmsDb.addMessage({ name, email, subject, body });

      // Success Feedback
      showToast("Message sent successfully! Our team will contact you shortly.");
      
      // Reset
      form.reset();
    };
  }
};
