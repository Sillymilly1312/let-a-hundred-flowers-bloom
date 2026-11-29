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
