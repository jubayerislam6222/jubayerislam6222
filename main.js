// KothaKosh — main.js
document.addEventListener('DOMContentLoaded', () => {

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    // Close menu after picking a link (mobile)
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Hero search — for now, scroll to matching chapter card by keyword.
  // Once real article pages exist, point this to a search results page instead.
  const heroSearch = document.getElementById('heroSearch');
  const searchInput = document.getElementById('searchInput');
  if (heroSearch && searchInput) {
    heroSearch.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = searchInput.value.trim();
      if (!q) return;
      // Placeholder behaviour — replace with real search page/index later.
      document.getElementById('chapterGrid')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

});
