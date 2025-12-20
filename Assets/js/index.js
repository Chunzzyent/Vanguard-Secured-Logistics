document.addEventListener("DOMContentLoaded", function () {
  const trackLink = document.querySelector(".track-btn a, .trackn"); // tolerant selector
  if (!trackLink) return; // fail-safe: do nothing if element missing

  trackLink.addEventListener("click", function (e) {
    // Show loader
    const loader = document.getElementById("loader");
    if (loader) loader.style.display = "flex";

    // Optional: delay navigation slightly so loader is visible
    // Prevent default and navigate manually
    e.preventDefault();
    const href = this.getAttribute("href");
    // small timeout to allow repaint (10–100ms)
    setTimeout(() => { window.location.href = href; }, 60);
  });
});

