// In-memory array representing our transparent government documents
const transparentDocs = [
  // LOTAIP 2026
  { id: '1', title: 'Literal a1: Estructura Orgánica Funcional y Directorio', category: 'lotaip', year: '2026', format: 'PDF', size: '1.2 MB' },
  { id: '2', title: 'Literal a2: Base Legal que la rige', category: 'lotaip', year: '2026', format: 'PDF', size: '840 KB' },
  { id: '3', title: 'Literal a3: Metas y objetivos de las unidades administrativas', category: 'lotaip', year: '2026', format: 'PDF', size: '920 KB' },
  { id: '4', title: 'Literal c: Remuneración mensual por puesto y dietas', category: 'lotaip', year: '2026', format: 'XLS', size: '420 KB' },
  { id: '5', title: 'Literal g: Presupuesto anual liquidado de la institución', category: 'lotaip', year: '2026', format: 'PDF', size: '2.1 MB' },
  { id: '6', title: 'Literal h: Resultados de las auditorías internas y gubernamentales', category: 'lotaip', year: '2026', format: 'PDF', size: '1.1 MB' },
  
  // LOTAIP 2025
  { id: '7', title: 'Literal a1: Estructura Orgánica Funcional - Gestión Anterior', category: 'lotaip', year: '2025', format: 'PDF', size: '1.2 MB' },
  { id: '8', title: 'Literal c: Remuneraciones y dietas de directores', category: 'lotaip', year: '2025', format: 'XLS', size: '390 KB' },
  { id: '9', title: 'Literal g: Balance presupuestario de ejecución fiscal', category: 'lotaip', year: '2025', format: 'PDF', size: '1.9 MB' },

  // Rendición de cuentas
  { id: '10', title: 'Fase 1: Catastro institucional e inicio del proceso', category: 'rendicion', year: '2025', format: 'PDF', size: '1.4 MB' },
  { id: '11', title: 'Fase 2: Formulación del informe preliminar de gestión', category: 'rendicion', year: '2025', format: 'PDF', size: '2.8 MB' },
  { id: '12', title: 'Fase 3: Acta de deliberación pública y aportes ciudadanos', category: 'rendicion', year: '2025', format: 'PDF', size: '1.6 MB' },
  { id: '13', title: 'Informe de gestión anual aprobado por el Pleno', category: 'rendicion', year: '2024', format: 'PDF', size: '3.4 MB' },
  { id: '14', title: 'Acta de entrega del informe al CPCCS', category: 'rendicion', year: '2024', format: 'PDF', size: '890 KB' },

  // Presupuesto Participativo
  { id: '15', title: 'Acta de asamblea parroquial para priorización de obras', category: 'presupuesto', year: '2025', format: 'PDF', size: '1.5 MB' },
  { id: '16', title: 'Plan de inversiones prioritarias sectoriales', category: 'presupuesto', year: '2025', format: 'PDF', size: '2.0 MB' },
  { id: '17', title: 'Resolución de aprobación del presupuesto participativo anual', category: 'presupuesto', year: '2024', format: 'PDF', size: '1.1 MB' },

  // Cumplimiento Institucional
  { id: '18', title: 'Informe anual de cumplimiento de metas y objetivos', category: 'cumplimiento', year: '2025', format: 'PDF', size: '980 KB' },
  { id: '19', title: 'Evaluación de planes de desarrollo y ordenamiento territorial', category: 'cumplimiento', year: '2024', format: 'PDF', size: '1.7 MB' },

  // Obras y Proyectos
  { id: '20', title: 'Detalle de obras en ejecución vial: Vía Morube Calvario', category: 'obras', year: '2026', format: 'PDF', size: '3.1 MB' },
  { id: '21', title: 'Proyecto de dotación de equipos de cómputo para infocentros', category: 'obras', year: '2025', format: 'PDF', size: '1.4 MB' },
  { id: '22', title: 'Adjudicación e informe técnico de dotación de cemento Zapotalito', category: 'obras', year: '2025', format: 'PDF', size: '2.5 MB' }
];

export function renderTransparencia(params) {
  const activeSec = params.sec || 'lotaip';

  return {
    title: 'Transparencia (LOTAIP) — GAD Parroquial Rural de Chura',
    html: `
      <!-- Subpage Header -->
      <section class="bg-alt" style="padding-top: 140px; padding-bottom: 40px; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <span class="badge badge-accent" style="margin-bottom: var(--space-2);">Transparencia</span>
          <h1 style="font-family: var(--font-display); font-size: var(--text-3xl);">Portal de Transparencia</h1>
          <p style="margin-bottom: 0;">Garantizamos el acceso a la información pública en cumplimiento con la LOTAIP y la Ley del CPCCS.</p>
        </div>
      </section>

      <!-- Main Layout -->
      <section class="container" style="padding-top: 40px;">
        <div class="subpage-container">
          <!-- Sidebar tabs navigation -->
          <aside class="subpage-sidebar" aria-label="Categorías de transparencia">
            <button class="subpage-sidebar-btn ${activeSec === 'lotaip' ? 'active' : ''}" data-tab="lotaip">
              <span>LOTAIP (Art. 7)</span> <i class="bi bi-chevron-right"></i>
            </button>
            <button class="subpage-sidebar-btn ${activeSec === 'rendicion' ? 'active' : ''}" data-tab="rendicion">
              <span>Rendición de Cuentas</span> <i class="bi bi-chevron-right"></i>
            </button>
            <button class="subpage-sidebar-btn ${activeSec === 'presupuesto' ? 'active' : ''}" data-tab="presupuesto">
              <span>Presupuesto Participativo</span> <i class="bi bi-chevron-right"></i>
            </button>
            <button class="subpage-sidebar-btn ${activeSec === 'cumplimiento' ? 'active' : ''}" data-tab="cumplimiento">
              <span>Cumplimiento Inst.</span> <i class="bi bi-chevron-right"></i>
            </button>
            <button class="subpage-sidebar-btn ${activeSec === 'obras' ? 'active' : ''}" data-tab="obras">
              <span>Obras y Proyectos</span> <i class="bi bi-chevron-right"></i>
            </button>
          </aside>

          <!-- Content and Search area -->
          <div class="subpage-content-wrapper" style="display:flex; flex-direction:column; gap: var(--space-4);">
            <!-- Real-time Search Box -->
            <div class="search-wrapper">
              <label for="transparencySearch" class="form-label" style="margin-bottom: var(--space-2);">Buscador de Documentos</label>
              <div class="search-box">
                <input type="text" id="transparencySearch" placeholder="Escribe el nombre del literal, proyecto o palabra clave para filtrar en tiempo real...">
                <button aria-label="Buscar"><i class="bi bi-search"></i></button>
              </div>
            </div>

            <!-- Documents List Container -->
            <div id="docs-explorer-container">
              <!-- Dynamically rendered documents by JS -->
            </div>
          </div>
        </div>
      </section>
    `,
    init: () => {
      let currentCategory = activeSec;
      const explorer = document.getElementById('docs-explorer-container');
      const searchInput = document.getElementById('transparencySearch');
      const sidebarButtons = document.querySelectorAll('.subpage-sidebar-btn');

      // Function to render filtered documents
      function renderDocumentsList() {
        if (!explorer) return;

        const filterText = searchInput ? searchInput.value.toLowerCase().trim() : '';

        // Filter the array
        const filtered = transparentDocs.filter(doc => {
          const matchesCategory = doc.category === currentCategory;
          const matchesSearch = doc.title.toLowerCase().includes(filterText) || 
                                doc.year.includes(filterText) ||
                                doc.format.toLowerCase().includes(filterText);
          return matchesCategory && matchesSearch;
        });

        // Generate HTML table or cards
        if (filtered.length === 0) {
          explorer.innerHTML = `
            <div class="empty-state" style="padding: var(--space-12) var(--space-4);">
              <i class="bi bi-search" style="font-size: 32px; color: var(--color-text-muted); margin-bottom: var(--space-4);"></i>
              <h5>No se encontraron documentos</h5>
              <p>Prueba buscando con otros términos o seleccionando otra categoría.</p>
            </div>
          `;
          return;
        }

        // Render Table layout
        explorer.innerHTML = `
          <h3 style="font-size: var(--text-base); font-weight:700; color: var(--color-primary); margin-bottom: var(--space-4); text-transform:uppercase;">
            Documentación Disponible: ${currentCategory === 'lotaip' ? 'LOTAIP' : currentCategory.replace('-', ' ')}
          </h3>
          <div class="lotaip-table-wrapper">
            <table class="lotaip-table">
              <thead>
                <tr>
                  <th style="width: 10%;">Año</th>
                  <th style="width: 60%;">Descripción del Documento</th>
                  <th style="width: 15%;">Tamaño</th>
                  <th style="width: 15%; text-align:right;">Archivo</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map(doc => `
                  <tr>
                    <td><strong>${doc.year}</strong></td>
                    <td>${doc.title}</td>
                    <td><span style="color:var(--color-text-muted); font-size:var(--text-xs);">${doc.size}</span></td>
                    <td style="text-align:right;">
                      <a href="#" class="lotaip-btn-download" onclick="event.preventDefault(); alert('Descargando archivo de demostración: ${doc.title}');">
                        <i class="bi bi-file-earmark-${doc.format === 'XLS' ? 'spreadsheet' : 'pdf'}"></i> ${doc.format}
                      </a>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `;
      }

      // Hook up sidebar category switching
      sidebarButtons.forEach(btn => {
        btn.onclick = () => {
          const tabId = btn.getAttribute('data-tab');
          currentCategory = tabId;
          
          sidebarButtons.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');

          // Reset search box on category change
          if (searchInput) searchInput.value = '';

          // Render
          renderDocumentsList();

          // Update hash URL parameter without reloading
          const newUrl = `#${window.location.hash.split('?')[0].replace('#', '')}?sec=${tabId}`;
          history.replaceState(null, '', newUrl);
        };
      });

      // Hook up search input real-time typing filter
      if (searchInput) {
        searchInput.addEventListener('input', renderDocumentsList);
      }

      // Initial render call
      renderDocumentsList();
    }
  };
}
