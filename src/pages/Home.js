export function renderHome(params) {
  const getAsset = (p) => window.getAssetPath ? window.getAssetPath(p) : p;

  return {
    title: 'GAD Parroquial Rural de Chura — Inicio',
    html: `
      <!-- Hero Banner -->
      <section class="hero-banner">
        <div class="hero-video-wrapper">
          <video autoplay loop muted playsinline class="hero-video">
            <source src="${getAsset('video/bg-chura.mp4')}" type="video/mp4">
            Tu navegador no soporta el formato de video.
          </video>
        </div>
        <div class="hero-overlay"></div>
        <div class="container hero-content">
          <span class="hero-subtitle-top"><span></span> GAD Parroquial Rural de Chura</span>
          <h1 class="hero-title">Construyendo juntos el futuro de nuestra tierra</h1>
          <p class="hero-desc">Administración 2023 - 2027. Transparencia, gestión participativa y desarrollo para la parroquia Chura, Quinindé, Esmeraldas.</p>
          <div class="hero-ctas">
            <a href="#/contacto" class="btn btn-primary">Contáctanos</a>
            <a href="#/la-parroquia" class="btn btn-outline" style="color:#fff; border-color:rgba(255,255,255,0.4);">Conoce la Parroquia</a>
          </div>
        </div>
      </section>

      <!-- Servicios en Línea -->
      <section class="services-section bg-alt" id="servicios">
        <div class="container">
          <div class="section-title text-center">
            <h2>Servicios en Línea</h2>
            <p>Accede de forma rápida y segura a nuestros servicios digitales</p>
          </div>
          <div class="grid-4">
            <!-- Servicio 1 -->
            <a href="#/contacto?type=tramite" class="card">
              <div class="service-icon"><i class="bi bi-file-earmark-text"></i></div>
              <h3>Solicitud / Trámite</h3>
              <p>Envía solicitudes dirigidas al GAD de forma directa y digital.</p>
            </a>
            <!-- Servicio 2 -->
            <a href="#/contacto?type=consulta" class="card">
              <div class="service-icon"><i class="bi bi-search"></i></div>
              <h3>Estado de Solicitud</h3>
              <p>Consulta el progreso y respuesta de tus trámites enviados.</p>
            </a>
            <!-- Servicio 3 -->
            <a href="#/la-parroquia?sec=geografia" class="card">
              <div class="service-icon"><i class="bi bi-grid-3x3-gap"></i></div>
              <h3>Aplicativos</h3>
              <p>Herramientas y mapas interactivos del territorio parroquial.</p>
            </a>
            <!-- Servicio 4 -->
            <a href="https://mail.chura.gob.ec:2096/" target="_blank" class="card">
              <div class="service-icon"><i class="bi bi-envelope-at"></i></div>
              <h3>Webmail</h3>
              <p>Acceso al correo institucional para personal y autoridades.</p>
            </a>
          </div>
        </div>
      </section>

      <!-- Últimas Noticias -->
      <section class="news-section">
        <div class="container">
          <div class="section-title text-left">
            <h2>Últimas Noticias</h2>
            <p>Mantente informado sobre los proyectos y actividades de nuestra administración</p>
          </div>
          <div class="news-grid">
            <!-- Destacada -->
            <div class="news-featured">
              <img src="${getAsset('media/banner_images/chu-8_kXewyJR.jpg')}" alt="Rendición de Cuentas 2025" class="news-featured-img">
              <div class="news-featured-body">
                <div class="news-meta">
                  <span class="badge badge-accent">GAD Chura</span>
                  <span><i class="bi bi-calendar"></i> 15 de Mayo de 2026</span>
                </div>
                <h3>Invitación a Rendición de Cuentas GAD Chura</h3>
                <p>Invitamos a toda la comunidad de la parroquia Chura a participar en la deliberación pública de Rendición de Cuentas del período fiscal 2025. Su opinión y control social es clave para nuestro crecimiento.</p>
                <a href="#/transparencia?sec=rendicion" class="news-link">Leer más <i class="bi bi-arrow-right"></i></a>
              </div>
            </div>
            <!-- Lista -->
            <div class="news-list">
              <div class="news-item-horizontal">
                <img src="${getAsset('media/banner_images/chu-8.jpg')}" alt="" class="news-thumb">
                <div class="news-item-content">
                  <div class="news-meta"><span><i class="bi bi-calendar"></i> 1 de Mayo, 2026</span></div>
                  <h4>Feliz día del trabajador</h4>
                  <a href="#/" class="news-link" style="font-size: var(--text-xs);">Ver <i class="bi bi-arrow-right"></i></a>
                </div>
              </div>
              <div class="news-item-horizontal">
                <img src="${getAsset('media/banner_images/chu-6.jpg')}" alt="" class="news-thumb">
                <div class="news-item-content">
                  <div class="news-meta"><span><i class="bi bi-calendar"></i> 10 de Abril, 2026</span></div>
                  <h4>Mejoramiento de las vías en vía Morube Calvario</h4>
                  <a href="#/" class="news-link" style="font-size: var(--text-xs);">Ver <i class="bi bi-arrow-right"></i></a>
                </div>
              </div>
              <div class="news-item-horizontal">
                <img src="${getAsset('media/banner_images/chura-11.jpg')}" alt="" class="news-thumb">
                <div class="news-item-content">
                  <div class="news-meta"><span><i class="bi bi-calendar"></i> 5 de Enero, 2026</span></div>
                  <h4>Punto digital gratuito recibe 5 computadoras</h4>
                  <a href="#/" class="news-link" style="font-size: var(--text-xs);">Ver <i class="bi bi-arrow-right"></i></a>
                </div>
              </div>
              <div class="news-item-horizontal">
                <img src="${getAsset('media/banner_images/chura-8.jpg')}" alt="" class="news-thumb">
                <div class="news-item-content">
                  <div class="news-meta"><span><i class="bi bi-calendar"></i> 24 de Diciembre, 2025</span></div>
                  <h4>Entrega a la comunidad de Zapotalito 50 pacas de cemento</h4>
                  <a href="#/" class="news-link" style="font-size: var(--text-xs);">Ver <i class="bi bi-arrow-right"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Transparencia por Ejes Temáticos -->
      <section class="transparency-section bg-alt">
        <div class="container">
          <div class="section-title text-center">
            <h2>Transparencia por Ejes Temáticos</h2>
            <p>Acceso directo a la información que publica nuestra institución en cumplimiento con la LOTAIP</p>
          </div>
          <div class="grid-2">
            <!-- Tarjetas de ejes -->
            <div class="grid-3" style="gap: var(--space-4);">
              <div class="card card-accent-border">
                <i class="bi bi-currency-dollar"></i>
                <h5>Presupuesto</h5>
                <p>Planificación y ejecución presupuestaria anual.</p>
              </div>
              <div class="card card-accent-border">
                <i class="bi bi-people"></i>
                <h5>Personal</h5>
                <p>Detalle del personal y sus remuneraciones.</p>
              </div>
              <div class="card card-accent-border">
                <i class="bi bi-journal-text"></i>
                <h5>Reuniones</h5>
                <p>Registro de reuniones del consejo.</p>
              </div>
              <div class="card card-accent-border">
                <i class="bi bi-diagram-3"></i>
                <h5>Planes</h5>
                <p>Procesos y programas institucionales.</p>
              </div>
              <div class="card card-accent-border">
                <i class="bi bi-folder"></i>
                <h5>Contratación</h5>
                <p>Plan anual de compras y contratos.</p>
              </div>
              <div class="card card-accent-border">
                <i class="bi bi-patch-check"></i>
                <h5>Sesiones</h5>
                <p>Actas y resoluciones aprobadas.</p>
              </div>
            </div>
            <!-- Barra lateral de accesos rápidos -->
            <div class="transparency-sidebar">
              <a href="#/transparencia" class="transparency-sidebar-link">
                <span>LOTAIP Acceso Público</span> <i class="bi bi-arrow-right-short"></i>
              </a>
              <a href="#/transparencia?sec=rendicion" class="transparency-sidebar-link">
                <span>Rendición de Cuentas</span> <i class="bi bi-arrow-right-short"></i>
              </a>
              <a href="#/transparencia?sec=presupuesto" class="transparency-sidebar-link">
                <span>Presupuesto Participativo</span> <i class="bi bi-arrow-right-short"></i>
              </a>
              <a href="#/transparencia?sec=cumplimiento" class="transparency-sidebar-link">
                <span>Cumplimiento Institucional</span> <i class="bi bi-arrow-right-short"></i>
              </a>
              <a href="#/transparencia?sec=obras" class="transparency-sidebar-link">
                <span>Obras y Proyectos</span> <i class="bi bi-arrow-right-short"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Rendición de Cuentas en Cifras -->
      <section class="cifras-section">
        <div class="container">
          <div class="section-title text-center">
            <h2>Rendición de Cuentas en Cifras</h2>
            <p>Monitoreo y evaluación de la ejecución fiscal y de proyectos en el territorio</p>
          </div>
          <div class="cifras-grid">
            <!-- Año 2024 -->
            <div class="cifras-card">
              <div class="cifras-year"><i class="bi bi-bar-chart-line"></i> AÑO 2024</div>
              <div class="cifras-list">
                <div class="cifras-list-item">
                  <span>Contratación</span>
                  <a href="#/transparencia?sec=obras">Ver</a>
                </div>
                <div class="cifras-list-item">
                  <span>Presupuesto Part.</span>
                  <a href="#/transparencia?sec=presupuesto">Ver</a>
                </div>
                <div class="cifras-list-item">
                  <span>Finanzas</span>
                  <a href="#/transparencia">Ver</a>
                </div>
              </div>
              <div class="cifras-metrics-title">Obras y Proyectos</div>
              <div class="empty-state">
                <svg class="empty-state-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path class="leaf" d="M12 22V12M12 12c2.5-3 5-3 7-1s-1.5 5.5-4 5.5h-3zm0 0c-2.5-3-5-3-7-1s1.5 5.5 4 5.5h3z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <h5>Estadísticas en Proceso</h5>
                <p>Los datos de ejecución física detallada se están digitalizando.</p>
                <a href="#/transparencia?sec=rendicion" class="empty-state-cta">Ver Documentos</a>
              </div>
            </div>

            <!-- Año 2025 -->
            <div class="cifras-card">
              <div class="cifras-year"><i class="bi bi-bar-chart-line"></i> AÑO 2025</div>
              <div class="cifras-list">
                <div class="cifras-list-item">
                  <span>Contratación</span>
                  <a href="#/transparencia?sec=obras">Ver</a>
                </div>
                <div class="cifras-list-item">
                  <span>Presupuesto Part.</span>
                  <a href="#/transparencia?sec=presupuesto">Ver</a>
                </div>
                <div class="cifras-list-item">
                  <span>Finanzas</span>
                  <a href="#/transparencia">Ver</a>
                </div>
              </div>
              <div class="cifras-metrics-title">Obras y Proyectos</div>
              <div class="empty-state">
                <svg class="empty-state-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path class="leaf" d="M12 22V12M12 12c2.5-3 5-3 7-1s-1.5 5.5-4 5.5h-3zm0 0c-2.5-3-5-3-7-1s1.5 5.5 4 5.5h3z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <h5>Estadísticas en Proceso</h5>
                <p>Los datos de ejecución física detallada se están digitalizando.</p>
                <a href="#/transparencia?sec=rendicion" class="empty-state-cta">Ver Documentos</a>
              </div>
            </div>

            <!-- Año 2026 -->
            <div class="cifras-card">
              <div class="cifras-year"><i class="bi bi-bar-chart-line"></i> AÑO 2026</div>
              <div class="cifras-list">
                <div class="cifras-list-item">
                  <span>Contratación</span>
                  <a href="#/transparencia?sec=obras">Ver</a>
                </div>
                <div class="cifras-list-item">
                  <span>Presupuesto Part.</span>
                  <a href="#/transparencia?sec=presupuesto">Ver</a>
                </div>
                <div class="cifras-list-item">
                  <span>Finanzas</span>
                  <a href="#/transparencia">Ver</a>
                </div>
              </div>
              <div class="cifras-metrics-title">Obras y Proyectos</div>
              <div class="empty-state">
                <svg class="empty-state-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path class="leaf" d="M12 22V12M12 12c2.5-3 5-3 7-1s-1.5 5.5-4 5.5h-3zm0 0c-2.5-3-5-3-7-1s1.5 5.5 4 5.5h3z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <h5>Año Fiscal en Curso</h5>
                <p>Las cifras de ejecución correspondientes se publicarán al finalizar el periodo.</p>
                <a href="#/transparencia?sec=rendicion" class="empty-state-cta">Ver Cronograma</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Videos del GAD Parroquial -->
      <section class="video-section bg-alt">
        <div class="container">
          <div class="section-title text-center">
            <h2>Galería de Videos</h2>
            <p>Conoce las obras y festividades de nuestra parroquia a través de nuestro material audiovisual</p>
          </div>
          <div style="max-width: 800px; margin: 0 auto;">
            <div class="player-wrapper">
              <iframe
                id="ytPlayer"
                src="https://www.youtube.com/embed/CaqZ4kTz1EY"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen>
              </iframe>
            </div>
            <div class="thumb-gallery" id="videoGallery">
              <!-- Thumbnails will be injected by JS -->
            </div>
          </div>
        </div>
      </section>
    `,
    init: () => {
      // Initialize video gallery thumbnails switching
      const videoIds = ['CaqZ4kTz1EY', 'TUciNZN6xN8'];
      const gallery = document.getElementById('videoGallery');
      const player = document.getElementById('ytPlayer');

      if (gallery && player) {
        gallery.innerHTML = ''; // Clear
        videoIds.forEach((id, index) => {
          const div = document.createElement('div');
          div.className = `thumb ${index === 0 ? 'active' : ''}`;
          div.innerHTML = `<img src="https://img.youtube.com/vi/${id}/hqdefault.jpg" alt="Video thumbnail">`;
          div.onclick = () => {
            // Remove active class from all
            document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
            // Add active class
            div.classList.add('active');
            // Change video src
            player.src = `https://www.youtube.com/embed/${id}`;
          };
          gallery.appendChild(div);
        });
      }
    }
  };
}
