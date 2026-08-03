/*
  VICTORIANS - Gallery Page Renderer
  Renders catalog of images, videos, and albums with modular full-screen Lightbox viewer.
*/

let selectedGalleryFilter = "All"; // All, image, video

window.renderGallery = function renderGallery() {
  const allMedia = cmsDb.getGallery();

  // Filter items
  const filteredMedia = allMedia.filter(m => {
    if (selectedGalleryFilter === "All") return true;
    return m.type === selectedGalleryFilter.toLowerCase();
  });

  // Extract categories and albums for display summaries
  const albums = [...new Set(allMedia.map(m => m.album || "General"))];

  const pageHtml = `
    <div class="page-wrapper container animate-fade-in">
      
      <!-- Header -->
      <header class="section-header">
        <span class="section-subtitle">Visual Index</span>
        <h1 class="section-title">Media Gallery</h1>
      </header>

      <!-- Filter Controls -->
      <div style="display: flex; justify-content: center; gap: 1rem; margin-bottom: 3rem;">
        <button class="portfolio-tab-btn ${selectedGalleryFilter === 'All' ? 'active' : ''}" data-gfilter="All">All Media</button>
        <button class="portfolio-tab-btn ${selectedGalleryFilter === 'Image' ? 'active' : ''}" data-gfilter="Image">Images</button>
        <button class="portfolio-tab-btn ${selectedGalleryFilter === 'Video' ? 'active' : ''}" data-gfilter="Video">Videos</button>
      </div>

      <!-- Media Catalog Grid -->
      <div class="gallery-grid" id="gallery-grid">
        ${filteredMedia.map(media => {
          const isVideo = media.type === "video";
          return `
            <div class="gallery-item" data-media-id="${media.id}">
              ${isVideo ? `
                ${window.isYoutubeUrl(media.url) ? `
                  <img src="${window.getYoutubeThumbnailUrl(media.url)}" alt="${media.title}" style="width:100%; height:100%; object-fit:cover;" loading="lazy" />
                ` : `
                  <video src="${media.url}" muted preload="metadata" style="pointer-events: none;"></video>
                `}
                <div class="video-play-indicator">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                </div>
              ` : `
                <img src="${media.url || 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 400 300\'%3E%3Crect width=\'400\' height=\'300\' fill=\'%23111116\'/%3E%3C/svg%3E'}" alt="${media.title}" loading="lazy" />
              `}
              
              <div class="gallery-item-overlay">
                <h3 class="gallery-item-title">${media.title}</h3>
                <span class="gallery-item-tag">${media.category} • ${media.album || "General"}</span>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <!-- Full-screen Lightbox Overlay Anchor -->
      <div id="lightbox-mount"></div>

    </div>
  `;

  return pageHtml;
}

window.setGalleryFilter = function setGalleryFilter(f) {
  selectedGalleryFilter = f || "All";
}

function openLightbox(id, mediaList) {
  const item = mediaList.find(m => m.id === id);
  if (!item) return;

  const mount = document.getElementById("lightbox-mount");
  if (!mount) return;

  const isVideo = item.type === "video";

  mount.innerHTML = `
    <div class="lightbox-modal animate-fade-in" id="lightbox-overlay">
      <span class="lightbox-close-btn" id="lightbox-close-btn">&times;</span>
      
      <div class="lightbox-content">
        ${isVideo ? `
          ${window.isYoutubeUrl(item.url) ? `
            <iframe src="${window.getYoutubeEmbedUrl(item.url)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="width: 854px; max-width: 90vw; height: 480px; max-height: 60vh; border-radius: 8px; border: 1px solid var(--border-glass);"></iframe>
          ` : `
            <video src="${item.url}" controls autoplay style="max-width: 100%; max-height: 75vh; outline: none;"></video>
          `}
        ` : `
          <img src="${item.url}" alt="${item.title}" style="max-width: 100%; max-height: 75vh;" />
        `}
      </div>
      
      <div class="lightbox-caption">
        <h3 style="font-family: var(--font-heading); font-size: 1.25rem; font-weight: 700; margin-bottom: 0.3rem;">${item.title}</h3>
        <p style="font-size: 0.85rem; color: var(--accent-gold); text-transform: uppercase; font-weight: 700; letter-spacing: 0.05em;">
          ${item.category} • Album: ${item.album || "General"}
        </p>
      </div>
    </div>
  `;

  const overlay = document.getElementById("lightbox-overlay");
  const closeBtn = document.getElementById("lightbox-close-btn");

  const closeBox = () => {
    if (overlay) {
      overlay.style.animation = "pageFadeUp 0.3s reverse forwards";
    }
    setTimeout(() => {
      mount.innerHTML = "";
    }, 300);
  };

  if (closeBtn) closeBtn.onclick = closeBox;
  if (overlay) {
    overlay.onclick = (e) => {
      if (e.target === overlay || e.target.classList.contains("lightbox-content")) {
        closeBox();
      }
    };
  }
}

window.initGallery = function initGallery() {
  // 1. Filter buttons
  const filterBtns = document.querySelectorAll("[data-gfilter]");
  filterBtns.forEach(btn => {
    btn.onclick = () => {
      selectedGalleryFilter = btn.getAttribute("data-gfilter");
      window.location.hash = `#/gallery?filter=${selectedGalleryFilter}`;
    };
  });

  // 2. Click gallery item to open lightbox
  const items = document.querySelectorAll(".gallery-item");
  items.forEach(item => {
    item.onclick = () => {
      const id = item.getAttribute("data-media-id");
      // Find within db directly
      const allMedia = cmsDb.getGallery();
      const catFilter = selectedGalleryFilter;
      const filtered = catFilter === "All" ? allMedia : allMedia.filter(m => m.type === catFilter.toLowerCase());
      openLightbox(id, filtered);
    };
  });
};
