/*
  VICTORIANS - Core Application SPA Router
  Initializes components, handles dynamic route rendering on hash changes, and syncs HTML SEO headers.
  Modified to run on standard global scopes (supports direct file:/// loading).
*/

// Helper to parse query parameters from the hash (e.g. #/works?cat=Web%20App&q=react)
function parseHashParams() {
  const hash = window.location.hash || "#/";
  const questionIdx = hash.indexOf("?");
  
  if (questionIdx === -1) {
    return { path: hash, params: {} };
  }

  const path = hash.substring(0, questionIdx);
  const queryString = hash.substring(questionIdx + 1);
  const params = {};
  
  queryString.split("&").forEach(pair => {
    const [key, value] = pair.split("=");
    if (key) {
      params[key] = decodeURIComponent(value || "");
    }
  });

  return { path, params };
}

// Render the entire layout
function handleRoute() {
  const appContainer = document.getElementById("app");
  if (!appContainer) return;

  const { path, params } = parseHashParams();

  // Load and apply color configuration from CMS settings
  const settings = window.cmsDb.getSettings();
  applyCMSColors(settings);

  // Sync title and SEO description tags dynamically
  document.title = `${settings.siteName} - ${settings.tagline}`;
  const descMeta = document.getElementById("meta-description");
  if (descMeta) descMeta.setAttribute("content", settings.metaDescription);

  // Load appropriate theme if saved
  const savedTheme = localStorage.getItem("victorians_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  // 404 Route handling variable
  let pageContentHtml = "";

  // Set page filters depending on URL parameters before page renders
  if (path === "#/team") {
    if (window.setTeamSearch) window.setTeamSearch(params.q || "");
  } else if (path === "#/works") {
    if (window.setWorksFilters) window.setWorksFilters(params.cat || "All", params.q || "");
  } else if (path === "#/gallery") {
    if (window.setGalleryFilter) window.setGalleryFilter(params.filter || "All");
  }

  // Routing Switch
  switch (path) {
    case "#/":
      pageContentHtml = window.renderHome ? window.renderHome() : "";
      break;
    case "#/about":
      pageContentHtml = window.renderAbout ? window.renderAbout() : "";
      break;
    case "#/team":
      pageContentHtml = window.renderTeam ? window.renderTeam() : "";
      break;
    case "#/works":
      pageContentHtml = window.renderWorks ? window.renderWorks() : "";
      break;
    case "#/gallery":
      pageContentHtml = window.renderGallery ? window.renderGallery() : "";
      break;
    case "#/achievements":
      pageContentHtml = window.renderAchievements ? window.renderAchievements() : "";
      break;
    case "#/news":
      pageContentHtml = window.renderNews ? window.renderNews() : "";
      break;
    case "#/contact":
      pageContentHtml = window.renderContact ? window.renderContact() : "";
      break;
    case "#/admin":
      pageContentHtml = window.renderAdmin ? window.renderAdmin(params.tab || "dashboard") : "";
      break;
    default:
      pageContentHtml = render404Page();
  }

  // Inject Header + Page Content + Footer
  appContainer.innerHTML = `
    ${window.renderHeader ? window.renderHeader(path) : ""}
    <div id="app-content-wrapper">${pageContentHtml}</div>
    ${window.renderFooter ? window.renderFooter() : ""}
  `;

  // Synchronously initialize page interactive elements
  if (window.initHeader) window.initHeader(path);
  if (path === "#/team" && window.initTeam) window.initTeam();
  else if (path === "#/works" && window.initWorks) window.initWorks();
  else if (path === "#/gallery" && window.initGallery) window.initGallery();
  else if (path === "#/contact" && window.initContact) window.initContact();
  else if (path === "#/admin" && window.initAdmin) window.initAdmin(params.tab || "dashboard");

  // Scroll to top on navigation
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Render Premium 404 Page
function render404Page() {
  return `
    <div class="page-wrapper container animate-fade-in">
      <div class="glass-panel not-found-wrapper">
        <div class="not-found-code">404</div>
        <h2 class="not-found-title">Page Not Found</h2>
        <p class="not-found-desc">The elite corporate pathway you are looking for has shifted or does not exist.</p>
        <a href="#/" class="glass-btn glass-btn-primary">Return to Victory</a>
      </div>
    </div>
  `;
}

// Inject custom color tokens into CSS values dynamically
function applyCMSColors(settings) {
  if (settings.themeColors) {
    if (settings.themeColors.gold) {
      document.documentElement.style.setProperty("--accent-gold", settings.themeColors.gold);
      // Generate RGB equivalent for radial backgrounds
      const rgb = hexToRgb(settings.themeColors.gold);
      if (rgb) {
        document.documentElement.style.setProperty("--accent-gold-rgb", `${rgb.r}, ${rgb.g}, ${rgb.b}`);
      }
    }
  }
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

// Initialize Site App on DOM Ready
window.addEventListener("DOMContentLoaded", () => {
  // Setup Background Orbs
  if (window.initAnimatedBg) window.initAnimatedBg();

  // Listen to Hash Routing
  window.addEventListener("hashchange", handleRoute);

  // Initial routing triggers
  handleRoute();

  // Subscribe to CMS changes to automatically sync database and elements
  if (window.cmsDb) {
    window.cmsDb.subscribe(() => {
      handleRoute();
    });
  }
});
