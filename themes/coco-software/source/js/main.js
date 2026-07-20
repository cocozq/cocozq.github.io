document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('is-active');
    });
  }

  // Theme Switcher Logic
  const themeSwitcher = document.querySelector('.theme-switcher');
  if (themeSwitcher) {
    const currentTheme = localStorage.getItem('site-theme') || 'light';
    themeSwitcher.value = currentTheme;

    themeSwitcher.addEventListener('change', (e) => {
      const newTheme = e.target.value;
      if (newTheme === 'light') {
        document.documentElement.removeAttribute('data-theme');
      } else {
        document.documentElement.setAttribute('data-theme', newTheme);
      }
      localStorage.setItem('site-theme', newTheme);
    });
  }
});