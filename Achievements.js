/*
  VICTORIANS - Achievements Page Renderer
  Renders award list, milestones, events and certificates in a vertical timeline format.
*/
window.renderAchievements = function renderAchievements() {
  const achievements = cmsDb.getAchievements();

  // Sort achievements by date descending (latest first)
  const sortedAch = [...achievements].sort((a, b) => b.date.localeCompare(a.date));

  return `
    <div class="page-wrapper container animate-fade-in">
      
      <!-- Header -->
      <header class="section-header">
        <span class="section-subtitle">Our Honors</span>
        <h1 class="section-title">Milestones & Achievements</h1>
      </header>

      <!-- Chronological Timeline -->
      <div class="timeline-container">
        ${sortedAch.length === 0 ? `
          <div class="glass-panel" style="padding: 3rem; text-align: center; color: var(--text-secondary);">
            No achievements recorded yet. Add some achievements in the Admin dashboard!
          </div>
        ` : sortedAch.map(item => {
          // Format date slightly
          const [year, month] = item.date.split("-");
          const dateStr = month ? `${month}/${year}` : year;
          
          return `
            <div class="timeline-item">
              <div class="timeline-badge"></div>
              
              <div class="glass-panel timeline-content">
                <span class="timeline-date">${dateStr}</span>
                <span class="skill-badge" style="font-size: 0.7rem; float: right; padding: 0.15rem 0.5rem; background: rgba(212,175,55,0.15); color: var(--accent-gold); border-color: rgba(212,175,55,0.3); text-transform: uppercase;">
                  ${item.type}
                </span>
                <h3 class="timeline-item-title" style="margin-top: 0.2rem;">${item.title}</h3>
                <p class="timeline-desc">${item.description}</p>
              </div>
            </div>
          `;
        }).join("")}
      </div>

    </div>
  `;
}
