import { initRouter } from './router.js';

// --- ACCESSIBILITY MANAGEMENT ---
function initAccessibility() {
  const html = document.documentElement;
  const body = document.body;

  const btnContrast = document.getElementById('btn-contrast');
  const btnTheme = document.getElementById('btn-theme-toggle');
  const btnDec = document.getElementById('btn-text-decrease');
  const btnInc = document.getElementById('btn-text-increase');

  // 1. Contrast Toggle
  let contrast = localStorage.getItem('accessibility-contrast') || 'normal';
  if (contrast === 'high') {
    html.setAttribute('data-contrast', 'high');
  }
  btnContrast?.addEventListener('click', () => {
    const isHigh = html.getAttribute('data-contrast') === 'high';
    if (isHigh) {
      html.removeAttribute('data-contrast');
      localStorage.setItem('accessibility-contrast', 'normal');
    } else {
      html.setAttribute('data-contrast', 'high');
      localStorage.setItem('accessibility-contrast', 'high');
    }
  });

  // 2. Dark/Light Theme Toggle
  let theme = localStorage.getItem('accessibility-theme') || 'light';
  if (theme === 'dark') {
    html.setAttribute('data-theme', 'dark');
  }
  btnTheme?.addEventListener('click', () => {
    const isDark = html.getAttribute('data-theme') === 'dark';
    if (isDark) {
      html.removeAttribute('data-theme');
      localStorage.setItem('accessibility-theme', 'light');
    } else {
      html.setAttribute('data-theme', 'dark');
      localStorage.setItem('accessibility-theme', 'dark');
    }
  });

  // 3. Text Sizing (Normal, Large, Extra Large, Huge)
  let sizeLevel = parseInt(localStorage.getItem('accessibility-size-level')) || 0; // 0 to 3
  applySizeLevel(sizeLevel);

  btnInc?.addEventListener('click', () => {
    if (sizeLevel < 3) {
      sizeLevel++;
      applySizeLevel(sizeLevel);
      localStorage.setItem('accessibility-size-level', sizeLevel);
    }
  });

  btnDec?.addEventListener('click', () => {
    if (sizeLevel > 0) {
      sizeLevel--;
      applySizeLevel(sizeLevel);
      localStorage.setItem('accessibility-size-level', sizeLevel);
    }
  });

  function applySizeLevel(level) {
    // Remove all sizing classes first
    body.classList.remove('font-size-1', 'font-size-2', 'font-size-3');
    if (level > 0) {
      body.classList.add(`font-size-${level}`);
    }
  }
}

// --- LAYOUT ACTIONS & LISTENERS ---
function initLayout() {
  const header = document.getElementById('main-header');
  const scrollTop = document.getElementById('scrollTop');
  const trigger = document.getElementById('mobile-menu-trigger');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-nav');

  // 1. Header scroll changes (sticky blur effect)
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    
    // Toggle Back to Top button
    if (scrollPos > 200) {
      scrollTop?.classList.add('visible');
    } else {
      scrollTop?.classList.remove('visible');
    }

    // Toggle header scrolled state (Only transparent by default on Homepage)
    const isHomepage = window.location.hash === '' || window.location.hash === '#/';
    if (isHomepage && header) {
      if (scrollPos > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });

  // 2. Scroll to top button action
  scrollTop?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // 3. Mobile menu trigger (open drawer)
  trigger?.addEventListener('click', () => {
    drawer?.classList.add('open');
    trigger.setAttribute('aria-expanded', 'true');
    drawer?.setAttribute('aria-hidden', 'false');
  });

  // 4. Mobile menu close (close drawer)
  closeBtn?.addEventListener('click', () => {
    drawer?.classList.remove('open');
    trigger?.setAttribute('aria-expanded', 'false');
    drawer?.setAttribute('aria-hidden', 'true');
  });

  // 5. Mobile Submenu expanders
  document.querySelectorAll('.mobile-submenu-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const submenu = toggle.nextElementSibling;
      const icon = toggle.querySelector('i');
      if (submenu) {
        submenu.classList.toggle('open');
        if (icon) {
          icon.classList.toggle('bi-chevron-down');
          icon.classList.toggle('bi-chevron-up');
        }
      }
    });
  });
}

// --- INITIALIZE ALL ---
document.addEventListener('DOMContentLoaded', () => {
  initAccessibility();
  initLayout();
  initRouter();
});
