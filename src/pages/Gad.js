export function renderGad(params) {
  const activeSection = params.sec || 'mision';
  const getAsset = (p) => window.getAssetPath ? window.getAssetPath(p) : p;

  return {
    title: 'El GAD — GAD Parroquial Rural de Chura',
    html: `
      <!-- Subpage Header -->
      <section class="bg-alt" style="padding-top: 140px; padding-bottom: 40px; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <span class="badge badge-accent" style="margin-bottom: var(--space-2);">Institucional</span>
          <h1 style="font-family: var(--font-display); font-size: var(--text-3xl);">Gobierno Parroquial (El GAD)</h1>
          <p style="margin-bottom: 0;">Conoce la estructura orgánica, autoridades, objetivos y base legal del GAD Chura.</p>
        </div>
      </section>

      <!-- Main Layout -->
      <section class="container" style="padding-top: 40px;">
        <div class="subpage-container">
          <!-- Sidebar tabs navigation -->
          <aside class="subpage-sidebar" aria-label="Secciones del GAD">
            <button class="subpage-sidebar-btn ${activeSection === 'mision' ? 'active' : ''}" data-tab="mision">
              <span>Misión y Visión</span> <i class="bi bi-chevron-right"></i>
            </button>
            <button class="subpage-sidebar-btn ${activeSection === 'autoridad' ? 'active' : ''}" data-tab="autoridad">
              <span>Máxima Autoridad</span> <i class="bi bi-chevron-right"></i>
            </button>
            <button class="subpage-sidebar-btn ${activeSection === 'equipo' ? 'active' : ''}" data-tab="equipo">
              <span>Nuestro Equipo</span> <i class="bi bi-chevron-right"></i>
            </button>
            <button class="subpage-sidebar-btn ${activeSection === 'legal' ? 'active' : ''}" data-tab="legal">
              <span>Base Legal</span> <i class="bi bi-chevron-right"></i>
            </button>
          </aside>

          <!-- Tab Content Area -->
          <div class="subpage-content-wrapper">
            <!-- Mision y Vision -->
            <article id="tab-mision" class="subpage-tab-content ${activeSection === 'mision' ? 'active' : ''}">
              <h2 style="font-family: var(--font-display); font-size: var(--text-2xl); color: var(--color-primary);">Misión y Visión</h2>
              <p>Nuestra gestión institucional se enfoca en el desarrollo integral y equitativo del territorio parroquial rural.</p>
              
              <div class="mision-vision-row" style="margin-top: var(--space-6);">
                <div class="mision-vision-box">
                  <i class="bi bi-bullseye"></i>
                  <h3 style="margin-bottom: var(--space-2); color: var(--color-primary);">Nuestra Misión</h3>
                  <p style="font-size: var(--text-sm);">Planificar, coordinar y ejecutar obras y servicios públicos de calidad que fomenten el desarrollo productivo, social y ambiental de la parroquia Chura, asegurando el buen vivir de todos sus habitantes con transparencia y participación ciudadana.</p>
                </div>
                <div class="mision-vision-box">
                  <i class="bi bi-eye"></i>
                  <h3 style="margin-bottom: var(--space-2); color: var(--color-primary);">Nuestra Visión</h3>
                  <p style="font-size: var(--text-sm);">Para el año 2027, ser un gobierno parroquial rural referente en la provincia de Esmeraldas, destacado por su gestión transparente, su alto nivel de desarrollo agrícola, ecoturístico e infraestructura vial conectada, promoviendo el bienestar social en armonía con la naturaleza.</p>
                </div>
              </div>
            </article>

            <!-- Maxima Autoridad -->
            <article id="tab-autoridad" class="subpage-tab-content ${activeSection === 'autoridad' ? 'active' : ''}">
              <h2 style="font-family: var(--font-display); font-size: var(--text-2xl); color: var(--color-primary); margin-bottom: var(--space-4);">Máxima Autoridad</h2>
              
              <div class="autoridad-details">
                <div class="autoridad-img-wrapper">
                  <img src="${getAsset('media/presi_chura.png')}" alt="Holanda Bravo, Presidenta del GAD Chura" class="autoridad-img">
                </div>
                <div>
                  <h3 style="color: var(--color-primary); margin-bottom: 2px;">Holanda Bravo</h3>
                  <p style="font-weight: 600; font-size: var(--text-sm); color: var(--color-accent); margin-bottom: var(--space-4);">Presidenta del GAD Parroquial Chura (2023 - 2027)</p>
                  
                  <p>Estimados conciudadanos de la Parroquia Rural de Chura y distinguidos visitantes:</p>
                  <p style="font-style: italic; border-left: 2px solid var(--color-accent); padding-left: var(--space-3); font-size: var(--text-sm); margin-bottom: var(--space-4);">
                    "Nuestra administración nace de la confianza del pueblo y se debe a él. Asumimos con absoluta responsabilidad el reto de reestructurar nuestra gestión para convertirla en un modelo de transparencia, innovación y desarrollo agrícola. Las puertas de nuestro gobierno parroquial siempre estarán abiertas para escucharles, rendir cuentas y construir juntos el progreso de Chura."
                  </p>
                  
                  <h4 style="margin-bottom: var(--space-2); font-size: var(--text-base);">Ejes Generales de su Gestión:</h4>
                  <ul style="list-style:disc; padding-left: var(--space-4); font-size: var(--text-sm); display: flex; flex-direction: column; gap: var(--space-1);">
                    <li>Rehabilitación y mantenimiento de caminos vecinales y accesos agrícolas en coordinación municipal.</li>
                    <li>Fomento productivo enfocado en pequeños agricultores de cacao nacional y cultivos de ciclo corto.</li>
                    <li>Gestión de convenios interinstitucionales para programas de salud preventiva y brigadas sociales.</li>
                    <li>Digitalización y transparencia total de las actas y presupuestos institucionales.</li>
                  </ul>
                </div>
              </div>
            </article>

            <!-- Nuestro Equipo -->
            <article id="tab-equipo" class="subpage-tab-content ${activeSection === 'equipo' ? 'active' : ''}">
              <h2 style="font-family: var(--font-display); font-size: var(--text-2xl); color: var(--color-primary); margin-bottom: var(--space-6);">Nuestro Equipo</h2>
              <p style="margin-bottom: var(--space-8);">El pleno del GAD Parroquial Rural de Chura está conformado por vocales principales dedicados a la fiscalización y legislación de comisiones territoriales.</p>
              
              <div class="team-grid">
                <!-- Presidente -->
                <div class="card team-card">
                  <div class="team-avatar"><i class="bi bi-person-badge"></i></div>
                  <h4 style="margin-bottom: 2px;">Holanda Bravo</h4>
                  <p style="font-size: var(--text-xs); font-weight: 700; color: var(--color-accent); margin-bottom: var(--space-2);">PRESIDENTA</p>
                  <p style="font-size: var(--text-xs); margin-bottom: 0;">Presidencia y Relaciones Interinstitucionales</p>
                </div>
                <!-- Vocal 1 -->
                <div class="card team-card">
                  <div class="team-avatar"><i class="bi bi-person"></i></div>
                  <h4 style="margin-bottom: 2px;">Vocal Principal 1</h4>
                  <p style="font-size: var(--text-xs); font-weight: 700; color: var(--color-primary); margin-bottom: var(--space-2);">VICEPRESIDENTE</p>
                  <p style="font-size: var(--text-xs); margin-bottom: 0;">Comisión de Planificación y Presupuesto</p>
                </div>
                <!-- Vocal 2 -->
                <div class="card team-card">
                  <div class="team-avatar"><i class="bi bi-person"></i></div>
                  <h4 style="margin-bottom: 2px;">Vocal Principal 2</h4>
                  <p style="font-size: var(--text-xs); font-weight: 700; color: var(--color-primary); margin-bottom: var(--space-2);">VOCAL</p>
                  <p style="font-size: var(--text-xs); margin-bottom: 0;">Comisión de Obras Públicas y Vialidad</p>
                </div>
                <!-- Vocal 3 -->
                <div class="card team-card">
                  <div class="team-avatar"><i class="bi bi-person"></i></div>
                  <h4 style="margin-bottom: 2px;">Vocal Principal 3</h4>
                  <p style="font-size: var(--text-xs); font-weight: 700; color: var(--color-primary); margin-bottom: var(--space-2);">VOCAL</p>
                  <p style="font-size: var(--text-xs); margin-bottom: 0;">Comisión de Desarrollo Social y Género</p>
                </div>
                <!-- Vocal 4 -->
                <div class="card team-card">
                  <div class="team-avatar"><i class="bi bi-person"></i></div>
                  <h4 style="margin-bottom: 2px;">Vocal Principal 4</h4>
                  <p style="font-size: var(--text-xs); font-weight: 700; color: var(--color-primary); margin-bottom: var(--space-2);">VOCAL</p>
                  <p style="font-size: var(--text-xs); margin-bottom: 0;">Comisión de Ambiente y Sostenibilidad</p>
                </div>
              </div>
            </article>

            <!-- Base Legal -->
            <article id="tab-legal" class="subpage-tab-content ${activeSection === 'legal' ? 'active' : ''}">
              <h2 style="font-family: var(--font-display); font-size: var(--text-2xl); color: var(--color-primary); margin-bottom: var(--space-4);">Base Legal</h2>
              <p>El GAD Parroquial de Chura rige sus funciones, competencias y atribuciones públicas de conformidad con las siguientes normativas de la República del Ecuador:</p>
              
              <div style="display: flex; flex-direction: column; gap: var(--space-4); margin-top: var(--space-6);">
                <div class="card card-accent-border" style="padding: var(--space-4);">
                  <h4 style="color: var(--color-primary); font-size: var(--text-base); margin-bottom: var(--space-2);">Constitución de la República del Ecuador</h4>
                  <p style="font-size: var(--text-sm); margin-bottom: 0;">Establece los principios de descentralización y autonomía para los Gobiernos Autónomos Descentralizados, garantizando la distribución de recursos estatales para el desarrollo rural.</p>
                </div>
                <div class="card card-accent-border" style="padding: var(--space-4);">
                  <h4 style="color: var(--color-primary); font-size: var(--text-base); margin-bottom: var(--space-2);">Código Orgánico de Organización Territorial (COOTAD)</h4>
                  <p style="font-size: var(--text-sm); margin-bottom: 0;">Determina la organización político-administrativa del Estado en el territorio, definiendo las funciones, competencias de vialidad rural, fomento productivo y gobernanza local del GAD.</p>
                </div>
                <div class="card card-accent-border" style="padding: var(--space-4);">
                  <h4 style="color: var(--color-primary); font-size: var(--text-base); margin-bottom: var(--space-2);">Ley de Transparencia y Acceso a la Información Pública (LOTAIP)</h4>
                  <p style="font-size: var(--text-sm); margin-bottom: 0;">Norma el derecho de los ciudadanos a acceder de manera transparente a la información pública, remuneraciones del personal, contratos gubernamentales e informes del GAD.</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    `,
    init: () => {
      // Sidebar button clicks for switching tabs
      const buttons = document.querySelectorAll('.subpage-sidebar-btn');
      const tabs = document.querySelectorAll('.subpage-tab-content');

      buttons.forEach(btn => {
        btn.onclick = () => {
          const tabId = btn.getAttribute('data-tab');
          
          // Toggle buttons active class
          buttons.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');

          // Toggle tabs active class
          tabs.forEach(t => t.classList.remove('active'));
          const activeTab = document.getElementById(`tab-${tabId}`);
          if (activeTab) {
            activeTab.classList.add('active');
          }

          // Update hash URL without reloading to reflect current view
          const newUrl = `#${window.location.hash.split('?')[0].replace('#', '')}?sec=${tabId}`;
          history.replaceState(null, '', newUrl);
        };
      });
    }
  };
}
