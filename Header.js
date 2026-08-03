/*
  VICTORIANS - Header Component
  Renders navigation, custom logo upload, and dark/light theme switch.
*/
window.renderHeader = function renderHeader(currentPath) {
  const settings = cmsDb.getSettings();
  
  // Clean paths for matching active state
  const path = currentPath || "#/";

  // Select logo representation
  let logoHtml = "";
  if (settings.logoBase64) {
    logoHtml = `<img src="${settings.logoBase64}" class="logo-img" alt="${settings.siteName}" />`;
  } else {
    logoHtml = `<span class="logo-txt" style="color: var(--accent-gold); font-weight: 800;">${settings.logoText || settings.siteName}</span>`;
  }

  const navItems = [
    { label: "Home", href: "#/" },
    { label: "About", href: "#/about" },
    { label: "Team", href: "#/team" },
    { label: "Works", href: "#/works" },
    { label: "Gallery", href: "#/gallery" },
    { label: "Achievements", href: "#/achievements" },
    { label: "News", href: "#/news" },
    { label: "Contact", href: "#/contact" }
  ];

  const adminActive = path.startsWith("#/admin");
  const adminLabel = cmsDb.isAdmin() ? "Dashboard" : "Admin";

  const headerHtml = `
    <header class="site-header glass-panel" style="border-radius: 0; border-top: none; border-left: none; border-right: none;">
      <div class="container header-container">
        <a href="#/" class="logo-link">
          ${logoHtml}
        </a>
        
        <nav class="nav-menu" id="nav-menu">
          ${navItems.map(item => `
            <a href="${item.href}" class="nav-link ${path === item.href ? 'active' : ''}">${item.label}</a>
          `).join("")}
          
          <a href="#/admin" class="nav-link ${adminActive ? 'active' : ''}" style="border: 1px dashed var(--border-color); padding: 0.3rem 0.8rem; border-radius: 6px;">${adminLabel}</a>
        </nav>
        
        <div style="display: flex; align-items: center; gap: 1rem;">
          <button class="theme-toggle-btn" id="theme-toggle-btn" aria-label="Toggle Theme">
            <!-- Moon icon (default) / Sun icon will load dynamically -->
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-moon"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
          </button>
          
          <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Open Menu">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
        </div>
      </div>
    </header>
  `;

  return headerHtml;
}

window.initHeader = function initHeader(currentPath) {
  // 1. Scroll effect
  const header = document.querySelector(".site-header");
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
  }

  // 2. Mobile menu toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navMenu = document.getElementById("nav-menu");
  if (menuBtn && navMenu) {
    menuBtn.onclick = () => {
      navMenu.classList.toggle("open");
    };
  }

  // 3. Theme Toggle
  const themeBtn = document.getElementById("theme-toggle-btn");
  if (themeBtn) {
    // Set initial icon based on theme
    const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
    updateThemeIcon(themeBtn, currentTheme);

    themeBtn.onclick = () => {
      const activeTheme = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", activeTheme);
      localStorage.setItem("victorians_theme", activeTheme);
      updateThemeIcon(themeBtn, activeTheme);
    };
  }
};

function updateThemeIcon(btn, theme) {
  if (theme === "light") {
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-sun"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
    `;
  } else {
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-moon"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
    `;
  }
}
