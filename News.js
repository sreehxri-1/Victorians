/*
  VICTORIANS - News Page Renderer
  Renders blog-like articles index with clickable preview modals for full readings.
*/
window.renderNews = function renderNews() {
  const news = cmsDb.getNews();

  const pageHtml = `
    <div class="page-wrapper container animate-fade-in">
      
      <!-- Header -->
      <header class="section-header">
        <span class="section-subtitle">Announcements</span>
        <h1 class="section-title">News & Updates</h1>
      </header>

      <!-- News Cards Grid -->
      <div class="news-grid" id="news-grid">
        ${news.length === 0 ? `
          <div class="glass-panel" style="padding: 3rem; text-align: center; color: var(--text-secondary); grid-column: 1/-1;">
            No news updates posted yet.
          </div>
        ` : news.map(item => `
          <div class="glass-panel news-card" data-news-id="${item.id}">
            ${item.image ? `
              <div class="news-img-container">
                <img src="${item.image}" alt="${item.title}" class="news-img" loading="lazy" />
              </div>
            ` : ""}
            
            <div class="news-body">
              <span class="news-date">${item.date}</span>
              <h3 class="news-title">${item.title}</h3>
              <p class="news-summary">${item.summary || (item.content.substring(0, 100) + "...")}</p>
              
              <div style="margin-top: 1.5rem; text-align: right;">
                <span class="glass-btn glass-btn-secondary" style="padding: 0.4rem 1rem; font-size: 0.8rem;">
                  Read Article
                </span>
              </div>
            </div>
          </div>
        `).join("")}
      </div>

      <!-- News Article Modal Mount Point -->
      <div id="news-modal-container"></div>

    </div>
  `;

  // Attach card click handlers
  setTimeout(() => {
    const cards = document.querySelectorAll(".news-card");
    cards.forEach(card => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-news-id");
        openNewsModal(id);
      });
    });
  }, 100);

  return pageHtml;
}

function openNewsModal(id) {
  const item = cmsDb.getNews().find(n => n.id === id);
  if (!item) return;

  const container = document.getElementById("news-modal-container");
  if (!container) return;

  container.innerHTML = `
    <div class="details-modal" id="news-modal-overlay">
      <div class="glass-panel details-modal-container animate-fade-in" style="max-width: 680px;">
        <span class="details-modal-close" id="news-modal-close-btn">&times;</span>
        
        ${item.image ? `
          <img src="${item.image}" class="project-detail-img" style="max-height: 280px;" alt="${item.title}" />
        ` : ""}
        
        <span style="font-size: 0.8rem; font-weight: 700; color: var(--accent-gold); letter-spacing: 0.1em; display: block; margin-bottom: 0.4rem;">
          POSTED ON ${item.date}
        </span>
        <h2 style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; margin-bottom: 1.5rem;">${item.title}</h2>
        
        <div style="font-size: 1rem; line-height: 1.8; color: var(--text-secondary); white-space: pre-wrap;">
          ${item.content}
        </div>
        
      </div>
    </div>
  `;

  // Attach modal close events
  const closeBtn = document.getElementById("news-modal-close-btn");
  const overlay = document.getElementById("news-modal-overlay");
  
  const closeModal = () => {
    overlay.style.animation = "pageFadeUp 0.3s reverse forwards";
    setTimeout(() => {
      container.innerHTML = "";
    }, 300);
  };

  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });
}
