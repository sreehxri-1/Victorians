/*
  VICTORIANS - Ambient Animated Background Orbs
  Dynamically injected to provide elegant visual depth under the glass panels.
*/

window.initAnimatedBg = function initAnimatedBg() {
  const container = document.getElementById("app-background");
  if (!container) return;

  // Add gradient glows if not present
  if (!container.querySelector(".bg-orb")) {
    container.innerHTML = `
      <div class="bg-orb bg-orb-1"></div>
      <div class="bg-orb bg-orb-2"></div>
    `;
  }
}
