// 1. Automatically force Firefox Mobile to reload fresh style.css on every page
(function bustCache() {
  const stamp = Date.now();
  const cssLink = document.querySelector('link[href*="style.css"]');
  if (cssLink) {
    cssLink.href = "style.css?v=" + stamp;
  }

  // 2. Append a fresh timestamp to all internal .html links when clicked so Firefox never loads a cached HTML page
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("#")) return;

    e.preventDefault();
    const sep = href.includes("?") ? "&" : "?";
    window.location.href = `${href}${sep}v=${Date.now()}`;
  });
})();

// 3. Shared Header & Sidebar
function loadSharedLayout() {
  const headerPlaceholder = document.getElementById("shared-header");
  if (headerPlaceholder) {
    headerPlaceholder.innerHTML = `
      <div class="header">
        <div class="header-box">LOGO</div>
        <div>
          <h1 class="site-title">Site Title Here</h1>
          <p class="site-subtitle">Subtitle or Tagline</p>
        </div>
      </div>
    `;
  }

  const sidebarPlaceholder = document.getElementById("shared-sidebar");
  if (sidebarPlaceholder) {
    sidebarPlaceholder.innerHTML = `
      <div class="menu-header">Site menu:</div>
      <ul class="nav-list">
        <li><a href="index.html">Home</a></li>
        <li><a href="archive.html">Archive</a></li>
        <li><a href="library.html">Library</a></li>
        <li><a href="#">Links</a></li>
        <li><a href="#">Contact Us</a></li>
      </ul>

      <a href="#" class="badge">88x31 Badge 1</a>
      <a href="#" class="badge">88x31 Badge 2</a>
    `;
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", loadSharedLayout);
} else {
  loadSharedLayout();
}






function loadSharedLayout() {
  const headerPlaceholder = document.getElementById("shared-header");
  if (headerPlaceholder) {
    headerPlaceholder.innerHTML = `
      <div class="header">
        <div class="header-box">LOGO</div>
        <div>
          <h1 class="site-title">Site Title Here</h1>
          <p class="site-subtitle">Subtitle or Tagline</p>
        </div>
      </div>
    `;
  }

  const sidebarPlaceholder = document.getElementById("shared-sidebar");
  if (sidebarPlaceholder) {
    sidebarPlaceholder.innerHTML = `
      <div class="menu-header">Site menu:</div>
      <ul class="nav-list">
        <li><a href="index.html">Home</a></li>
        <li><a href="archive.html">Archive</a></li>
        <li><a href="library.html">Library</a></li>
        <li><a href="#">Links</a></li>
        <li><a href="#">Contact Us</a></li>
      </ul>

      <a href="#" class="badge">88x31 Badge 1</a>
      <a href="#" class="badge">88x31 Badge 2</a>
    `;
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", loadSharedLayout);
} else {
  loadSharedLayout()
    ;
}
