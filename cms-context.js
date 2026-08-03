/*
  VICTORIANS - CMS State Management & Persistence
  Handles client-side Database (stored in LocalStorage) and triggers page updates.
*/

// --- Premium Default Mock Data ---
const DEFAULT_DATABASE = {
  settings: {
    siteName: "VICTORIANS",
    tagline: "Push Your Limits to Victory",
    logoText: "VICTORIANS",
    logoBase64: "public/logo.jpg", // Store custom uploaded logo data URLs here
    themeColors: {
      gold: "#d4af37",
      darkBg: "#0a0a0c"
    },
    metaDescription: "VICTORIANS - Premium, modern, corporate, and elegant portfolio. Explore our achievements, works done, and elite team.",
    footerText: "© 2026 VICTORIANS. All Rights Reserved. Made for Excellence.",
    socialLinks: {
      facebook: "https://facebook.com/victorians",
      instagram: "https://instagram.com/victorians",
      linkedin: "https://linkedin.com/company/victorians",
      github: "https://github.com/victorians"
    },
    analyticsId: "UA-123456789-1",
    faviconUrl: ""
  },
  home: {
    heroTitle: "Empowering Pioneers, Defining Success",
    heroSubtitle: "We engineer state-of-the-art solutions, push boundary limits, and deliver unmatched corporate excellence to victory.",
    ctaPrimaryText: "Explore Works",
    ctaPrimaryUrl: "#/works",
    ctaSecondaryText: "Join The Team",
    ctaSecondaryUrl: "#/contact",
    heroFeaturedImage: "",
    heroVisualType: "logo",
    heroVisualUrl: "",
    heroBgVideoUrl: ""
  },
  about: {
    mission: "To inspire human progress, build scalable modern technologies, and craft elegant user journeys that lead our corporate clients to victory.",
    vision: "To become the global gold standard for innovation, modern web development, and digital transformation.",
    objectives: [
      "Deliver premium quality corporate designs.",
      "Achieve zero downtime scalability.",
      "Foster talent and promote active collaboration.",
      "Expand client outreach by 200% globally by 2027."
    ],
    story: "Founded by a group of elite visionaries, VICTORIANS was established with a singular focus: pushing human limits to achieve unmatched victories in technology, business development, and design engineering. From humble beginnings to leading corporate transformations, we strive for perfection.",
    whyChooseUs: [
      { title: "Premium Excellence", desc: "We pay attention to every pixel, transition, and line of code." },
      { title: "Glassmorphic Speed", desc: "Fast-loading, optimized static engines that rank top in SEO tests." },
      { title: "Security First", desc: "Strict data verification, robust client architectures, and safe storage." }
    ]
  },
  team: [
    {
      id: "member-1",
      name: "Marcus Aurelius",
      role: "Chief Executive Officer & Founder",
      designation: "Member",
      qualification: "Ph.D. in Computer Science & MBA",
      education: "Stanford University",
      hometown: "San Francisco, CA",
      skills: ["Executive Strategy", "React", "Cloud Architecture", "Fintech"],
      biography: "Marcus has over 15 years of industry experience leading high-performance engineering teams. He is passionate about crafting fast-loading web applications and mentoring the next generation of engineers.",
      linkedin: "https://linkedin.com/in/marcus",
      github: "https://github.com/marcus",
      instagram: "https://instagram.com/marcus",
      facebook: "https://facebook.com/marcus",
      twitter: "https://twitter.com/marcus",
      email: "marcus@victorians.com",
      phone: "+1 (555) 019-2831",
      photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='%23626270'%3E%3Crect width='100' height='100' fill='%23111116'/%3E%3Ccircle cx='50' cy='40' r='20' fill='%23d4af37'/%3E%3Cpath d='M20 90c0-15 10-25 30-25s30 10 30 25z' fill='%23d4af37'/%3E%3C/svg%3E",
      order: 1
    },
    {
      id: "member-2",
      name: "Elena Rostova",
      role: "Lead UI/UX Architect",
      designation: "Vice Captain",
      qualification: "M.S. in Human-Computer Interaction",
      education: "Georgia Institute of Technology",
      hometown: "Seattle, WA",
      skills: ["Figma", "Vanilla CSS", "Design Systems", "Web Animation"],
      biography: "Elena specializes in glassmorphic layouts, micro-interactions, and premium typography palettes. She ensures every site built by VICTORIANS feels alive and responsive.",
      linkedin: "https://linkedin.com/in/elena",
      github: "https://github.com/elena",
      instagram: "https://instagram.com/elena",
      facebook: "https://facebook.com/elena",
      twitter: "https://twitter.com/elena",
      email: "elena@victorians.com",
      phone: "+1 (555) 019-3829",
      photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='%23626270'%3E%3Crect width='100' height='100' fill='%23111116'/%3E%3Ccircle cx='50' cy='40' r='20' fill='%23d4af37'/%3E%3Cpath d='M20 90c0-15 10-25 30-25s30 10 30 25z' fill='%23d4af37'/%3E%3C/svg%3E",
      order: 2
    },
    {
      id: "member-3",
      name: "Vikram Naidu",
      role: "Principal Systems Engineer",
      designation: "Captain",
      qualification: "B.Tech in Computer Engineering",
      education: "Indian Institute of Technology, Bombay",
      hometown: "Mumbai, India",
      skills: ["Go", "Node.js", "Docker", "DevOps", "Database Design"],
      biography: "Vikram keeps our core service layers running fast and reliably. He is a strong advocate for optimized SQL, microservices, and absolute clean-code practices.",
      linkedin: "https://linkedin.com/in/vikram",
      github: "https://github.com/vikram",
      instagram: "https://instagram.com/vikram",
      facebook: "",
      twitter: "https://twitter.com/vikram",
      email: "vikram@victorians.com",
      phone: "",
      photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='%23626270'%3E%3Crect width='100' height='100' fill='%23111116'/%3E%3Ccircle cx='50' cy='40' r='20' fill='%23d4af37'/%3E%3Cpath d='M20 90c0-15 10-25 30-25s30 10 30 25z' fill='%23d4af37'/%3E%3C/svg%3E",
      order: 3
    }
  ],
  works: [
    {
      id: "project-1",
      name: "Solaria Corporate Portal",
      description: "A complete brand redesign and high-performance portal build for Solaria Energy Corp. Featuring a custom real-time energy calculation dashboard, 100% responsive grids, and stunning corporate layouts.",
      category: "Web App",
      technologies: ["React", "Go", "Docker", "Glassmorphism"],
      completionDate: "2026-04-12",
      client: "Solaria Energy Corporation",
      projectUrl: "https://solaria-portal.demo",
      githubUrl: "https://github.com/victorians/solaria",
      status: "Completed",
      featured: true,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23111116'/%3E%3Ctext x='50%25' y='50%25' fill='%23d4af37' font-family='sans-serif' font-size='20' text-anchor='middle'%3ESolaria Portal%3C/text%3E%3C/svg%3E",
      order: 1
    },
    {
      id: "project-2",
      name: "Aether Trading Platform",
      description: "Mobile-first cryptocurrency and stock broker client built with extreme performance optimization. Real-time websocket charts, custom toast alert engine, and elegant obsidian-dark interface.",
      category: "Fintech",
      technologies: ["HTML5", "Vanilla JS", "Websockets", "CSS Variables"],
      completionDate: "2026-05-30",
      client: "Aether Assets Ltd",
      projectUrl: "",
      githubUrl: "https://github.com/victorians/aether",
      status: "Completed",
      featured: true,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23111116'/%3E%3Ctext x='50%25' y='50%25' fill='%23d4af37' font-family='sans-serif' font-size='20' text-anchor='middle'%3EAether Platform%3C/text%3E%3C/svg%3E",
      order: 2
    },
    {
      id: "project-3",
      name: "Apex Logistics Dashboard",
      description: "An administrative tool created to map global cargo supply pipelines. Uses SVG charts and advanced client-side filters to allow dispatchers to isolate delayed routes instantly.",
      category: "Dashboard",
      technologies: ["Node.js", "ChartJS", "CSS Grid", "SQLite"],
      completionDate: "2026-06-15",
      client: "Apex Intercontinental",
      projectUrl: "https://apex-cargo.demo",
      githubUrl: "",
      status: "In Progress",
      featured: false,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23111116'/%3E%3Ctext x='50%25' y='50%25' fill='%23d4af37' font-family='sans-serif' font-size='20' text-anchor='middle'%3EApex Dashboard%3C/text%3E%3C/svg%3E",
      order: 3
    }
  ],
  gallery: [
    { id: "gal-1", title: "Corporate Headquarters Lobby", type: "image", category: "Office", url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23111116'/%3E%3Ccircle cx='200' cy='150' r='60' fill='%23d4af37' opacity='0.3'/%3E%3C/svg%3E", album: "Headquarters" },
    { id: "gal-2", title: "Annual Innovation Summit Panel", type: "image", category: "Events", url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23111116'/%3E%3Cpolygon points='200,80 250,220 150,220' fill='%23d4af37' opacity='0.3'/%3E%3C/svg%3E", album: "Summit 2026" },
    { id: "gal-3", title: "Interactive Workspace Tour", type: "video", category: "Office", url: "https://www.w3schools.com/html/mov_bbb.mp4", album: "Headquarters" },
    { id: "gal-4", title: "Designing the Glassmorphism Concept", type: "image", category: "UI/UX", url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23111116'/%3E%3Crect x='100' y='80' width='200' height='140' rx='10' ry='10' fill='%23d4af37' opacity='0.2'/%3E%3C/svg%3E", album: "Concept Design" }
  ],
  achievements: [
    { id: "ach-1", title: "Global Fintech Innovation Award", type: "Award", date: "2026-03", description: "Secured first place for high-speed transaction design systems at the annual Chicago Fintech Expo.", media: "" },
    { id: "ach-2", title: "Google Cloud Premium Partner Certification", type: "Certificate", date: "2026-01", description: "Accredited for our optimized cluster operations and highly scalable architecture implementations.", media: "" },
    { id: "ach-3", title: "Corporate Green Web Initiative event", type: "Event", date: "2025-11", description: "Pioneered carbon-neutral static web development frameworks that consume 40% less server energy.", media: "" }
  ],
  news: [
    { id: "news-1", title: "VICTORIANS Launches Revolutionary Glass-UI Framework", date: "2026-06-25", summary: "An open-source library that implements robust, access-compliant glassmorphism with high performance rendering.", content: "Today, we are thrilled to announce the public release of our custom glassmorphism library. Tested across major mobile browsers, it delivers high-performance 60fps animations with beautiful micro-interactions out of the box. The response from developers has been overwhelmingly positive.", image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 250'%3E%3Crect width='400' height='250' fill='%23111116'/%3E%3Ctext x='50%25' y='50%25' fill='%23d4af37' font-family='sans-serif' font-size='20' text-anchor='middle'%3EGlass-UI Framework%3C/text%3E%3C/svg%3E" },
    { id: "news-2", title: "Welcoming Marcus Aurelius as CEO & Founder", date: "2026-05-01", summary: "Industry veteran Marcus Aurelius takes the helm to lead VICTORIANS into new tech-consultancy ventures.", content: "We are incredibly proud to welcome Marcus to our leadership circle. Bringing standard-setting experience from top-tier research labs, Marcus will steer our technical direction, cloud capabilities, and premium quality delivery targets.", image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 250'%3E%3Crect width='400' height='250' fill='%23111116'/%3E%3Ctext x='50%25' y='50%25' fill='%23d4af37' font-family='sans-serif' font-size='20' text-anchor='middle'%3ECEO Announcement%3C/text%3E%3C/svg%3E" }
  ],
  contact: {
    address: "712 Obsidian Plaza, Elite Heights, Suite 37, Gold Valley",
    phone: "+1 (555) 901-8371",
    email: "victory@victorians.com",
    mapsUrl: "https://maps.google.com/maps?q=london&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  messages: [
    { id: "msg-1", name: "Sarah Connor", email: "sarah@cyberdyne.net", subject: "Urgent Brand Transformation", body: "Looking to deploy a fully responsive corporate website. I'm amazed by the Gold and Black design of VICTORIANS.", date: "2026-06-30T10:45:00Z" }
  ]
};

// --- Storage Key ---
const STORAGE_KEY = "victorians_cms_db";

// --- Class State Manager ---
class CMSDatabase {
  constructor() {
    this.listeners = [];
    this.db = this.load();
    this.adminToken = localStorage.getItem("victorians_admin_auth") === "authenticated";
  }

  // Load from local storage or pre-populate with default
  load() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATABASE));
      return JSON.parse(JSON.stringify(DEFAULT_DATABASE)); // deep clone
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      console.error("Failed to parse database. Reverting to default.", e);
      return JSON.parse(JSON.stringify(DEFAULT_DATABASE));
    }
  }

  // Save changes and notify subscribers
  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.db));
      this.notify();
    } catch (e) {
      console.error("LocalStorage write failed", e);
      if (window.showToast) {
        window.showToast("Database storage limit exceeded! Please enter external URL links for large media files.", "error");
      }
    }
  }

  // Reactivity: subscribe to updates
  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  notify() {
    this.listeners.forEach(callback => callback(this.db));
  }

  // --- Admin Auth ---
  isAdmin() {
    return this.adminToken;
  }

  login(password) {
    // Configurable default password is 'victory2026'
    if (password === "victory2026") {
      this.adminToken = true;
      localStorage.setItem("victorians_admin_auth", "authenticated");
      return true;
    }
    return false;
  }

  logout() {
    this.adminToken = false;
    localStorage.removeItem("victorians_admin_auth");
    this.notify();
  }

  // --- Site Settings API ---
  getSettings() {
    return this.db.settings;
  }

  updateSettings(newSettings) {
    this.db.settings = { ...this.db.settings, ...newSettings };
    this.save();
    
    // Update theme properties on DOM instantly
    document.title = `${this.db.settings.siteName} - ${this.db.settings.tagline}`;
    const descMeta = document.getElementById("meta-description");
    if (descMeta) descMeta.setAttribute("content", this.db.settings.metaDescription);
  }

  // --- Home Content API ---
  getHome() {
    return this.db.home;
  }

  updateHome(newHome) {
    this.db.home = { ...this.db.home, ...newHome };
    this.save();
  }

  // --- About Content API ---
  getAbout() {
    return this.db.about;
  }

  updateAbout(newAbout) {
    this.db.about = { ...this.db.about, ...newAbout };
    this.save();
  }

  // --- Team Members API ---
  getTeam() {
    // Return team sorted by order index
    return [...this.db.team].sort((a, b) => (a.order || 0) - (b.order || 0));
  }

  saveTeamMember(member) {
    if (!member.id) {
      member.id = `member-${Date.now()}`;
      member.order = this.db.team.length + 1;
      this.db.team.push(member);
    } else {
      const idx = this.db.team.findIndex(m => m.id === member.id);
      if (idx !== -1) {
        this.db.team[idx] = { ...this.db.team[idx], ...member };
      }
    }
    this.save();
  }

  deleteTeamMember(id) {
    this.db.team = this.db.team.filter(m => m.id !== id);
    // Re-index remaining members
    this.db.team.forEach((m, idx) => {
      m.order = idx + 1;
    });
    this.save();
  }

  reorderTeam(id, direction) {
    const sorted = this.getTeam();
    const idx = sorted.findIndex(m => m.id === id);
    if (idx === -1) return;

    if (direction === "up" && idx > 0) {
      // Swap order tags
      const target = sorted[idx];
      const prev = sorted[idx - 1];
      const temp = target.order;
      target.order = prev.order;
      prev.order = temp;
    } else if (direction === "down" && idx < sorted.length - 1) {
      const target = sorted[idx];
      const next = sorted[idx + 1];
      const temp = target.order;
      target.order = next.order;
      next.order = temp;
    }
    this.save();
  }

  // --- Works / Portfolio API ---
  getWorks() {
    return [...this.db.works].sort((a, b) => (a.order || 0) - (b.order || 0));
  }

  saveProject(project) {
    if (!project.id) {
      project.id = `project-${Date.now()}`;
      project.order = this.db.works.length + 1;
      this.db.works.push(project);
    } else {
      const idx = this.db.works.findIndex(p => p.id === project.id);
      if (idx !== -1) {
        this.db.works[idx] = { ...this.db.works[idx], ...project };
      }
    }
    this.save();
  }

  deleteProject(id) {
    this.db.works = this.db.works.filter(p => p.id !== id);
    this.db.works.forEach((p, idx) => {
      p.order = idx + 1;
    });
    this.save();
  }

  reorderWorks(id, direction) {
    const sorted = this.getWorks();
    const idx = sorted.findIndex(p => p.id === id);
    if (idx === -1) return;

    if (direction === "up" && idx > 0) {
      const target = sorted[idx];
      const prev = sorted[idx - 1];
      const temp = target.order;
      target.order = prev.order;
      prev.order = temp;
    } else if (direction === "down" && idx < sorted.length - 1) {
      const target = sorted[idx];
      const next = sorted[idx + 1];
      const temp = target.order;
      target.order = next.order;
      next.order = temp;
    }
    this.save();
  }

  // --- Gallery API ---
  getGallery() {
    return this.db.gallery;
  }

  saveGalleryItem(item) {
    if (!item.id) {
      item.id = `gal-${Date.now()}`;
      this.db.gallery.push(item);
    } else {
      const idx = this.db.gallery.findIndex(g => g.id === item.id);
      if (idx !== -1) {
        this.db.gallery[idx] = { ...this.db.gallery[idx], ...item };
      }
    }
    this.save();
  }

  deleteGalleryItem(id) {
    this.db.gallery = this.db.gallery.filter(g => g.id !== id);
    this.save();
  }

  // --- Achievements API ---
  getAchievements() {
    return this.db.achievements;
  }

  saveAchievement(ach) {
    if (!ach.id) {
      ach.id = `ach-${Date.now()}`;
      this.db.achievements.push(ach);
    } else {
      const idx = this.db.achievements.findIndex(a => a.id === ach.id);
      if (idx !== -1) {
        this.db.achievements[idx] = { ...this.db.achievements[idx], ...ach };
      }
    }
    this.save();
  }

  deleteAchievement(id) {
    this.db.achievements = this.db.achievements.filter(a => a.id !== id);
    this.save();
  }

  // --- News API ---
  getNews() {
    // Sort news by date (latest first)
    return [...this.db.news].sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  saveNewsItem(item) {
    if (!item.id) {
      item.id = `news-${Date.now()}`;
      this.db.news.push(item);
    } else {
      const idx = this.db.news.findIndex(n => n.id === item.id);
      if (idx !== -1) {
        this.db.news[idx] = { ...this.db.news[idx], ...item };
      }
    }
    this.save();
  }

  deleteNewsItem(id) {
    this.db.news = this.db.news.filter(n => n.id !== id);
    this.save();
  }

  // --- Contact API & Messages ---
  getContact() {
    return this.db.contact;
  }

  updateContact(newContact) {
    this.db.contact = { ...this.db.contact, ...newContact };
    this.save();
  }

  getMessages() {
    // Sort messages (latest first)
    return [...this.db.messages].sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  addMessage(msg) {
    msg.id = `msg-${Date.now()}`;
    msg.date = new Date().toISOString();
    this.db.messages.push(msg);
    this.save();
  }

  deleteMessage(id) {
    this.db.messages = this.db.messages.filter(m => m.id !== id);
    this.save();
  }

  // --- Backup & Restore JSON ---
  exportBackup() {
    return JSON.stringify(this.db, null, 2);
  }

  importBackup(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      // Validate structure roughly
      if (parsed.settings && parsed.home && parsed.about && Array.isArray(parsed.team)) {
        this.db = parsed;
        this.save();
        return true;
      }
      return false;
    } catch (e) {
      console.error("Backup import parsing failed", e);
      return false;
    }
  }

  // Reset to default settings
  resetToDefault() {
    this.db = JSON.parse(JSON.stringify(DEFAULT_DATABASE));
    this.save();
  }
}

window.isYoutubeUrl = function isYoutubeUrl(url) {
  if (!url) return false;
  return url.includes("youtube.com") || url.includes("youtu.be");
};

window.getYoutubeEmbedUrl = function getYoutubeEmbedUrl(url) {
  if (!url) return "";
  let videoId = "";
  try {
    if (url.includes("youtube.com/watch")) {
      const urlParams = new URLSearchParams(new URL(url).search);
      videoId = urlParams.get("v");
    } else if (url.includes("youtu.be/")) {
      const parts = url.split("youtu.be/");
      if (parts[1]) {
        videoId = parts[1].split("?")[0];
      }
    } else if (url.includes("youtube.com/embed/")) {
      const parts = url.split("youtube.com/embed/");
      if (parts[1]) {
        videoId = parts[1].split("?")[0];
      }
    }
  } catch (e) {
    console.error("Invalid URL format", e);
  }
  if (videoId) {
    return `https://www.youtube.com/embed/${videoId}`;
  }
  return url;
};

window.getYoutubeThumbnailUrl = function getYoutubeThumbnailUrl(url) {
  if (!url) return "";
  let videoId = "";
  try {
    if (url.includes("youtube.com/watch")) {
      const urlParams = new URLSearchParams(new URL(url).search);
      videoId = urlParams.get("v");
    } else if (url.includes("youtu.be/")) {
      const parts = url.split("youtu.be/");
      if (parts[1]) {
        videoId = parts[1].split("?")[0];
      }
    } else if (url.includes("youtube.com/embed/")) {
      const parts = url.split("youtube.com/embed/");
      if (parts[1]) {
        videoId = parts[1].split("?")[0];
      }
    }
  } catch (e) {
    console.error("Invalid URL format", e);
  }
  if (videoId) {
    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  }
  return "";
};

window.cmsDb = new CMSDatabase();
