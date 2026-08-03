/*
  VICTORIANS - Team Page Renderer
  Displays professional directory list with detailed profile overlay modals & dynamic search.
*/

let teamSearchQuery = "";

window.renderTeam = function renderTeam() {
  const allMembers = cmsDb.getTeam();

  // Filter based on search query
  const filteredMembers = allMembers.filter(m => {
    const q = teamSearchQuery.toLowerCase();
    return (
      m.name.toLowerCase().includes(q) ||
      m.role.toLowerCase().includes(q) ||
      (m.skills || []).some(s => s.toLowerCase().includes(q))
    );
  });

  const pageHtml = `
    <div class="page-wrapper container animate-fade-in">
      
      <!-- Section Title Header -->
      <header class="section-header">
        <span class="section-subtitle">Our Elite Pioneers</span>
        <h1 class="section-title">Meet The Team</h1>
      </header>

      <!-- Filter / Search Row -->
      <div class="team-filters-container">
        <div class="glass-panel team-search-bar" style="padding: 0.2rem; width: 100%;">
          <div style="display: flex; align-items: center; padding-left: 0.8rem;">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--text-muted);"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input type="text" id="team-search-input" class="glass-input" placeholder="Search by name, role, or skill..." value="${teamSearchQuery}" style="border: none; background: transparent; padding: 0.6rem 0.8rem;" />
          </div>
        </div>
        
        <div style="font-size: 0.85rem; color: var(--text-secondary); white-space: nowrap;">
          Showing ${filteredMembers.length} of ${allMembers.length} members
        </div>
      </div>

      <!-- Members Grid -->
      <div class="team-grid" id="team-grid">
        ${filteredMembers.map(member => `
          <div class="glass-panel team-member-card" data-member-id="${member.id}">
            <div class="team-photo-container">
              <img src="${member.photo || 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\' fill=\'%23626270\'%3E%3Crect width=\'100\' height=\'100\' fill=\'%23111116\'/%3E%3Ccircle cx=\'50\' cy=\'40\' r=\'20\' fill=\'%23d4af37\'/%3E%3Cpath d=\'M20 90c0-15 10-25 30-25s30 10 30 25z\' fill=\'%23d4af37\'/%3E%3C/svg%3E'}" alt="${member.name}" class="team-photo" />
            </div>
            <h3 class="team-member-name">${member.name}</h3>
            ${member.designation && member.designation !== "Member" ? `
              <div style="margin-bottom: 0.4rem;">
                <span class="skill-badge" style="background: rgba(212, 175, 55, 0.15); border-color: rgba(212, 175, 55, 0.4); color: var(--accent-gold); font-weight: 700; font-size: 0.75rem; text-transform: uppercase; padding: 0.2rem 0.6rem; border-radius: 30px; display: inline-flex; align-items: center; gap: 0.3rem;">
                  ${member.designation === 'Captain' ? '👑 Captain' : '🛡️ Vice Captain'}
                </span>
              </div>
            ` : ""}
            <div class="team-member-role">${member.role}</div>
            <div class="team-member-qual">${member.qualification}</div>
            
            <div class="team-member-skills">
              ${(member.skills || []).slice(0, 3).map(skill => `
                <span class="skill-badge">${skill}</span>
              `).join("")}
              ${(member.skills || []).length > 3 ? `<span class="skill-badge">+${(member.skills || []).length - 3}</span>` : ""}
            </div>
            
            <div style="margin-top: 1.5rem;">
              <span class="glass-btn glass-btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.8rem; width: 100%;">
                View Full Profile
              </span>
            </div>
          </div>
        `).join("")}
      </div>

      <!-- Hidden Member Details Modal Injection Point -->
      <div id="member-modal-container"></div>

    </div>
  `;

  return pageHtml;
}

// Function to handle opening detail modal
function openMemberModal(id) {
  const member = cmsDb.getTeam().find(m => m.id === id);
  if (!member) return;

  const container = document.getElementById("member-modal-container");
  if (!container) return;

  container.innerHTML = `
    <div class="details-modal" id="member-modal-overlay">
      <div class="glass-panel details-modal-container animate-fade-in">
        <span class="details-modal-close" id="member-modal-close-btn">&times;</span>
        
        <div class="member-detail-grid">
          <div>
            <img src="${member.photo}" class="member-detail-photo" alt="${member.name}" />
            
            <div style="margin-top: 2rem; display: flex; flex-direction: column; gap: 0.6rem; font-size: 0.85rem;">
              <div><strong>Hometown:</strong> <span style="color: var(--text-secondary);">${member.hometown || "N/A"}</span></div>
              <div><strong>Education:</strong> <span style="color: var(--text-secondary);">${member.education || "N/A"}</span></div>
              ${member.phone ? `<div><strong>Phone:</strong> <span style="color: var(--text-secondary);">${member.phone}</span></div>` : ""}
              ${member.email ? `<div><strong>Email:</strong> <a href="mailto:${member.email}" style="color: var(--accent-gold);">${member.email}</a></div>` : ""}
            </div>
          </div>
          
          <div>
            <h2 class="member-detail-name">${member.name}</h2>
            <div class="member-detail-role">
              ${member.role}
              ${member.designation && member.designation !== "Member" ? `
                <span class="skill-badge" style="background: rgba(212,175,55,0.15); border-color: rgba(212,175,55,0.4); color: var(--accent-gold); font-weight: 700; font-size: 0.75rem; text-transform: uppercase; margin-left: 0.5rem; display: inline-flex; align-items: center; gap: 0.2rem; vertical-align: middle;">
                  ${member.designation === 'Captain' ? '👑 Captain' : '🛡️ Vice Captain'}
                </span>
              ` : ""}
            </div>
            
            <div style="margin-bottom: 1.5rem;">
              <h4 style="font-family: var(--font-heading); margin-bottom: 0.5rem; font-size: 0.95rem; color: var(--text-secondary);">Expertise & Skills</h4>
              <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
                ${(member.skills || []).map(skill => `<span class="skill-badge" style="background: rgba(212,175,55,0.08); border-color: rgba(212,175,55,0.25); color: var(--accent-gold);">${skill}</span>`).join("")}
              </div>
            </div>
            
            <div class="member-detail-bio">
              <h4 style="font-family: var(--font-heading); margin-bottom: 0.5rem; font-size: 0.95rem; color: var(--text-secondary);">Biography</h4>
              <p>${member.biography || "No biography provided."}</p>
            </div>
            
            <div class="social-links-row">
              ${member.linkedin ? `
                <a href="${member.linkedin}" target="_blank" class="social-icon-btn" aria-label="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
              ` : ""}
              ${member.github ? `
                <a href="${member.github}" target="_blank" class="social-icon-btn" aria-label="GitHub">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </a>
              ` : ""}
              ${member.instagram ? `
                <a href="${member.instagram}" target="_blank" class="social-icon-btn" aria-label="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
              ` : ""}
              ${member.facebook ? `
                <a href="${member.facebook}" target="_blank" class="social-icon-btn" aria-label="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
              ` : ""}
              ${member.twitter ? `
                <a href="${member.twitter}" target="_blank" class="social-icon-btn" aria-label="Twitter">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
                </a>
              ` : ""}
            </div>
          </div>
        </div>
        
      </div>
    </div>
  `;

  // Attach modal close events
  const closeBtn = document.getElementById("member-modal-close-btn");
  const overlay = document.getElementById("member-modal-overlay");
  
  const closeModal = () => {
    overlay.style.animation = "pageFadeUp 0.3s reverse forwards";
    setTimeout(() => {
      container.innerHTML = "";
    }, 300);
  };

  if (closeBtn) closeBtn.onclick = closeModal;
  if (overlay) {
    overlay.onclick = (e) => {
      if (e.target === overlay) closeModal();
    };
  }
}

window.initTeam = function initTeam() {
  const searchInput = document.getElementById("team-search-input");
  if (searchInput) {
    // Restore cursor focus & value
    const val = searchInput.value;
    searchInput.value = "";
    searchInput.value = val;

    searchInput.oninput = (e) => {
      teamSearchQuery = e.target.value;
      window.location.hash = `#/team?q=${encodeURIComponent(teamSearchQuery)}`;
    };
  }

  const cards = document.querySelectorAll(".team-member-card");
  cards.forEach(card => {
    card.onclick = () => {
      const id = card.getAttribute("data-member-id");
      openMemberModal(id);
    };
  });
};

window.setTeamSearch = function setTeamSearch(q) {
  teamSearchQuery = q || "";
}
