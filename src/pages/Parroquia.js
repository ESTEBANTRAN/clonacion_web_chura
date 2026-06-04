export function renderParroquia(params) {
  const activeSection = params.sec || 'historia';

  return {
    title: 'La Parroquia — GAD Parroquial Rural de Chura',
    html: `
      <!-- Subpage Header -->
      <section class="bg-alt" style="padding-top: 140px; padding-bottom: 40px; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <span class="badge badge-accent" style="margin-bottom: var(--space-2);">Territorio</span>
          <h1 style="font-family: var(--font-display); font-size: var(--text-3xl);">La Parroquia Chura</h1>
          <p style="margin-bottom: 0;">Conoce la historia, geografía, símbolos y riqueza ecológica de nuestra tierra.</p>
        </div>
      </section>

      <!-- Main Layout -->
      <section class="container" style="padding-top: 40px;">
        <div class="subpage-container">
          <!-- Sidebar tabs navigation -->
          <aside class="subpage-sidebar" aria-label="Secciones de la parroquia">
            <button class="subpage-sidebar-btn ${activeSection === 'historia' ? 'active' : ''}" data-tab="historia">
              <span>Historia Parroquial</span> <i class="bi bi-chevron-right"></i>
            </button>
            <button class="subpage-sidebar-btn ${activeSection === 'simbolos' ? 'active' : ''}" data-tab="simbolos">
              <span>Símbolos Cívicos</span> <i class="bi bi-chevron-right"></i>
            </button>
            <button class="subpage-sidebar-btn ${activeSection === 'geografia' ? 'active' : ''}" data-tab="geografia">
              <span>Geografía y Clima</span> <i class="bi bi-chevron-right"></i>
            </button>
            <button class="subpage-sidebar-btn ${activeSection === 'biodiversidad' ? 'active' : ''}" data-tab="biodiversidad">
              <span>Flora y Fauna</span> <i class="bi bi-chevron-right"></i>
            </button>
          </aside>

          <!-- Tab Content Area -->
          <div class="subpage-content-wrapper">
            <!-- Historia -->
            <article id="tab-historia" class="subpage-tab-content ${activeSection === 'historia' ? 'active' : ''}">
              <h2 style="font-family: var(--font-display); font-size: var(--text-2xl); color: var(--color-primary);">Historia Parroquial</h2>
              <p>La Parroquia Rural de Chura, ubicada en el cantón Quinindé, provincia de Esmeraldas, posee raíces históricas ligadas a las culturas precolombinas del litoral ecuatoriano. Su nombre proviene de vocablos originarios de los antiguos caciques de la zona fluvial del río Esmeraldas.</p>
              
              <h3 style="margin-top: var(--space-6); margin-bottom: var(--space-3);">Parroquialización Oficial</h3>
              <p>Chura fue constituida formalmente como parroquia rural el <strong>27 de agosto de 1955</strong>, bajo el esfuerzo colectivo de sus primeros pobladores, quienes buscaban organizar el territorio para impulsar la educación, el comercio de productos agrícolas y la conectividad fluvial.</p>
              
              <h3 style="margin-top: var(--space-6); margin-bottom: var(--space-3);">Evolución Económica</h3>
              <p>Desde sus inicios, la principal fuente de sustento de los chureños ha sido el trabajo de la tierra. Las primeras décadas estuvieron marcadas por el cultivo y exportación de banano, cacao nacional fino de aroma, café y tagua. Con el tiempo, la parroquia diversificó su producción agraria e incorporó la ganadería de doble propósito, fortaleciendo el comercio local.</p>
            </article>

            <!-- Símbolos Cívicos -->
            <article id="tab-simbolos" class="subpage-tab-content ${activeSection === 'simbolos' ? 'active' : ''}">
              <h2 style="font-family: var(--font-display); font-size: var(--text-2xl); color: var(--color-primary);">Símbolos Cívicos</h2>
              <p>Los símbolos de Chura reflejan la identidad, la fuerza del trabajo agrícola y el espíritu de libertad de su gente.</p>
              
              <div class="grid-2" style="margin-top: var(--space-6);">
                <div class="card card-accent-border">
                  <h4 style="margin-bottom: var(--space-2); color: var(--color-primary);">La Bandera</h4>
                  <p>Compuesta por tres franjas horizontales iguales:</p>
                  <ul style="list-style:disc; padding-left: var(--space-4); margin-bottom: var(--space-2); font-size: var(--text-sm);">
                    <li><strong>Verde:</strong> Representa la exuberante vegetación y la esperanza de sus campos.</li>
                    <li><strong>Blanco:</strong> Simboliza la paz y la armonía de la comunidad rural.</li>
                    <li><strong>Amarillo:</strong> Representa la riqueza de la producción de cacao y sol del trópico.</li>
                  </ul>
                </div>
                <div class="card card-accent-border">
                  <h4 style="margin-bottom: var(--space-2); color: var(--color-primary);">El Escudo</h4>
                  <p>El blasón parroquial muestra los elementos de soberanía local: el imponente Río Esmeraldas cruzando sus valles, la cornucopia derramando cacao y frutas tropicales, y las herramientas de labranza que ensalzan el sudor del campesino.</p>
                </div>
              </div>

              <h3 style="margin-top: var(--space-6); margin-bottom: var(--space-3);">Himno a Chura</h3>
              <p style="font-style: italic; line-height: 1.8; text-align: center; background-color: var(--color-bg-alt); padding: var(--space-6); border-radius: var(--radius-md);">
                "¡Salve, oh Chura, terruño de gloria, /
                cuna altiva de amor y trabajo, /
                que al amparo de ríos y selvas /
                labras siempre un futuro tenaz! /
                De tus campos brota la riqueza, /
                tu cacao es orgullo y blasón, /
                tus mujeres y hombres cantando /
                llevan siempre el honor de la patria."
              </p>
            </article>

            <!-- Geografía y Clima -->
            <article id="tab-geografia" class="subpage-tab-content ${activeSection === 'geografia' ? 'active' : ''}">
              <h2 style="font-family: var(--font-display); font-size: var(--text-2xl); color: var(--color-primary);">Geografía y Límites Territoriales</h2>
              <p>Chura se encuentra asentada en la zona noroccidental del Ecuador, políticamente perteneciente al Cantón Quinindé, en la Provincia de Esmeraldas. Su geografía se caracteriza por valles fluviales y lomas suaves aptas para la agricultura de ciclo corto y perenne.</p>
              
              <h3 style="margin-top: var(--space-6); margin-bottom: var(--space-3);">Climatología</h3>
              <p>El clima de la parroquia es <strong>Mega-térmico lluvioso (Tropical Húmedo)</strong>, regulado por la influencia de la cuenca del Río Esmeraldas. Presenta temperaturas que oscilan entre los <strong>24°C y 28°C</strong> de forma constante durante todo el año, con un ciclo de alta pluviosidad entre los meses de enero a mayo.</p>

              <h3 style="margin-top: var(--space-6); margin-bottom: var(--space-3);">Hidrografía</h3>
              <p>La parroquia está cruzada por el <strong>Río Esmeraldas</strong> y numerosos esteros tributarios, lo que garantiza el riego de plantaciones y funciona históricamente como vía de transporte y esparcimiento turístico para sus recintos aledaños.</p>
            </article>

            <!-- Flora y Fauna -->
            <article id="tab-biodiversidad" class="subpage-tab-content ${activeSection === 'biodiversidad' ? 'active' : ''}">
              <h2 style="font-family: var(--font-display); font-size: var(--text-2xl); color: var(--color-primary);">Biodiversidad de la Parroquia</h2>
              <p>La riqueza ecológica de Chura se integra al ecosistema de bosque húmedo tropical del Chocó biogeográfico, uno de los puntos calientes de biodiversidad más importantes del planeta.</p>
              
              <div class="grid-2" style="margin-top: var(--space-6);">
                <div>
                  <h4 style="margin-bottom: var(--space-2); color: var(--color-primary);"><i class="bi bi-tree"></i> Flora Representativa</h4>
                  <p>Los remanentes boscosos albergan árboles maderables valiosos como el <strong>guayacán, moral bobo, laurel, bambú, caña guadua y matapalos</strong>. Asimismo, abundan las especies epífitas como orquídeas y bromelias silvestres.</p>
                </div>
                <div>
                  <h4 style="margin-bottom: var(--space-2); color: var(--color-primary);"><i class="bi bi-bug"></i> Fauna Silvestre</h4>
                  <p>La fauna local incluye mamíferos como el <strong>mono aullador, armadillos y guantas</strong>. En el plano de las aves, Chura es hogar de hermosos ejemplares de tucanes chocoanos, loros coroniamarillos y colibríes. Sus ríos contienen peces nativos como el sábalo y la guaña.</p>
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
