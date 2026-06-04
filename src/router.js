import { renderHome } from './pages/Home.js';
import { renderParroquia } from './pages/Parroquia.js';
import { renderGad } from './pages/Gad.js';
import { renderTransparencia } from './pages/Transparencia.js';
import { renderTurismo } from './pages/Turismo.js';
import { renderContacto } from './pages/Contacto.js';

// Simple Route registry
const routes = {
  '/': renderHome,
  '/la-parroquia': renderParroquia,
  '/gad': renderGad,
  '/transparencia': renderTransparencia,
  '/turismo': renderTurismo,
  '/contacto': renderContacto,
  '/politicas': () => ({
    title: 'Políticas de Privacidad — GAD Chura',
    html: `
      <section class="container" style="padding-top:140px;">
        <div class="section-title text-left">
          <h2>Políticas de Privacidad</h2>
        </div>
        <p>Este es un sitio de demostración del rediseño para el GAD Parroquial Rural de Chura. Toda la información presentada cumple fines puramente ilustrativos y de verificación de diseño.</p>
        <p>No se almacenan ni procesan datos personales reales a través de este portal.</p>
      </section>
    `
  }),
  '/mapa-sitio': () => ({
    title: 'Mapa del Sitio — GAD Chura',
    html: `
      <section class="container" style="padding-top:140px;">
        <div class="section-title text-left">
          <h2>Mapa del Sitio</h2>
        </div>
        <ul style="display:flex; flex-direction:column; gap:12px; margin-top:24px;">
          <li><a href="#/" style="font-weight:600;"><i class="bi bi-house"></i> Inicio</a></li>
          <li><strong>La Parroquia</strong>
            <ul style="margin-left:24px; list-style:disc; margin-top:8px;">
              <li><a href="#/la-parroquia?sec=historia">Historia Parroquial</a></li>
              <li><a href="#/la-parroquia?sec=simbolos">Símbolos Cívicos</a></li>
              <li><a href="#/la-parroquia?sec=geografia">Geografía y Clima</a></li>
              <li><a href="#/la-parroquia?sec=biodiversidad">Flora y Fauna</a></li>
            </ul>
          </li>
          <li><strong>El GAD Municipal</strong>
            <ul style="margin-left:24px; list-style:disc; margin-top:8px;">
              <li><a href="#/gad?sec=mision">Misión y Visión</a></li>
              <li><a href="#/gad?sec=autoridad">Máxima Autoridad</a></li>
              <li><a href="#/gad?sec=equipo">Nuestro Equipo</a></li>
              <li><a href="#/gad?sec=legal">Base Legal</a></li>
            </ul>
          </li>
          <li><a href="#/transparencia" style="font-weight:600;"><i class="bi bi-file-earmark-text"></i> Transparencia (LOTAIP)</a></li>
          <li><a href="#/turismo" style="font-weight:600;"><i class="bi bi-compass"></i> Turismo</a></li>
          <li><a href="#/contacto" style="font-weight:600;"><i class="bi bi-chat"></i> Contacto</a></li>
        </ul>
      </section>
    `
  })
};

// Parses route hashes, e.g. "#/la-parroquia?sec=historia" -> path="/la-parroquia", params={sec: "historia"}
function parseHash() {
  const hash = window.location.hash || '#/';
  const cleanHash = hash.replace(/^#/, '');
  const [path, queryString] = cleanHash.split('?');
  
  const params = {};
  if (queryString) {
    const searchParams = new URLSearchParams(queryString);
    for (const [key, value] of searchParams.entries()) {
      params[key] = value;
    }
  }
  
  return { path, params };
}

// Router main function
export function handleRoute() {
  const { path, params } = parseHash();
  const container = document.getElementById('app-root');
  
  if (!container) return;

  // Resolve matching page renderer
  const renderFn = routes[path] || (() => ({
    title: '404 — Página no encontrada',
    html: `
      <section class="container text-center" style="padding: 160px 20px;">
        <i class="bi bi-exclamation-triangle-fill" style="font-size: 64px; color: var(--color-accent); display: block; margin-bottom: 24px;"></i>
        <h2>Página no encontrada</h2>
        <p>Lo sentimos, la sección que busca no existe o se ha movido.</p>
        <a href="#/" class="btn btn-primary" style="margin-top: 16px;">Volver al Inicio</a>
      </section>
    `
  }));

  // Render the page
  const page = renderFn(params);
  
  // Set window title
  if (page.title) {
    document.title = page.title;
  }

  // Update layout active class inside Navbars (both desktop & mobile)
  updateActiveLinks(path);

  // Apply smooth page transition
  container.style.opacity = 0;
  container.style.transform = 'translateY(10px)';
  container.style.transition = 'opacity 150ms ease-out, transform 150ms ease-out';

  setTimeout(() => {
    container.innerHTML = page.html;
    container.style.opacity = 1;
    container.style.transform = 'translateY(0)';

    // Trigger page-specific JS initialization lifecycle
    if (page.init && typeof page.init === 'function') {
      page.init(params);
    }

    // Scroll back to top
    window.scrollTo(0, 0);

    // Dynamic header styling (transparent header on homepage hero, dark/white on other pages)
    const header = document.getElementById('main-header');
    if (header) {
      if (path === '/') {
        header.setAttribute('data-transparent', 'true');
        // Toggle scroll state
        if (window.scrollY > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      } else {
        header.setAttribute('data-transparent', 'false');
        header.classList.add('scrolled');
      }
    }
  }, 150);
}

function updateActiveLinks(currentPath) {
  // Update desktop navigation links
  document.querySelectorAll('.navbar-menu a').forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref && linkHref.split('?')[0] === `#${currentPath}`) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Update mobile navigation links
  document.querySelectorAll('.mobile-menu-list a').forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref && linkHref.split('?')[0] === `#${currentPath}`) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

export function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('load', handleRoute);
  
  // Set up click interception for in-page anchors if needed
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a');
    if (!anchor) return;
    
    const href = anchor.getAttribute('href');
    // If it's a mobile drawer close event trigger
    if (anchor.classList.contains('mobile-nav-link')) {
      const drawer = document.getElementById('mobile-nav');
      if (drawer) {
        drawer.classList.remove('open');
        document.getElementById('mobile-menu-trigger')?.setAttribute('aria-expanded', 'false');
      }
    }
  });
}
