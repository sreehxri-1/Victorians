/*
  VICTORIANS - Toast Notification Component
  Exposes a simple functional alert banner in the corner of the viewport.
*/

window.showToast = function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast-msg glass-panel`;
  
  // Set styles based on type
  let color = "var(--toast-success)";
  let icon = "✓";
  
  if (type === "error") {
    color = "var(--toast-error)";
    icon = "✕";
  } else if (type === "info") {
    color = "var(--toast-info)";
    icon = "ℹ";
  }

  toast.style.borderLeft = `4px solid ${color}`;
  
  toast.innerHTML = `
    <span style="color: ${color}; font-weight: bold; font-size: 1.1rem; margin-right: 0.2rem;">${icon}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Auto-remove after 3.5 seconds
  setTimeout(() => {
    toast.style.animation = "slideInToast 0.3s cubic-bezier(0.16, 1, 0.3, 1) reverse forwards";
    toast.addEventListener("animationend", () => {
      toast.remove();
    });
    // Fallback if animationend doesn't fire
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}
