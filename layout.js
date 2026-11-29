document.addEventListener("DOMContentLoaded", () => {
  // 1. Inject the Header
  const headerPlaceholder = document.getElementById("shared-header");
  if (headerPlaceholder) {
    headerPlaceholder.innerHTML = `
      <div class="header">
        <div class="header-box">LOGO</div>
        <div>
          <h1 class="site-title">Let a Hundred Flowers Bloom</h1>
          <p class="site-subtitle">- A Compendium</p>
        </div>
      </div>
    `;
  }

  // 2. Inject the Sidebar
  const sidebarPlaceholder = document.getElementById("shared-sidebar");
  if (sidebarPlaceholder) {
    sidebarPlaceholder.innerHTML = `
      <div class="menu-header">Site menu:</div>
      <ul class="nav-list">
        <li><a href="index.html">Home</a></li>
        <li><a href="archive.html">What is New</a></li>
        <li><a href="#">Archive</a></li>
        <li><a href="#">Library</a></li>
        <li><a href="#">Links</a></li>
        <li><a href="#">Contact Us</a></li>
      </ul>

      <a href="#" class="badge">88x31 Badge 1</a>
      <a href="#" class="badge">88x31 Badge 2</a>
    `;
  }
}
);
