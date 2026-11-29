// 1. Force Firefox Mobile to bypass cache on CSS and internal navigation
(function bustCache() {
  const stamp = Date.now();
  const cssLink = document.querySelector('link[href*="style.css"]');
  if (cssLink) {
    cssLink.href = "style.css?v=" + stamp;
  }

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

// 2. Shared Header & Sidebar with matching .html links
function loadSharedLayout() {
  const headerPlaceholder = document.getElementById("shared-header");
  if (headerPlaceholder) {
    headerPlaceholder.innerHTML = `
      <div class="header">
        <div class="header-box"><img src="logo.png" alt="Logo"></div>
        <div>
          <h1 class="site-title">Let 100 Flowers Bloom <span class="site-subtitle">- a Compendium</span></h1>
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
        <li><a href="what-is-new.html">What is New</a></li>
        <li><a href="archive.html">Archive</a></li>
        <li><a href="library.html">Library</a></li>
        <li><a href="links.html">Links</a></li>
        <li><a href="contact-us.html">Contact Us</a></li>
      </ul>

      <a href="https://www.marxists.org" class="badge"><img src="Icon1.png" alt="Marxists Internet Archive"></a>
      <a href="https://libcom.org" class="badge"><img src="icon2.png" alt="Libcom.org"></a>
    `;
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", loadSharedLayout);
} else {
  loadSharedLayout();
}
