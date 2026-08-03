/*
  VICTORIANS - Works (Portfolio) Page Renderer
  Displays projects portfolio with filters, featured indicators, and drawer panels.
*/
import { cmsDb } from "../context/cms-context.js";

let selectedCategory = "All";
let worksSearchQuery = "";

window.renderWorks = function() {
  const allProjects = cmsDb.getWorks();

  // Deduplicate and get all categories
  const categories = ["All", ...new Set(allProjects.map(p => p.category))];

  // Filter based on query & category
  const filteredProjects = allProjects.filter(p => {
    const q = worksSearchQuery.toLowerCase();
    const matchesSearch = 
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.technologies.some(t => t.toLowerCase().includes(q));
    
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const pageHtml = `
    <div class="page-wrapper container animate-fade-in">
      
      <!-- Header -->
      <header class="section-header">
        <span class="section-subtitle">Our Masterpieces</span>
        <h1 class="section-title">Works Done</h1>
      </header>

      <!-- Search & Filters Row -->
      <div style="display: flex; flex-direction: column; gap: 2rem; margin-bottom: 3rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 1.5rem; flex-wrap: wrap;">
          <!-- Tabs -->
          <div class="portfolio-tabs">
            ${categories.map(cat => `
              <button class="portfolio-tab-btn ${selectedCategory === cat ? 'active' : ''}" data-cat="${cat}">
                ${cat}
              </button>
            `).join("")}
          </div>
          
          <!-- Search -->
          <div class="glass-panel team-search-bar" style="padding: 0.2rem; min-width: 280px;">
            <div style="display: flex; align-items: center; padding-left: 0.8rem;">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--text-muted);"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input type="text" id="works-search-input" class="glass-input" placeholder="Search projects or tech..." value="${worksSearchQuery}" style="border: none; background: transparent; padding: 0.6rem 0.8rem;" />
            </div>
          </div>
        </div>
      </div>

      <!-- Works Grid -->
      <div class="portfolio-grid" id="works-grid">
        ${filteredProjects.map(project => `
          <div class="glass-panel portfolio-card" data-project-id="${project.id}">
            <div class="portfolio-img-container">
              <img src="${project.image || 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 300 200\'%3E%3Crect width=\'300\' height=\'200\' fill=\'%23111116\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%23d4af37\' font-size=\'16\' text-anchor=\'middle\'%3EProject Image%3C/text%3E%3C/svg%3E'}" alt="${project.name}" class="portfolio-img" />
              
              ${project.featured ? `
                <div class="portfolio-featured-badge">Featured</div>
              ` : ""}
            </div>
            
            <div class="portfolio-body">
              <div class="portfolio-cat">${project.category}</div>
              <h3 class="portfolio-title">${project.name}</h3>
              <p class="portfolio-desc">${project.description}</p>
              
              <div class="portfolio-tech-list">
                ${(project.technologies || []).map(t => `<span class="skill-badge">${t}</span>`).join("")}
              </div>
              
              <div class="portfolio-footer-btn" style="margin-top: 1.5rem;">
                <span class="glass-btn glass-btn-secondary" style="padding: 0.5rem 1.2rem; font-size: 0.8rem; width: 100%;">
                  View Project Details
                </span>
              </div>
            </div>
          </div>
        `).join("")}
      </div>

      <!-- Modal drawer inject site -->
      <div id="project-modal-container"></div>

    </div>
  `;

  return pageHtml;
}

// Lightweight re-rendering of hash parameters
function refreshWorksView() {
  window.location.hash = `#/works?cat=${encodeURIComponent(selectedCategory)}&q=${encodeURIComponent(worksSearchQuery)}`;
}

window.setWorksFilters = function setWorksFilters(cat, q) {
  selectedCategory = cat || "All";
  worksSearchQuery = q || "";
}

function openProjectModal(id) {
  const project = cmsDb.getWorks().find(p => p.id === id);
  if (!project) return;

  const container = document.getElementById("project-modal-container");
  if (!container) return;

  container.innerHTML = `
    <div class="details-modal" id="project-modal-overlay">
      <div class="glass-panel details-modal-container animate-fade-in">
        <span class="details-modal-close" id="project-modal-close-btn">&times;</span>
        
        <img src="${project.image}" class="project-detail-img" alt="${project.name}" />
        
        <div class="project-detail-grid">
          <div>
            <h2 style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; margin-bottom: 0.2rem;">${project.name}</h2>
            <div style="font-family: var(--font-heading); font-size: 0.8rem; font-weight: 700; color: var(--accent-gold); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 1.5rem;">
              ${project.category}
            </div>
            
            <div class="project-detail-desc">
              <p>${project.description}</p>
            </div>
            
            <div style="margin-bottom: 1rem;">
              <h4 style="font-family: var(--font-heading); margin-bottom: 0.5rem; font-size: 0.95rem; color: var(--text-secondary);">Technologies Applied</h4>
              <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
                ${(project.technologies || []).map(t => `<span class="skill-badge" style="background: rgba(212,175,55,0.08); border-color: rgba(212,175,55,0.25); color: var(--accent-gold);">${t}</span>`).join("")}
              </div>
            </div>
          </div>
          
          <div>
            <div class="glass-panel" style="padding: 1.5rem; background: rgba(0,0,0,0.15);">
              <h3 style="font-family: var(--font-heading); font-size: 1.1rem; margin-bottom: 1rem; border-bottom: 1px solid var(--border-glass); padding-bottom: 0.5rem;">Project Info</h3>
              
              <div class="project-meta-list">
                <div class="project-meta-item">
                  <span class="project-meta-lbl">Client</span>
                  <span class="project-meta-val">${project.client || "N/A"}</span>
                </div>
                <div class="project-meta-item">
                  <span class="project-meta-lbl">Completed</span>
                  <span class="project-meta-val">${project.completionDate || "N/A"}</span>
                </div>
                <div class="project-meta-item">
                  <span class="project-meta-lbl">Status</span>
                  <span class="project-meta-val" style="color: ${project.status === 'Completed' ? 'var(--toast-success)' : 'var(--accent-gold)'};">
                    ${project.status}
                  </span>
                </div>
              </div>
              
              <div style="margin-top: 1.5rem; display: flex; flex-direction: column; gap: 0.8rem;">
                ${project.projectUrl ? `
                  <a href="${project.projectUrl}" target="_blank" class="glass-btn glass-btn-primary" style="padding: 0.6rem; font-size: 0.85rem; width: 100%;">
                    Live Demo
                  </a>
                ` : ""}
                ${project.githubUrl ? `
                  <a href="${project.githubUrl}" target="_blank" class="glass-btn glass-btn-secondary" style="padding: 0.6rem; font-size: 0.85rem; width: 100%;">
                    GitHub Repository
                  </a>
                ` : ""}
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  `;

  // Attach modal close events
  const closeBtn = document.getElementById("project-modal-close-btn");
  const overlay = document.getElementById("project-modal-overlay");
  
  const closeModal = () => {
    if (overlay) {
      overlay.style.animation = "pageFadeUp 0.3s reverse forwards";
    }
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

window.initWorks = function initWorks() {
  // 1. Search text input
  const searchInput = document.getElementById("works-search-input");
  if (searchInput) {
    // Restore focus and cursor position
    const val = searchInput.value;
    searchInput.value = "";
    searchInput.value = val;
    
    searchInput.oninput = (e) => {
      worksSearchQuery = e.target.value;
      refreshWorksView();
    };
  }

  // 2. Category button tabs
  const tabs = document.querySelectorAll(".portfolio-tab-btn");
  tabs.forEach(tab => {
    tab.onclick = () => {
      selectedCategory = tab.getAttribute("data-cat");
      refreshWorksView();
    };
  });

  // 3. Card click modals
  const cards = document.querySelectorAll(".portfolio-card");
  cards.forEach(card => {
    card.onclick = () => {
      const id = card.getAttribute("data-project-id");
      openProjectModal(id);
    };
  });
};
