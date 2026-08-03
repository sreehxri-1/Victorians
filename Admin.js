/*
  VICTORIANS - Admin Dashboard Panel
  Provides full CRUD forms to manage settings, team records, project listings, media library and contact logs.
*/
let activeTab = "dashboard";
let editingItemId = null;

// Compress and downscale uploaded images to prevent exceeding the browser's 5MB LocalStorage quota limit
function compressImage(file, callback) {
  if (!file.type.startsWith("image/")) {
    const reader = new FileReader();
    reader.onload = (e) => callback(e.target.result);
    reader.readAsDataURL(file);
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const maxWidth = 800;
      const maxHeight = 600;
      let width = img.width;
      let height = img.height;
      
      if (width > height) {
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
      } else {
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }
      }
      
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      
      // Compress to Jpeg (quality: 0.75)
      const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.75);
      callback(compressedDataUrl);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

window.renderAdmin = function renderAdmin(queryTab) {
  // Update active tab if query provided
  if (queryTab) activeTab = queryTab;

  // Verify Auth
  if (!cmsDb.isAdmin()) {
    return renderLoginForm();
  }

  return `
    <div class="page-wrapper container animate-fade-in" style="max-width: 1400px;">
      <header style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; border-bottom: 1px solid var(--border-glass); padding-bottom: 1rem;">
        <div>
          <span style="font-family: var(--font-heading); font-size: 0.8rem; font-weight: 700; color: var(--accent-gold); letter-spacing: 0.2em; text-transform: uppercase;">Control Center</span>
          <h1 style="font-family: var(--font-heading); font-size: 2.2rem; font-weight: 800; margin-top: 0.2rem;">CMS Dashboard</h1>
        </div>
        
        <div>
          <button class="glass-btn glass-btn-secondary" id="admin-logout-btn" style="padding: 0.6rem 1.2rem; font-size: 0.85rem;">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 0.4rem;"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            Sign Out
          </button>
        </div>
      </header>

      <div class="admin-layout">
        <!-- Sidebar Navigation -->
        <aside class="glass-panel admin-sidebar">
          <button class="admin-sidebar-btn ${activeTab === 'dashboard' ? 'active' : ''}" data-tab="dashboard">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
            Overview
          </button>
          
          <button class="admin-sidebar-btn ${activeTab === 'settings' ? 'active' : ''}" data-tab="settings">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
            Site Settings
          </button>

          <button class="admin-sidebar-btn ${activeTab === 'home' ? 'active' : ''}" data-tab="home">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
            Hero Section
          </button>

          <button class="admin-sidebar-btn ${activeTab === 'about' ? 'active' : ''}" data-tab="about">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            About Info
          </button>

          <button class="admin-sidebar-btn ${activeTab === 'team' ? 'active' : ''}" data-tab="team">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            Team Members
          </button>

          <button class="admin-sidebar-btn ${activeTab === 'works' ? 'active' : ''}" data-tab="works">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
            Works Done
          </button>

          <button class="admin-sidebar-btn ${activeTab === 'gallery' ? 'active' : ''}" data-tab="gallery">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
            Gallery
          </button>

          <button class="admin-sidebar-btn ${activeTab === 'achievements' ? 'active' : ''}" data-tab="achievements">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            Achievements
          </button>

          <button class="admin-sidebar-btn ${activeTab === 'news' ? 'active' : ''}" data-tab="news">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            News Updates
          </button>

          <button class="admin-sidebar-btn ${activeTab === 'messages' ? 'active' : ''}" data-tab="messages">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
            Messages Inbox
          </button>

          <button class="admin-sidebar-btn ${activeTab === 'backup' ? 'active' : ''}" data-tab="backup">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
            Backup & Database
          </button>
        </aside>

        <!-- Main Workspace Workspace Area -->
        <main class="glass-panel admin-main-content">
          ${renderActiveTab()}
        </main>
      </div>

      <!-- Modals Injection Zone -->
      <div id="admin-modal-mount"></div>
    </div>
  `;

}

window.initAdmin = function initAdmin(tab) {
  if (tab) activeTab = tab;
  const loginForm = document.getElementById("admin-login-form");
  if (loginForm) {
    loginForm.onsubmit = (e) => {
      e.preventDefault();
      const pwd = document.getElementById("admin-password-input").value;
      const ok = cmsDb.login(pwd);
      if (ok) {
        showToast("Authentication successful! Welcome to the panel.");
        window.location.hash = "#/admin?tab=dashboard";
      } else {
        showToast("Invalid password credential. Try again.", "error");
      }
    };
    return; // Stop here if not logged in
  }

  // Sign out button
  const logoutBtn = document.getElementById("admin-logout-btn");
  if (logoutBtn) {
    logoutBtn.onclick = () => {
      cmsDb.logout();
      showToast("Logged out successfully.");
      window.location.hash = "#/";
    };
  }

  // Sidebar tab buttons
  const tabs = document.querySelectorAll(".admin-sidebar-btn");
  tabs.forEach(btn => {
    btn.onclick = () => {
      const tabName = btn.getAttribute("data-tab");
      window.location.hash = `#/admin?tab=${tabName}`;
    };
  });

  // Attach tab specific listeners
  attachTabListeners();
};

// Render Login Page Gate
function renderLoginForm() {
  return `
    <div class="page-wrapper container animate-fade-in">
      <div class="glass-panel admin-login-wrapper">
        <h2 class="admin-login-logo">VICTORIANS</h2>
        <p style="text-align: center; color: var(--text-secondary); margin-bottom: 2rem; font-size: 0.9rem;">
          Enter credentials to access the site editor
        </p>
        
        <form id="admin-login-form">
          <div class="glass-form-group" style="margin-bottom: 1.5rem;">
            <label for="admin-password-input" class="glass-label">Secret Password</label>
            <input type="password" id="admin-password-input" class="glass-input" placeholder="••••••••" required />
            <span style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem; display: block;">
              Default: <strong>victory2026</strong>
            </span>
          </div>
          
          <button type="submit" class="glass-btn glass-btn-primary" style="width: 100%;">
            Unlock Panel
          </button>
        </form>
      </div>
    </div>
  `;
}

// Switch between tabs
function renderActiveTab() {
  switch (activeTab) {
    case "dashboard":
      return renderDashboardTab();
    case "settings":
      return renderSettingsTab();
    case "home":
      return renderHomeTab();
    case "about":
      return renderAboutTab();
    case "team":
      return renderTeamTab();
    case "works":
      return renderWorksTab();
    case "gallery":
      return renderGalleryTab();
    case "achievements":
      return renderAchievementsTab();
    case "news":
      return renderNewsTab();
    case "messages":
      return renderMessagesTab();
    case "backup":
      return renderBackupTab();
    default:
      return renderDashboardTab();
  }
}

// --- TAB RENDERING BLOCKS ---

function renderDashboardTab() {
  const team = cmsDb.getTeam();
  const works = cmsDb.getWorks();
  const gallery = cmsDb.getGallery();
  const messages = cmsDb.getMessages();

  return `
    <h2 style="font-family: var(--font-heading); margin-bottom: 1.5rem;">Overview Statistics</h2>
    <div class="admin-stats-grid">
      <div class="glass-panel admin-stat-card">
        <div class="admin-stat-num">${works.length}</div>
        <div class="admin-stat-label">Total Projects</div>
      </div>
      <div class="glass-panel admin-stat-card">
        <div class="admin-stat-num">${team.length}</div>
        <div class="admin-stat-label">Team Members</div>
      </div>
      <div class="glass-panel admin-stat-card">
        <div class="admin-stat-num">${gallery.length}</div>
        <div class="admin-stat-label">Gallery items</div>
      </div>
      <div class="glass-panel admin-stat-card" style="border-color: rgba(212,175,55,0.3);">
        <div class="admin-stat-num">${messages.length}</div>
        <div class="admin-stat-label">Inbox Messages</div>
      </div>
    </div>

    <div class="glass-panel" style="padding: 2rem;">
      <h3 style="font-family: var(--font-heading); margin-bottom: 1rem; color: var(--accent-gold);">System Status</h3>
      <p style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: 1rem;">
        Everything is running smoothly! All sections of your website are fully dynamic. Select items in the sidebar to begin editing text, uploading logo, restructuring portfolios, or managing team profiles.
      </p>
      <div style="font-size: 0.85rem; color: var(--text-muted);">
        Environment Mode: <strong>Static CMS SPA (React-inspired Vanilla Modules)</strong><br />
        Database: <strong>LocalStorage (Client-Side)</strong>
      </div>
    </div>
  `;
}

function renderSettingsTab() {
  const settings = cmsDb.getSettings();
  
  return `
    <h2 style="font-family: var(--font-heading); margin-bottom: 1.5rem;">Site Settings</h2>
    
    <form id="settings-form" style="display: flex; flex-direction: column; gap: 1.5rem;">
      <!-- Title & Tagline -->
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
        <div>
          <label class="glass-label">Website Name</label>
          <input type="text" id="set-site-name" class="glass-input" value="${settings.siteName}" required />
        </div>
        <div>
          <label class="glass-label">Text Logo</label>
          <input type="text" id="set-logo-txt" class="glass-input" value="${settings.logoText || ''}" />
        </div>
      </div>

      <div>
        <label class="glass-label">Tagline (Appears in hero badges & footer)</label>
        <input type="text" id="set-tagline" class="glass-input" value="${settings.tagline}" required />
      </div>

      <!-- Image logo upload -->
      <div class="glass-panel" style="padding: 1.5rem;">
        <label class="glass-label">Graphic Logo (Updates instantly)</label>
        <div class="image-upload-preview-wrapper">
          <div class="image-upload-preview" id="logo-preview-box">
            ${settings.logoBase64 ? `<img src="${settings.logoBase64}" />` : '<span style="color: var(--text-muted); font-size: 0.8rem;">No Image</span>'}
          </div>
          <div>
            <input type="file" id="set-logo-file" accept="image/*" style="display: none;" />
            <button type="button" class="glass-btn glass-btn-secondary" id="logo-upload-trigger">Upload Image File</button>
            <button type="button" class="glass-btn glass-btn-danger" id="logo-clear-btn" style="padding: 0.5rem 1rem; font-size: 0.8rem; margin-left: 0.5rem; display: ${settings.logoBase64 ? 'inline-block' : 'none'};">Clear Logo</button>
          </div>
        </div>
      </div>

      <!-- Colors -->
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
        <div>
          <label class="glass-label">Brand Color Accent (Gold)</label>
          <input type="color" id="set-color-gold" class="glass-input" value="${settings.themeColors?.gold || '#d4af37'}" style="height: 50px; padding: 0.2rem;" />
        </div>
        <div>
          <label class="glass-label">Dark Theme Background</label>
          <input type="color" id="set-color-bg" class="glass-input" value="${settings.themeColors?.darkBg || '#0a0a0c'}" style="height: 50px; padding: 0.2rem;" />
        </div>
      </div>

      <!-- Footer text -->
      <div>
        <label class="glass-label">Footer Copyright Text</label>
        <input type="text" id="set-footer" class="glass-input" value="${settings.footerText}" />
      </div>

      <!-- Social links -->
      <div class="glass-panel" style="padding: 1.5rem;">
        <h3 style="font-family: var(--font-heading); font-size: 1.1rem; margin-bottom: 1rem;">Social Integration Links</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
          <div>
            <label class="glass-label">LinkedIn</label>
            <input type="url" id="set-soc-li" class="glass-input" value="${settings.socialLinks?.linkedin || ''}" />
          </div>
          <div>
            <label class="glass-label">GitHub</label>
            <input type="url" id="set-soc-gh" class="glass-input" value="${settings.socialLinks?.github || ''}" />
          </div>
          <div>
            <label class="glass-label">Instagram</label>
            <input type="url" id="set-soc-ig" class="glass-input" value="${settings.socialLinks?.instagram || ''}" />
          </div>
          <div>
            <label class="glass-label">Facebook</label>
            <input type="url" id="set-soc-fb" class="glass-input" value="${settings.socialLinks?.facebook || ''}" />
          </div>
        </div>
      </div>

      <!-- SEO tags -->
      <div class="glass-panel" style="padding: 1.5rem;">
        <h3 style="font-family: var(--font-heading); font-size: 1.1rem; margin-bottom: 1rem;">SEO & Analytics</h3>
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <div>
            <label class="glass-label">Meta Description</label>
            <textarea id="set-seo-desc" class="glass-input" rows="3">${settings.metaDescription}</textarea>
          </div>
          <div>
            <label class="glass-label">Google Analytics ID</label>
            <input type="text" id="set-seo-analytics" class="glass-input" value="${settings.analyticsId || ''}" />
          </div>
        </div>
      </div>

      <div>
        <button type="submit" class="glass-btn glass-btn-primary" style="width: 100%;">Save Settings</button>
      </div>
    </form>
  `;
}

function renderHomeTab() {
  const home = cmsDb.getHome();
  return `
    <h2 style="font-family: var(--font-heading); margin-bottom: 1.5rem;">Hero Section Editor</h2>
    <form id="home-form" style="display: flex; flex-direction: column; gap: 1.5rem;">
      <div>
        <label class="glass-label">Hero Banner Title</label>
        <textarea id="home-hero-title" class="glass-input" rows="3" required>${home.heroTitle}</textarea>
      </div>
      
      <div>
        <label class="glass-label">Hero Subtitle</label>
        <textarea id="home-hero-sub" class="glass-input" rows="4" required>${home.heroSubtitle}</textarea>
      </div>

      <!-- Hero Visual settings -->
      <div class="glass-panel" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
        <h3 style="font-family: var(--font-heading); font-size: 1.1rem; color: var(--accent-gold); margin-bottom: 0.2rem;">Hero Card Graphic / Video</h3>
        <div style="display: grid; grid-template-columns: 1fr; gap: 1rem;">
          <div>
            <label class="glass-label">Visual Media Type</label>
            <select id="home-visual-type" class="glass-input" style="background: rgba(0,0,0,0.25);">
              <option value="logo" ${home.heroVisualType === 'logo' ? 'selected' : ''}>Animated Brand Logo (Spinning Ring + Pulse)</option>
              <option value="gif" ${home.heroVisualType === 'gif' ? 'selected' : ''}>Custom GIF / Image Link</option>
              <option value="video" ${home.heroVisualType === 'video' ? 'selected' : ''}>Custom Video Link (YouTube or MP4)</option>
            </select>
          </div>
          <div>
            <label class="glass-label">Media URL (GIF, Image, MP4, or YouTube Link)</label>
            <input type="text" id="home-visual-url" class="glass-input" value="${home.heroVisualUrl || ''}" placeholder="https://example.com/animation.gif or YouTube link" />
            <span style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.3rem; display: block;">
              Choose 'Animated Brand Logo' to use your custom gold crown logo with premium spin rings, or paste a custom URL above to override it.
            </span>
          </div>
        </div>
      </div>

      <!-- Hero Background Loop Video settings -->
      <div class="glass-panel" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
        <h3 style="font-family: var(--font-heading); font-size: 1.1rem; color: var(--accent-gold); margin-bottom: 0.2rem;">Hero Section Background Video</h3>
        <div>
          <label class="glass-label">Background Loop Video URL (YouTube or MP4 Link)</label>
          <input type="text" id="home-bg-video" class="glass-input" value="${home.heroBgVideoUrl || ''}" placeholder="https://example.com/background.mp4 or YouTube link" />
          <span style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.3rem; display: block;">
            Pasts an MP4 URL or YouTube watch link to play a subtle looping background video behind the entire Hero section. Leave empty to disable.
          </span>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
        <div>
          <label class="glass-label">Primary Button Text</label>
          <input type="text" id="home-cta-p-txt" class="glass-input" value="${home.ctaPrimaryText || ''}" />
        </div>
        <div>
          <label class="glass-label">Primary Redirect Url</label>
          <input type="text" id="home-cta-p-url" class="glass-input" value="${home.ctaPrimaryUrl || ''}" placeholder="#/works" />
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
        <div>
          <label class="glass-label">Secondary Button Text</label>
          <input type="text" id="home-cta-s-txt" class="glass-input" value="${home.ctaSecondaryText || ''}" />
        </div>
        <div>
          <label class="glass-label">Secondary Redirect Url</label>
          <input type="text" id="home-cta-s-url" class="glass-input" value="${home.ctaSecondaryUrl || ''}" placeholder="#/contact" />
        </div>
      </div>

      <div>
        <button type="submit" class="glass-btn glass-btn-primary" style="width: 100%;">Save Hero Details</button>
      </div>
    </form>
  `;
}

function renderAboutTab() {
  const about = cmsDb.getAbout();
  return `
    <h2 style="font-family: var(--font-heading); margin-bottom: 1.5rem;">About Content Editor</h2>
    
    <form id="about-form" style="display: flex; flex-direction: column; gap: 1.5rem;">
      <div>
        <label class="glass-label">Our Mission</label>
        <textarea id="about-mission" class="glass-input" rows="3" required>${about.mission}</textarea>
      </div>

      <div>
        <label class="glass-label">Our Vision</label>
        <textarea id="about-vision" class="glass-input" rows="3" required>${about.vision}</textarea>
      </div>

      <div>
        <label class="glass-label">Team Story Biography</label>
        <textarea id="about-story" class="glass-input" rows="6" required>${about.story}</textarea>
      </div>

      <!-- Objectives editor (comma separated simple list representation) -->
      <div>
        <label class="glass-label">Objectives (Enter each objective on a new line)</label>
        <textarea id="about-objectives" class="glass-input" rows="5" required>${(about.objectives || []).join("\n")}</textarea>
      </div>

      <div>
        <button type="submit" class="glass-btn glass-btn-primary" style="width: 100%;">Save About Details</button>
      </div>
    </form>
  `;
}

function renderTeamTab() {
  const team = cmsDb.getTeam();

  return `
    <div class="admin-list-header">
      <h2 class="admin-list-title">Team Members</h2>
      <button class="glass-btn glass-btn-primary" style="padding: 0.5rem 1rem; font-size: 0.85rem;" id="add-team-btn">
        + Add New Member
      </button>
    </div>

    <div class="admin-table-container">
      <table class="admin-table">
        <thead>
          <tr>
            <th>Photo</th>
            <th>Name</th>
            <th>Role</th>
            <th>Skills</th>
            <th>Order</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${team.map(member => `
            <tr>
              <td>
                <img src="${member.photo}" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover; border: 1px solid var(--border-glass);" />
              </td>
              <td style="font-weight: 600;">${member.name}</td>
              <td style="color: var(--text-secondary); font-size: 0.9rem;">${member.role}</td>
              <td>
                <div style="display: flex; gap: 0.2rem; flex-wrap: wrap;">
                  ${(member.skills || []).slice(0, 2).map(s => `<span class="skill-badge">${s}</span>`).join("")}
                  ${(member.skills || []).length > 2 ? `<span style="font-size: 0.7rem; color: var(--text-muted);">+${(member.skills || []).length - 2}</span>` : ""}
                </div>
              </td>
              <td>
                <div style="display: flex; gap: 0.3rem;">
                  <button class="admin-mini-btn order-team-up-btn" data-id="${member.id}">↑</button>
                  <button class="admin-mini-btn order-team-down-btn" data-id="${member.id}">↓</button>
                  <span style="font-size: 0.8rem; line-height: 2.2;">(${member.order})</span>
                </div>
              </td>
              <td>
                <div class="admin-action-btns">
                  <button class="admin-mini-btn edit-team-btn" data-id="${member.id}" title="Edit">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                  </button>
                  <button class="admin-mini-btn admin-mini-btn-danger delete-team-btn" data-id="${member.id}" title="Delete">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  </button>
                </div>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderWorksTab() {
  const works = cmsDb.getWorks();

  return `
    <div class="admin-list-header">
      <h2 class="admin-list-title">Portfolio Projects</h2>
      <button class="glass-btn glass-btn-primary" style="padding: 0.5rem 1rem; font-size: 0.85rem;" id="add-work-btn">
        + Create Project
      </button>
    </div>

    <div class="admin-table-container">
      <table class="admin-table">
        <thead>
          <tr>
            <th>Thumbnail</th>
            <th>Name</th>
            <th>Category</th>
            <th>Client</th>
            <th>Status</th>
            <th>Featured</th>
            <th>Order</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${works.map(p => `
            <tr>
              <td>
                <img src="${p.image}" style="width: 55px; height: 35px; border-radius: 4px; object-fit: cover; border: 1px solid var(--border-glass);" />
              </td>
              <td style="font-weight: 600;">${p.name}</td>
              <td style="color: var(--text-secondary); font-size: 0.9rem;">${p.category}</td>
              <td style="font-size: 0.9rem;">${p.client || 'N/A'}</td>
              <td>
                <span class="skill-badge" style="color: ${p.status === 'Completed' ? 'var(--toast-success)' : 'var(--accent-gold)'};">
                  ${p.status}
                </span>
              </td>
              <td>
                <input type="checkbox" class="featured-toggle-cb" data-id="${p.id}" ${p.featured ? 'checked' : ''} />
              </td>
              <td>
                <div style="display: flex; gap: 0.3rem;">
                  <button class="admin-mini-btn order-work-up-btn" data-id="${p.id}">↑</button>
                  <button class="admin-mini-btn order-work-down-btn" data-id="${p.id}">↓</button>
                </div>
              </td>
              <td>
                <div class="admin-action-btns">
                  <button class="admin-mini-btn edit-work-btn" data-id="${p.id}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                  </button>
                  <button class="admin-mini-btn admin-mini-btn-danger delete-work-btn" data-id="${p.id}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  </button>
                </div>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderGalleryTab() {
  const gallery = cmsDb.getGallery();

  return `
    <div class="admin-list-header">
      <h2 class="admin-list-title">Media Library</h2>
      <button class="glass-btn glass-btn-primary" style="padding: 0.5rem 1rem; font-size: 0.85rem;" id="add-gallery-btn">
        + Upload Media
      </button>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 1.5rem;">
      ${gallery.map(item => `
        <div class="glass-panel" style="padding: 0.8rem; position: relative;">
          <div style="height: 120px; border-radius: 6px; overflow: hidden; background: #000; border: 1px solid var(--border-glass);">
            ${item.type === 'video' ? `
              ${window.isYoutubeUrl(item.url) ? `
                <div style="width:100%; height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; background:#111; color:var(--accent-gold); font-size:0.75rem; font-weight:700;">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="red" stroke="currentColor" stroke-width="1.5" style="margin-bottom:0.3rem;"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"></path><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon></svg>
                  YouTube Link
                </div>
              ` : `
                <video src="${item.url}" muted style="width:100%; height:100%; object-fit:cover;"></video>
              `}
            ` : `
              <img src="${item.url}" style="width:100%; height:100%; object-fit:cover;" />
            `}
          </div>
          <div style="margin-top: 0.6rem;">
            <div style="font-size: 0.85rem; font-weight:700; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${item.title}</div>
            <div style="font-size: 0.7rem; color: var(--accent-gold);">${item.category} • ${item.album}</div>
          </div>
          <div style="position: absolute; top: 1.2rem; right: 1.2rem; display: flex; gap: 0.4rem;">
            <button class="admin-mini-btn edit-gallery-btn" data-id="${item.id}" style="background: rgba(0,0,0,0.65); border:none; padding: 0.3rem;">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
            </button>
            <button class="admin-mini-btn admin-mini-btn-danger delete-gallery-btn" data-id="${item.id}" style="background: rgba(0,0,0,0.65); border:none; padding: 0.3rem;">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderAchievementsTab() {
  const ach = cmsDb.getAchievements();

  return `
    <div class="admin-list-header">
      <h2 class="admin-list-title">Achievements Timeline</h2>
      <button class="glass-btn glass-btn-primary" id="add-ach-btn" style="padding: 0.5rem 1rem; font-size: 0.85rem;">
        + Add Achievement
      </button>
    </div>

    <div class="admin-table-container">
      <table class="admin-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Title</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${ach.map(item => `
            <tr>
              <td style="font-weight:600; font-size:0.9rem;">${item.date}</td>
              <td><span class="skill-badge">${item.type}</span></td>
              <td style="font-weight: 600;">${item.title}</td>
              <td style="font-size:0.85rem; color: var(--text-secondary); max-width: 300px; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">${item.description}</td>
              <td>
                <div class="admin-action-btns">
                  <button class="admin-mini-btn edit-ach-btn" data-id="${item.id}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                  </button>
                  <button class="admin-mini-btn admin-mini-btn-danger delete-ach-btn" data-id="${item.id}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  </button>
                </div>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderNewsTab() {
  const news = cmsDb.getNews();

  return `
    <div class="admin-list-header">
      <h2 class="admin-list-title">News & Blog Updates</h2>
      <button class="glass-btn glass-btn-primary" id="add-news-btn" style="padding: 0.5rem 1rem; font-size: 0.85rem;">
        + Create Post
      </button>
    </div>

    <div class="admin-table-container">
      <table class="admin-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Date</th>
            <th>Title</th>
            <th>Summary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${news.map(item => `
            <tr>
              <td>
                ${item.image ? `<img src="${item.image}" style="width: 50px; height: 35px; border-radius: 4px; object-fit: cover;" />` : `<span style="font-size:0.7rem; color:var(--text-muted);">None</span>`}
              </td>
              <td style="font-size:0.9rem;">${item.date}</td>
              <td style="font-weight:600;">${item.title}</td>
              <td style="font-size:0.85rem; color: var(--text-secondary); max-width: 250px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${item.summary}</td>
              <td>
                <div class="admin-action-btns">
                  <button class="admin-mini-btn edit-news-btn" data-id="${item.id}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                  </button>
                  <button class="admin-mini-btn admin-mini-btn-danger delete-news-btn" data-id="${item.id}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  </button>
                </div>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderMessagesTab() {
  const msgs = cmsDb.getMessages();

  return `
    <h2 style="font-family: var(--font-heading); margin-bottom: 1.5rem;">Contact Messages Inbox</h2>
    
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      ${msgs.length === 0 ? `
        <div class="glass-panel" style="padding: 3rem; text-align: center; color: var(--text-secondary);">
          Your inbox is currently empty. Submitted contact forms will appear here.
        </div>
      ` : msgs.map(msg => {
        const time = new Date(msg.date).toLocaleString();
        return `
          <div class="glass-panel admin-msg-card">
            <div class="admin-msg-header">
              <div>
                <span class="admin-msg-sender">${msg.name}</span>
                <span style="color: var(--text-muted); font-size:0.8rem; margin-left: 0.5rem;"><a href="mailto:${msg.email}" style="color: var(--accent-gold);">${msg.email}</a></span>
              </div>
              <div style="display: flex; gap: 0.8rem; align-items:center;">
                <span class="admin-msg-time">${time}</span>
                <button class="admin-mini-btn admin-mini-btn-danger delete-msg-btn" data-id="${msg.id}">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>
              </div>
            </div>
            <div style="font-weight:600; margin-bottom: 0.4rem; font-size: 0.95rem;">Subject: ${msg.subject}</div>
            <p class="admin-msg-body">${msg.body}</p>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function renderBackupTab() {
  return `
    <h2 style="font-family: var(--font-heading); margin-bottom: 1.5rem;">Backup & Database Management</h2>
    
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div class="glass-panel" style="padding: 2rem;">
        <h3 style="font-family: var(--font-heading); font-size: 1.15rem; margin-bottom: 0.8rem; color: var(--accent-gold);">Export Data</h3>
        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.5rem;">
          Download your entire customized site layout, settings, team configurations, project uploads, and gallery directories into a single compact JSON file.
        </p>
        <button class="glass-btn glass-btn-primary" id="db-export-btn">Download Backup (JSON)</button>
      </div>

      <div class="glass-panel" style="padding: 2rem;">
        <h3 style="font-family: var(--font-heading); font-size: 1.15rem; margin-bottom: 0.8rem; color: var(--accent-gold);">Import Data</h3>
        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.5rem;">
          Restore settings from a previously saved JSON database backup. Warning: This will overwrite all your current modifications.
        </p>
        
        <div style="display: flex; align-items: center; gap: 1rem;">
          <input type="file" id="db-import-file" accept=".json" style="display:none;" />
          <button class="glass-btn glass-btn-secondary" id="db-import-trigger">Upload JSON Backup</button>
        </div>
      </div>

      <div class="glass-panel" style="padding: 2rem; border-color: rgba(239, 68, 68, 0.3);">
        <h3 style="font-family: var(--font-heading); font-size: 1.15rem; margin-bottom: 0.8rem; color: #ef4444;">Reset System</h3>
        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.5rem;">
          Clears all changes and restores VICTORIANS to the default professional mock template.
        </p>
        <button class="glass-btn glass-btn-danger" id="db-reset-btn">Reset to Default Data</button>
      </div>
    </div>
  `;
}

// --- CONTROLLERS & SUBMISSIONS HANDLERS ---

function attachTabListeners() {
  // Settings Form Submit
  if (activeTab === "settings") {
    const form = document.getElementById("settings-form");
    const logoTrigger = document.getElementById("logo-upload-trigger");
    const logoInput = document.getElementById("set-logo-file");
    const logoClear = document.getElementById("logo-clear-btn");
    let logoData = cmsDb.getSettings().logoBase64;

    if (logoTrigger && logoInput) {
      logoTrigger.addEventListener("click", () => logoInput.click());
      
      logoInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
          compressImage(file, (compressedData) => {
            logoData = compressedData;
            const preview = document.getElementById("logo-preview-box");
            if (preview) preview.innerHTML = `<img src="${logoData}" />`;
            if (logoClear) logoClear.style.display = "inline-block";
          });
        }
      });
    }

    if (logoClear) {
      logoClear.addEventListener("click", () => {
        logoData = "";
        const preview = document.getElementById("logo-preview-box");
        if (preview) preview.innerHTML = '<span style="color: var(--text-muted); font-size: 0.8rem;">No Image</span>';
        logoClear.style.display = "none";
      });
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const siteName = document.getElementById("set-site-name").value;
        const logoText = document.getElementById("set-logo-txt").value;
        const tagline = document.getElementById("set-tagline").value;
        const goldColor = document.getElementById("set-color-gold").value;
        const bgColor = document.getElementById("set-color-bg").value;
        const footerText = document.getElementById("set-footer").value;
        const metaDescription = document.getElementById("set-seo-desc").value;
        const analyticsId = document.getElementById("set-seo-analytics").value;
        
        const linkedin = document.getElementById("set-soc-li").value;
        const github = document.getElementById("set-soc-gh").value;
        const instagram = document.getElementById("set-soc-ig").value;
        const facebook = document.getElementById("set-soc-fb").value;

        cmsDb.updateSettings({
          siteName,
          logoText,
          tagline,
          logoBase64: logoData,
          themeColors: { gold: goldColor, darkBg: bgColor },
          footerText,
          metaDescription,
          analyticsId,
          socialLinks: { linkedin, github, instagram, facebook }
        });

        showToast("Settings updated successfully! Logo changes applied.");
        // Rerender dashboard header/footer
        window.location.reload();
      });
    }
  }

  // Hero Section Form
  if (activeTab === "home") {
    const form = document.getElementById("home-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const heroTitle = document.getElementById("home-hero-title").value;
        const heroSubtitle = document.getElementById("home-hero-sub").value;
        const ctaPrimaryText = document.getElementById("home-cta-p-txt").value;
        const ctaPrimaryUrl = document.getElementById("home-cta-p-url").value;
        const ctaSecondaryText = document.getElementById("home-cta-s-txt").value;
        const ctaSecondaryUrl = document.getElementById("home-cta-s-url").value;
        const heroVisualType = document.getElementById("home-visual-type").value;
        const heroVisualUrl = document.getElementById("home-visual-url").value.trim();
        const heroBgVideoUrl = document.getElementById("home-bg-video").value.trim();

        cmsDb.updateHome({
          heroTitle,
          heroSubtitle,
          ctaPrimaryText,
          ctaPrimaryUrl,
          ctaSecondaryText,
          ctaSecondaryUrl,
          heroVisualType,
          heroVisualUrl,
          heroBgVideoUrl
        });

        showToast("Hero section elements saved!");
      });
    }
  }

  // About Page Form
  if (activeTab === "about") {
    const form = document.getElementById("about-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const mission = document.getElementById("about-mission").value;
        const vision = document.getElementById("about-vision").value;
        const story = document.getElementById("about-story").value;
        const objectives = document.getElementById("about-objectives").value.split("\n").filter(o => o.trim() !== "");

        cmsDb.updateAbout({
          mission,
          vision,
          story,
          objectives
        });

        showToast("About core values saved!");
      });
    }
  }

  // Team CRUD
  // Team CRUD
  if (activeTab === "team") {
    const addTeamBtn = document.getElementById("add-team-btn");
    if (addTeamBtn) {
      addTeamBtn.onclick = () => openTeamModalForm(null);
    }
    
    document.querySelectorAll(".edit-team-btn").forEach(btn => {
      btn.onclick = () => {
        openTeamModalForm(btn.getAttribute("data-id"));
      };
    });

    document.querySelectorAll(".delete-team-btn").forEach(btn => {
      btn.onclick = () => {
        if (confirm("Are you sure you want to delete this member?")) {
          cmsDb.deleteTeamMember(btn.getAttribute("data-id"));
          showToast("Member removed.");
          window.location.hash = "#/admin?tab=team";
        }
      };
    });

    document.querySelectorAll(".order-team-up-btn").forEach(btn => {
      btn.onclick = () => {
        cmsDb.reorderTeam(btn.getAttribute("data-id"), "up");
        window.location.hash = "#/admin?tab=team";
      };
    });
    document.querySelectorAll(".order-team-down-btn").forEach(btn => {
      btn.onclick = () => {
        cmsDb.reorderTeam(btn.getAttribute("data-id"), "down");
        window.location.hash = "#/admin?tab=team";
      };
    });
  }

  // Works CRUD
  if (activeTab === "works") {
    const addWorkBtn = document.getElementById("add-work-btn");
    if (addWorkBtn) {
      addWorkBtn.onclick = () => openWorkModalForm(null);
    }
    
    document.querySelectorAll(".edit-work-btn").forEach(btn => {
      btn.onclick = () => {
        openWorkModalForm(btn.getAttribute("data-id"));
      };
    });

    document.querySelectorAll(".delete-work-btn").forEach(btn => {
      btn.onclick = () => {
        if (confirm("Delete this portfolio project?")) {
          cmsDb.deleteProject(btn.getAttribute("data-id"));
          showToast("Project deleted.");
          window.location.hash = "#/admin?tab=works";
        }
      };
    });

    document.querySelectorAll(".featured-toggle-cb").forEach(cb => {
      cb.onchange = () => {
        const id = cb.getAttribute("data-id");
        const project = cmsDb.getWorks().find(p => p.id === id);
        if (project) {
          project.featured = cb.checked;
          cmsDb.saveProject(project);
          showToast(cb.checked ? "Project pinned as Featured." : "Removed from Featured.");
        }
      };
    });

    document.querySelectorAll(".order-work-up-btn").forEach(btn => {
      btn.onclick = () => {
        cmsDb.reorderWorks(btn.getAttribute("data-id"), "up");
        window.location.hash = "#/admin?tab=works";
      };
    });
    document.querySelectorAll(".order-work-down-btn").forEach(btn => {
      btn.onclick = () => {
        cmsDb.reorderWorks(btn.getAttribute("data-id"), "down");
        window.location.hash = "#/admin?tab=works";
      };
    });
  }

  // Gallery CRUD
  if (activeTab === "gallery") {
    const addGalleryBtn = document.getElementById("add-gallery-btn");
    if (addGalleryBtn) {
      addGalleryBtn.onclick = () => openGalleryModalForm();
    }

    document.querySelectorAll(".edit-gallery-btn").forEach(btn => {
      btn.onclick = () => {
        openGalleryModalForm(btn.getAttribute("data-id"));
      };
    });

    document.querySelectorAll(".delete-gallery-btn").forEach(btn => {
      btn.onclick = () => {
        if (confirm("Delete this media item?")) {
          cmsDb.deleteGalleryItem(btn.getAttribute("data-id"));
          showToast("Media removed.");
          window.location.hash = "#/admin?tab=gallery";
        }
      };
    });
  }

  // Achievements CRUD
  if (activeTab === "achievements") {
    const addAchBtn = document.getElementById("add-ach-btn");
    if (addAchBtn) {
      addAchBtn.onclick = () => openAchModalForm(null);
    }
    
    document.querySelectorAll(".edit-ach-btn").forEach(btn => {
      btn.onclick = () => {
        openAchModalForm(btn.getAttribute("data-id"));
      };
    });

    document.querySelectorAll(".delete-ach-btn").forEach(btn => {
      btn.onclick = () => {
        if (confirm("Delete achievement milestone?")) {
          cmsDb.deleteAchievement(btn.getAttribute("data-id"));
          showToast("Achievement removed.");
          window.location.hash = "#/admin?tab=achievements";
        }
      };
    });
  }

  // News CRUD
  if (activeTab === "news") {
    const addNewsBtn = document.getElementById("add-news-btn");
    if (addNewsBtn) {
      addNewsBtn.onclick = () => openNewsModalForm(null);
    }
    
    document.querySelectorAll(".edit-news-btn").forEach(btn => {
      btn.onclick = () => {
        openNewsModalForm(btn.getAttribute("data-id"));
      };
    });

    document.querySelectorAll(".delete-news-btn").forEach(btn => {
      btn.onclick = () => {
        if (confirm("Delete this blog article?")) {
          cmsDb.deleteNewsItem(btn.getAttribute("data-id"));
          showToast("Article deleted.");
          window.location.hash = "#/admin?tab=news";
        }
      };
    });
  }

  // Messages CRUD
  if (activeTab === "messages") {
    document.querySelectorAll(".delete-msg-btn").forEach(btn => {
      btn.onclick = () => {
        cmsDb.deleteMessage(btn.getAttribute("data-id"));
        showToast("Message deleted from inbox.");
        window.location.hash = "#/admin?tab=messages";
      };
    });
  }

  // Backup & DB Operations
  if (activeTab === "backup") {
    const exportBtn = document.getElementById("db-export-btn");
    const importTrigger = document.getElementById("db-import-trigger");
    const importInput = document.getElementById("db-import-file");
    const resetBtn = document.getElementById("db-reset-btn");

    if (exportBtn) {
      exportBtn.onclick = () => {
        const json = cmsDb.exportBackup();
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement("a");
        a.href = url;
        a.download = `victorians_cms_backup_${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showToast("Backup JSON file generated!");
      };
    }

    if (importTrigger && importInput) {
      importTrigger.onclick = () => importInput.click();
      
      importInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
            const success = cmsDb.importBackup(event.target.result);
            if (success) {
              showToast("Database restored successfully!");
              window.location.reload();
            } else {
              showToast("Import failed. Invalid JSON structure.", "error");
            }
          };
          reader.readAsText(file);
        }
      };
    }

    if (resetBtn) {
      resetBtn.onclick = () => {
        if (confirm("DANGER! This will delete all customized files, members, and portfolio items, returning the database to defaults. Continue?")) {
          cmsDb.resetToDefault();
          showToast("System returned to factory defaults.");
          window.location.reload();
        }
      };
    }
  }
}

// --- MODAL FORMS RENDERING (CREATING & EDITING DETAILS) ---

// 1. Team Modal Form
function openTeamModalForm(id) {
  editingItemId = id;
  const member = id ? cmsDb.getTeam().find(m => m.id === id) : {};
  const mount = document.getElementById("admin-modal-mount");
  if (!mount) return;

  let photoData = member.photo || "";

  mount.innerHTML = `
    <div class="admin-modal-overlay">
      <div class="glass-panel admin-modal-container animate-fade-in">
        <div class="admin-modal-header">
          <h3 class="admin-modal-title">${id ? 'Edit Team Member' : 'Add Team Member'}</h3>
          <span class="admin-modal-close" id="close-modal-form">&times;</span>
        </div>
        
        <form id="team-modal-form" style="display: flex; flex-direction: column; gap: 1.2rem;">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div>
              <label class="glass-label">Full Name</label>
              <input type="text" id="m-name" class="glass-input" value="${member.name || ''}" required />
            </div>
            <div>
              <label class="glass-label">Role Title</label>
              <input type="text" id="m-role" class="glass-input" value="${member.role || ''}" required />
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div>
              <label class="glass-label">Designation / Badge</label>
              <select id="m-designation" class="glass-input" style="background: rgba(0,0,0,0.25);">
                <option value="Member" ${member.designation === 'Member' ? 'selected' : ''}>General Member</option>
                <option value="Captain" ${member.designation === 'Captain' ? 'selected' : ''}>Captain</option>
                <option value="Vice Captain" ${member.designation === 'Vice Captain' ? 'selected' : ''}>Vice Captain</option>
              </select>
            </div>
            <div>
              <label class="glass-label">Skills (Comma separated list)</label>
              <input type="text" id="m-skills" class="glass-input" value="${(member.skills || []).join(', ')}" placeholder="React, CSS, Go" />
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div>
              <label class="glass-label">Qualification</label>
              <input type="text" id="m-qual" class="glass-input" value="${member.qualification || ''}" placeholder="Ph.D. in CS" />
            </div>
            <div>
              <label class="glass-label">Education / School</label>
              <input type="text" id="m-edu" class="glass-input" value="${member.education || ''}" placeholder="MIT" />
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div>
              <label class="glass-label">Hometown</label>
              <input type="text" id="m-home" class="glass-input" value="${member.hometown || ''}" placeholder="Chicago, IL" />
            </div>
            <div>
              <label class="glass-label">Phone Number (Optional)</label>
              <input type="text" id="m-phone" class="glass-input" value="${member.phone || ''}" />
            </div>
          </div>

          <div>
            <label class="glass-label">Short Biography</label>
            <textarea id="m-bio" class="glass-input" rows="3">${member.biography || ''}</textarea>
          </div>

          <!-- Social link addresses -->
          <div class="glass-panel" style="padding: 1rem; background: rgba(0,0,0,0.15);">
            <h4 style="font-family: var(--font-heading); font-size: 0.9rem; margin-bottom: 0.8rem; color: var(--accent-gold);">Social Profiles</h4>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div>
                <label class="glass-label">LinkedIn URL</label>
                <input type="url" id="m-li" class="glass-input" value="${member.linkedin || ''}" placeholder="https://linkedin.com/in/..." />
              </div>
              <div>
                <label class="glass-label">GitHub URL</label>
                <input type="url" id="m-gh" class="glass-input" value="${member.github || ''}" placeholder="https://github.com/..." />
              </div>
              <div>
                <label class="glass-label">Instagram URL</label>
                <input type="url" id="m-ig" class="glass-input" value="${member.instagram || ''}" placeholder="https://instagram.com/..." />
              </div>
              <div>
                <label class="glass-label">Facebook URL</label>
                <input type="url" id="m-fb" class="glass-input" value="${member.facebook || ''}" placeholder="https://facebook.com/..." />
              </div>
            </div>
            <div style="margin-top: 1rem;">
              <label class="glass-label">Twitter/X URL</label>
              <input type="url" id="m-tw" class="glass-input" value="${member.twitter || ''}" placeholder="https://x.com/..." />
            </div>
            <div style="margin-top: 1rem;">
              <label class="glass-label">Email Address</label>
              <input type="email" id="m-email" class="glass-input" value="${member.email || ''}" placeholder="name@victorians.com" />
            </div>
          </div>

          <!-- Image upload -->
          <div>
            <label class="glass-label">Profile Image</label>
            <div class="image-upload-preview-wrapper">
              <div class="image-upload-preview" id="m-preview-box">
                ${photoData ? `<img src="${photoData}" />` : '<span style="color: var(--text-muted); font-size: 0.8rem;">No Photo</span>'}
              </div>
              <div>
                <input type="file" id="m-file" accept="image/*" style="display: none;" />
                <button type="button" class="glass-btn glass-btn-secondary" id="m-upload-trigger">Upload photo</button>
              </div>
            </div>
          </div>

          <div class="admin-modal-footer">
            <button type="button" class="glass-btn glass-btn-secondary" id="cancel-modal-form">Cancel</button>
            <button type="submit" class="glass-btn glass-btn-primary">Save Member</button>
          </div>
        </form>
      </div>
    </div>
  `;

  // Attach upload FileReader
  const fileInput = document.getElementById("m-file");
  const trigger = document.getElementById("m-upload-trigger");
  if (trigger && fileInput) {
    trigger.onclick = () => fileInput.click();
    fileInput.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        compressImage(file, (compressedData) => {
          photoData = compressedData;
          const preview = document.getElementById("m-preview-box");
          if (preview) preview.innerHTML = `<img src="${photoData}" />`;
        });
      }
    };
  }

  // Cancel & Submit Handlers
  const modalForm = document.getElementById("team-modal-form");
  const close = () => { mount.innerHTML = ""; };

  const closeBtn = document.getElementById("close-modal-form");
  const cancelBtn = document.getElementById("cancel-modal-form");
  if (closeBtn) closeBtn.onclick = close;
  if (cancelBtn) cancelBtn.onclick = close;

  if (modalForm) {
    modalForm.onsubmit = (e) => {
      e.preventDefault();
      const name = document.getElementById("m-name").value;
      const role = document.getElementById("m-role").value;
      const designation = document.getElementById("m-designation").value;
      const qualification = document.getElementById("m-qual").value;
      const education = document.getElementById("m-edu").value;
      const hometown = document.getElementById("m-home").value;
      const skills = document.getElementById("m-skills").value.split(",").map(s => s.trim()).filter(s => s !== "");
      const biography = document.getElementById("m-bio").value;
      
      const linkedin = document.getElementById("m-li").value;
      const github = document.getElementById("m-gh").value;
      const instagram = document.getElementById("m-ig").value;
      const facebook = document.getElementById("m-fb").value;
      const twitter = document.getElementById("m-tw").value;
      const email = document.getElementById("m-email").value;
      const phone = document.getElementById("m-phone").value;

      cmsDb.saveTeamMember({
        id: editingItemId,
        name,
        role,
        designation,
        qualification,
        education,
        hometown,
        skills,
        biography,
        linkedin,
        github,
        instagram,
        facebook,
        twitter,
        email,
        phone,
        photo: photoData,
        order: member.order
      });

      showToast("Team member profile saved.");
      close();
      window.location.hash = "#/admin?tab=team";
    };
  }
}

// 2. Works Modal Form
function openWorkModalForm(id) {
  editingItemId = id;
  const project = id ? cmsDb.getWorks().find(p => p.id === id) : {};
  const mount = document.getElementById("admin-modal-mount");
  if (!mount) return;

  let imgData = project.image || "";

  mount.innerHTML = `
    <div class="admin-modal-overlay">
      <div class="glass-panel admin-modal-container animate-fade-in">
        <div class="admin-modal-header">
          <h3 class="admin-modal-title">${id ? 'Edit Project Details' : 'Create Project'}</h3>
          <span class="admin-modal-close" id="close-modal-form">&times;</span>
        </div>
        
        <form id="work-modal-form" style="display: flex; flex-direction: column; gap: 1.2rem;">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div>
              <label class="glass-label">Project Title</label>
              <input type="text" id="p-name" class="glass-input" value="${project.name || ''}" required />
            </div>
            <div>
              <label class="glass-label">Category</label>
              <input type="text" id="p-cat" class="glass-input" value="${project.category || ''}" placeholder="Web App, Fintech" required />
            </div>
          </div>

          <div>
            <label class="glass-label">Detailed Description</label>
            <textarea id="p-desc" class="glass-input" rows="4" required>${project.description || ''}</textarea>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div>
              <label class="glass-label">Client Name</label>
              <input type="text" id="p-client" class="glass-input" value="${project.client || ''}" />
            </div>
            <div>
              <label class="glass-label">Completion Date</label>
              <input type="date" id="p-date" class="glass-input" value="${project.completionDate || ''}" />
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div>
              <label class="glass-label">Technologies (Comma separated)</label>
              <input type="text" id="p-tech" class="glass-input" value="${(project.technologies || []).join(', ')}" placeholder="React, Node.js" />
            </div>
            <div>
              <label class="glass-label">Project Status</label>
              <select id="p-status" class="glass-input" style="background: rgba(0,0,0,0.25);">
                <option value="Completed" ${project.status === 'Completed' ? 'selected' : ''}>Completed</option>
                <option value="In Progress" ${project.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                <option value="Archived" ${project.status === 'Archived' ? 'selected' : ''}>Archived</option>
              </select>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div>
              <label class="glass-label">Live Redirect URL</label>
              <input type="url" id="p-url" class="glass-input" value="${project.projectUrl || ''}" />
            </div>
            <div>
              <label class="glass-label">GitHub Repository URL</label>
              <input type="url" id="p-git" class="glass-input" value="${project.githubUrl || ''}" />
            </div>
          </div>

          <!-- Featured toggle inside form -->
          <div style="display: flex; gap: 0.8rem; align-items: center;">
            <input type="checkbox" id="p-feat" ${project.featured ? 'checked' : ''} style="width:18px; height:18px;" />
            <label for="p-feat" class="glass-label" style="margin-bottom:0; cursor:pointer;">Highlight as Featured Project</label>
          </div>

          <!-- Project image upload -->
          <div>
            <label class="glass-label">Project Image Banner</label>
            <div class="image-upload-preview-wrapper">
              <div class="image-upload-preview" id="p-preview-box" style="width: 140px; height: 90px;">
                ${imgData ? `<img src="${imgData}" />` : '<span style="color: var(--text-muted); font-size: 0.8rem;">No Image</span>'}
              </div>
              <div>
                <input type="file" id="p-file" accept="image/*" style="display: none;" />
                <button type="button" class="glass-btn glass-btn-secondary" id="p-upload-trigger">Upload Image</button>
              </div>
            </div>
          </div>

          <div class="admin-modal-footer">
            <button type="button" class="glass-btn glass-btn-secondary" id="cancel-modal-form">Cancel</button>
            <button type="submit" class="glass-btn glass-btn-primary">Save Project</button>
          </div>
        </form>
      </div>
    </div>
  `;

  // Attach upload Reader
  const fileInput = document.getElementById("p-file");
  const trigger = document.getElementById("p-upload-trigger");
  if (trigger && fileInput) {
    trigger.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        compressImage(file, (compressedData) => {
          imgData = compressedData;
          const preview = document.getElementById("p-preview-box");
          if (preview) preview.innerHTML = `<img src="${imgData}" />`;
        });
      }
    });
  }

  // Cancel & Submit Handlers
  const modalForm = document.getElementById("work-modal-form");
  const close = () => { mount.innerHTML = ""; };

  document.getElementById("close-modal-form").addEventListener("click", close);
  document.getElementById("cancel-modal-form").addEventListener("click", close);

  modalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("p-name").value;
    const category = document.getElementById("p-cat").value;
    const description = document.getElementById("p-desc").value;
    const client = document.getElementById("p-client").value;
    const completionDate = document.getElementById("p-date").value;
    const technologies = document.getElementById("p-tech").value.split(",").map(t => t.trim()).filter(t => t !== "");
    const status = document.getElementById("p-status").value;
    const projectUrl = document.getElementById("p-url").value;
    const githubUrl = document.getElementById("p-git").value;
    const featured = document.getElementById("p-feat").checked;

    cmsDb.saveProject({
      id: editingItemId,
      name,
      category,
      description,
      client,
      completionDate,
      technologies,
      status,
      projectUrl,
      githubUrl,
      featured,
      image: imgData,
      order: project.order
    });

    showToast("Project details saved.");
    close();
    window.location.hash = "#/admin?tab=works";
  });
}

// 3. Gallery Modal Form
function openGalleryModalForm() {
  const mount = document.getElementById("admin-modal-mount");
  if (!mount) return;

  let mediaData = "";
  let mediaType = "image";

  mount.innerHTML = `
    <div class="admin-modal-overlay">
      <div class="glass-panel admin-modal-container animate-fade-in" style="max-width: 550px;">
        <div class="admin-modal-header">
          <h3 class="admin-modal-title">Upload Gallery Asset</h3>
          <span class="admin-modal-close" id="close-modal-form">&times;</span>
        </div>
        
        <form id="gallery-modal-form" style="display: flex; flex-direction: column; gap: 1.2rem;">
          <div>
            <label class="glass-label">Asset Title</label>
            <input type="text" id="g-title" class="glass-input" required />
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div>
              <label class="glass-label">Category</label>
              <input type="text" id="g-cat" class="glass-input" placeholder="Events, Office, UI/UX" required />
            </div>
            <div>
              <label class="glass-label">Album Tag</label>
              <input type="text" id="g-album" class="glass-input" placeholder="HQ Workspace Tour" required />
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div>
              <label class="glass-label">Asset Type</label>
              <select id="g-type" class="glass-input" style="background: rgba(0,0,0,0.25);">
                <option value="image">Image File</option>
                <option value="video">Video URL / File</option>
              </select>
            </div>
          </div>

          <!-- Video URL input toggled in JS -->
          <div id="video-url-container" style="display: none;">
            <label class="glass-label">Video URL (Or upload below)</label>
            <input type="text" id="g-video-url" class="glass-input" placeholder="https://example.com/movie.mp4" />
          </div>

          <!-- External URL fallback -->
          <div>
            <label class="glass-label">Or Paste External Image/Video URL</label>
            <input type="text" id="g-external-url" class="glass-input" placeholder="https://images.unsplash.com/... or direct media link" />
          </div>

          <!-- File upload -->
          <div>
            <label class="glass-label">Select Media File</label>
            <div class="image-upload-preview-wrapper">
              <div class="image-upload-preview" id="g-preview-box" style="width: 120px; height: 90px;">
                <span style="color: var(--text-muted); font-size: 0.8rem;">No File</span>
              </div>
              <div>
                <input type="file" id="g-file" accept="image/*" style="display: none;" />
                <button type="button" class="glass-btn glass-btn-secondary" id="g-upload-trigger">Browse File</button>
              </div>
            </div>
          </div>

          <div class="admin-modal-footer">
            <button type="button" class="glass-btn glass-btn-secondary" id="cancel-modal-form">Cancel</button>
            <button type="submit" class="glass-btn glass-btn-primary">Upload Item</button>
          </div>
        </form>
      </div>
    </div>
  `;

  // Toggle video input based on selector
  const typeSelector = document.getElementById("g-type");
  const videoUrlGroup = document.getElementById("video-url-container");
  const fileInput = document.getElementById("g-file");

  if (typeSelector && videoUrlGroup && fileInput) {
    typeSelector.addEventListener("change", (e) => {
      mediaType = e.target.value;
      if (mediaType === "video") {
        videoUrlGroup.style.display = "block";
        fileInput.setAttribute("accept", "video/*");
      } else {
        videoUrlGroup.style.display = "none";
        fileInput.setAttribute("accept", "image/*");
      }
    });
  }

  // Attach upload Reader
  const trigger = document.getElementById("g-upload-trigger");
  if (trigger && fileInput) {
    trigger.onclick = () => fileInput.click();
    fileInput.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        compressImage(file, (compressedData) => {
          mediaData = compressedData;
          const preview = document.getElementById("g-preview-box");
          if (preview) {
            if (mediaType === "video") {
              preview.innerHTML = `<video src="${mediaData}" style="width:100%; height:100%; object-fit:cover;" autoplay muted loop></video>`;
            } else {
              preview.innerHTML = `<img src="${mediaData}" />`;
            }
          }
        });
      }
    };
  }

  // Cancel & Submit Handlers
  const modalForm = document.getElementById("gallery-modal-form");
  const close = () => { mount.innerHTML = ""; };

  const closeBtn = document.getElementById("close-modal-form");
  const cancelBtn = document.getElementById("cancel-modal-form");
  if (closeBtn) closeBtn.onclick = close;
  if (cancelBtn) cancelBtn.onclick = close;

  if (modalForm) {
    modalForm.onsubmit = (e) => {
      e.preventDefault();
      const title = document.getElementById("g-title").value;
      const category = document.getElementById("g-cat").value;
      const album = document.getElementById("g-album").value;
      const type = document.getElementById("g-type").value;
      
      // Choose file data URL or typed text URL
      let finalUrl = mediaData;
      const externalUrl = document.getElementById("g-external-url").value.trim();
      if (externalUrl) {
        finalUrl = externalUrl;
      } else if (type === "video" && document.getElementById("g-video-url").value) {
        finalUrl = document.getElementById("g-video-url").value;
      }

      if (!finalUrl) {
        showToast("Please upload a file or paste an external URL.", "error");
        return;
      }

      cmsDb.saveGalleryItem({
        title,
        category,
        album,
        type,
        url: finalUrl
      });

      showToast("Media uploaded to gallery.");
      close();
      window.location.hash = "#/admin?tab=gallery";
    };
  }
}

// 4. Achievements Modal Form
function openAchModalForm(id) {
  editingItemId = id;
  const ach = id ? cmsDb.getAchievements().find(a => a.id === id) : {};
  const mount = document.getElementById("admin-modal-mount");
  if (!mount) return;

  mount.innerHTML = `
    <div class="admin-modal-overlay">
      <div class="glass-panel admin-modal-container animate-fade-in" style="max-width: 550px;">
        <div class="admin-modal-header">
          <h3 class="admin-modal-title">${id ? 'Edit Achievement' : 'Add Achievement'}</h3>
          <span class="admin-modal-close" id="close-modal-form">&times;</span>
        </div>
        
        <form id="ach-modal-form" style="display: flex; flex-direction: column; gap: 1.2rem;">
          <div>
            <label class="glass-label">Achievement Title</label>
            <input type="text" id="a-title" class="glass-input" value="${ach.title || ''}" required />
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div>
              <label class="glass-label">Date (YYYY-MM)</label>
              <input type="month" id="a-date" class="glass-input" value="${ach.date || ''}" required />
            </div>
            <div>
              <label class="glass-label">Type</label>
              <select id="a-type" class="glass-input" style="background: rgba(0,0,0,0.25);">
                <option value="Award" ${ach.type === 'Award' ? 'selected' : ''}>Award</option>
                <option value="Certificate" ${ach.type === 'Certificate' ? 'selected' : ''}>Certificate</option>
                <option value="Event" ${ach.type === 'Event' ? 'selected' : ''}>Event</option>
              </select>
            </div>
          </div>

          <div>
            <label class="glass-label">Short Description</label>
            <textarea id="a-desc" class="glass-input" rows="4" required>${ach.description || ''}</textarea>
          </div>

          <div class="admin-modal-footer">
            <button type="button" class="glass-btn glass-btn-secondary" id="cancel-modal-form">Cancel</button>
            <button type="submit" class="glass-btn glass-btn-primary">Save Milestone</button>
          </div>
        </form>
      </div>
    </div>
  `;

  // Cancel & Submit Handlers
  const modalForm = document.getElementById("ach-modal-form");
  const close = () => { mount.innerHTML = ""; };

  document.getElementById("close-modal-form").addEventListener("click", close);
  document.getElementById("cancel-modal-form").addEventListener("click", close);

  modalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("a-title").value;
    const date = document.getElementById("a-date").value;
    const type = document.getElementById("a-type").value;
    const description = document.getElementById("a-desc").value;

    cmsDb.saveAchievement({
      id: editingItemId,
      title,
      date,
      type,
      description,
      media: ""
    });

    showToast("Achievement timeline milestone saved.");
    close();
    window.location.hash = "#/admin?tab=achievements";
  });
}

// 5. News Modal Form
function openNewsModalForm(id) {
  editingItemId = id;
  const item = id ? cmsDb.getNews().find(n => n.id === id) : {};
  const mount = document.getElementById("admin-modal-mount");
  if (!mount) return;

  let imgData = item.image || "";

  mount.innerHTML = `
    <div class="admin-modal-overlay">
      <div class="glass-panel admin-modal-container animate-fade-in">
        <div class="admin-modal-header">
          <h3 class="admin-modal-title">${id ? 'Edit Article' : 'Create Article'}</h3>
          <span class="admin-modal-close" id="close-modal-form">&times;</span>
        </div>
        
        <form id="news-modal-form" style="display: flex; flex-direction: column; gap: 1.2rem;">
          <div>
            <label class="glass-label">Article Title</label>
            <input type="text" id="n-title" class="glass-input" value="${item.title || ''}" required />
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div>
              <label class="glass-label">Publishing Date</label>
              <input type="date" id="n-date" class="glass-input" value="${item.date || new Date().toISOString().split('T')[0]}" required />
            </div>
            <div>
              <label class="glass-label">Brief Summary (For index cards)</label>
              <input type="text" id="n-sum" class="glass-input" value="${item.summary || ''}" required placeholder="Short 1-sentence synopsis" />
            </div>
          </div>

          <div>
            <label class="glass-label">Full Article Body Content</label>
            <textarea id="n-content" class="glass-input" rows="8" required>${item.content || ''}</textarea>
          </div>

          <!-- Banner Image upload -->
          <div>
            <label class="glass-label">Banner Image (Optional)</label>
            <div class="image-upload-preview-wrapper">
              <div class="image-upload-preview" id="n-preview-box" style="width: 140px; height: 80px;">
                ${imgData ? `<img src="${imgData}" />` : '<span style="color: var(--text-muted); font-size: 0.8rem;">No Banner</span>'}
              </div>
              <div>
                <input type="file" id="n-file" accept="image/*" style="display: none;" />
                <button type="button" class="glass-btn glass-btn-secondary" id="n-upload-trigger">Upload Image</button>
              </div>
            </div>
          </div>

          <div class="admin-modal-footer">
            <button type="button" class="glass-btn glass-btn-secondary" id="cancel-modal-form">Cancel</button>
            <button type="submit" class="glass-btn glass-btn-primary">Publish Article</button>
          </div>
        </form>
      </div>
    </div>
  `;

  // Attach upload Reader
  const fileInput = document.getElementById("n-file");
  const trigger = document.getElementById("n-upload-trigger");
  if (trigger && fileInput) {
    trigger.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        compressImage(file, (compressedData) => {
          imgData = compressedData;
          const preview = document.getElementById("n-preview-box");
          if (preview) preview.innerHTML = `<img src="${imgData}" />`;
        });
      }
    });
  }

  // Cancel & Submit Handlers
  const modalForm = document.getElementById("news-modal-form");
  const close = () => { mount.innerHTML = ""; };

  document.getElementById("close-modal-form").addEventListener("click", close);
  document.getElementById("cancel-modal-form").addEventListener("click", close);

  modalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("n-title").value;
    const date = document.getElementById("n-date").value;
    const summary = document.getElementById("n-sum").value;
    const content = document.getElementById("n-content").value;

    cmsDb.saveNewsItem({
      id: editingItemId,
      title,
      date,
      summary,
      content,
      image: imgData
    });

    showToast("News update published.");
    close();
    window.location.hash = "#/admin?tab=news";
  });
}
