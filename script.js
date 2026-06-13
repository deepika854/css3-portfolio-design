const root = document.documentElement;
const toggleButton = document.querySelector('[data-theme-toggle]');
const themeIcon = document.querySelector('.theme-toggle__icon');
const storageKey = 'portfolio-theme';

document.querySelectorAll('.site-nav a').forEach((link) => {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const linkPath = new URL(link.href).pathname.split('/').pop() || 'index.html';

  if (linkPath === currentPath) {
    link.setAttribute('aria-current', 'page');
  }
});

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  if (themeIcon) {
    themeIcon.textContent = theme === 'dark' ? '☀' : '☾';
  }
  if (toggleButton) {
    toggleButton.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

const savedTheme = window.localStorage.getItem(storageKey);
const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
applyTheme(savedTheme || preferredTheme);

toggleButton?.addEventListener('click', () => {
  const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  window.localStorage.setItem(storageKey, nextTheme);
  applyTheme(nextTheme);
});
