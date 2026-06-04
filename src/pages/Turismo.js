export function renderTurismo(params) {
  return {
    title: 'Turismo y Atractivos — GAD Parroquial Rural de Chura',
    html: `
      <!-- Subpage Header -->
      <section class="bg-alt" style="padding-top: 140px; padding-bottom: 40px; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <span class="badge badge-accent" style="margin-bottom: var(--space-2);">Turismo Ecológico</span>
          <h1 style="font-family: var(--font-display); font-size: var(--text-3xl);">Atractivos de Chura</h1>
          <p style="margin-bottom: 0;">Descubre los parajes naturales, la biodiversidad y la rica gastronomía ancestral de nuestra parroquia rural.</p>
        </div>
      </section>

      <!-- Main Attractions -->
      <section class="container" style="padding-top: 40px;">
        <div class="section-title text-center">
          <h2>Ecoturismo y Aventura</h2>
          <p>Nuestra parroquia ofrece hermosos parajes fluviales y boscosos perfectos para desconectar de la ciudad</p>
        </div>

        <div class="turismo-grid">
          <!-- Attraction 1 -->
          <article class="turismo-card">
            <div style="background-color: var(--color-primary-opaque); height:240px; display:flex; align-items:center; justify-content:center; flex-direction:column; gap:8px;">
              <i class="bi bi-water" style="font-size: 48px; color: var(--color-primary);"></i>
              <span style="font-weight:600; font-size:var(--text-xs); color:var(--color-primary); letter-spacing:0.05em; text-transform:uppercase;">Actividad fluvial</span>
            </div>
            <div class="turismo-body">
              <h3>El Majestuoso Río Esmeraldas</h3>
              <p>El cauce del río Esmeraldas baña las playas de Chura, sirviendo como escenario idóneo para paseos en bote, canotaje artesanal y pesca deportiva. En sus orillas se encuentran balnearios naturales frecuentados por familias locales.</p>
            </div>
          </article>

          <!-- Attraction 2 -->
          <article class="turismo-card">
            <div style="background-color: var(--color-primary-opaque); height:240px; display:flex; align-items:center; justify-content:center; flex-direction:column; gap:8px;">
              <i class="bi bi-tree" style="font-size: 48px; color: var(--color-primary);"></i>
              <span style="font-weight:600; font-size:var(--text-xs); color:var(--color-primary); letter-spacing:0.05em; text-transform:uppercase;">Sendero nativo</span>
            </div>
            <div class="turismo-body">
              <h3>Bosques Húmedos del Chocó</h3>
              <p>Chura cuenta con senderos que conducen a remanentes de bosques tropicales. Ideal para senderismo de aventura, avistamiento de aves exóticas (como tucanes y loros) y la observación de flora nativa y monos aulladores en su hábitat.</p>
            </div>
          </article>

          <!-- Attraction 3 -->
          <article class="turismo-card">
            <div style="background-color: var(--color-primary-opaque); height:240px; display:flex; align-items:center; justify-content:center; flex-direction:column; gap:8px;">
              <i class="bi bi-cup-hot" style="font-size: 48px; color: var(--color-primary);"></i>
              <span style="font-weight:600; font-size:var(--text-xs); color:var(--color-primary); letter-spacing:0.05em; text-transform:uppercase;">Gastronomía típica</span>
            </div>
            <div class="turismo-body">
              <h3>Gastronomía Ancestral</h3>
              <p>Disfruta de la sazón tradicional esmeraldeña en Chura: el famoso <strong>encocao de pescado, pollo criollo o camarón de río</strong> sazonado con chillangua y chirarán. Prueba también los majados de plátano verde con queso y chicharrón.</p>
            </div>
          </article>

          <!-- Attraction 4 -->
          <article class="turismo-card">
            <div style="background-color: var(--color-primary-opaque); height:240px; display:flex; align-items:center; justify-content:center; flex-direction:column; gap:8px;">
              <i class="bi bi-calendar-event" style="font-size: 48px; color: var(--color-primary);"></i>
              <span style="font-weight:600; font-size:var(--text-xs); color:var(--color-primary); letter-spacing:0.05em; text-transform:uppercase;">Fiestas cívicas</span>
            </div>
            <div class="turismo-body">
              <h3>Festividades de Parroquialización</h3>
              <p>Cada <strong>27 de agosto</strong>, Chura celebra sus fiestas de parroquialización. El pueblo se llena de desfiles cívicos, comparsas folclóricas afro-ecuatorianas, cabalgatas agrícolas y la elección de la reina, atrayendo a visitantes del cantón.</p>
            </div>
          </article>
        </div>
      </section>

      <!-- Turismo Sostenible Alert -->
      <section class="container" style="padding-top:0;">
        <div class="card" style="background-color: var(--color-primary-opaque); border-color: var(--color-primary); text-align:center; padding: var(--space-8);">
          <h3 style="color:var(--color-primary); margin-bottom:var(--space-2);"><i class="bi bi-shield-check"></i> Ecoturismo Responsable</h3>
          <p style="max-width:650px; margin:0 auto; font-size:var(--text-sm);">
            El GAD Parroquial Rural de Chura promueve el ecoturismo sostenible y de bajo impacto. Exhortamos a todos los visitantes a proteger nuestras fuentes de agua, no arrojar basura en los senderos y respetar las especies silvestres del bosque húmedo tropical.
          </p>
        </div>
      </section>
    `
  };
}
