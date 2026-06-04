// Lazy-loading Leaflet helper
function loadLeaflet(callback) {
  if (window.L) {
    callback();
    return;
  }
  const script = document.createElement('script');
  script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
  script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
  script.crossOrigin = '';
  script.onload = callback;
  document.head.appendChild(script);
}

export function renderContacto(params) {
  const defaultType = params.type || 'solicitud';

  return {
    title: 'Contacto y Ubicación — GAD Parroquial Rural de Chura',
    html: `
      <!-- Subpage Header -->
      <section class="bg-alt" style="padding-top: 140px; padding-bottom: 40px; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <span class="badge badge-accent" style="margin-bottom: var(--space-2);">Canales Oficiales</span>
          <h1 style="font-family: var(--font-display); font-size: var(--text-3xl);">Contacto y Ubicación</h1>
          <p style="margin-bottom: 0;">Ponte en contacto con la administración, envía trámites o visítanos físicamente.</p>
        </div>
      </section>

      <!-- Contact Page Grid -->
      <section class="container" style="padding-top: 40px;">
        <div class="contact-grid">
          <!-- Left Col: Form and Map -->
          <div style="display:flex; flex-direction:column; gap: var(--space-6);">
            <div class="card" id="contact-card-form">
              <h3 style="margin-bottom: var(--space-4); color:var(--color-primary); font-family:var(--font-display); font-size: var(--text-xl);">Formulario de Trámites y Consultas</h3>
              
              <!-- Steps Indicator -->
              <div class="form-steps-indicator">
                <div class="step-indicator-dot active" id="dot-step-1"></div>
                <div class="step-indicator-dot" id="dot-step-2"></div>
              </div>

              <form id="multi-step-form" novalidate>
                <!-- STEP 1: Personal Information -->
                <div class="form-step active" id="step-1">
                  <div class="form-group" id="grp-nombre">
                    <label class="form-label" for="txt-nombre">Nombre Completo *</label>
                    <input type="text" class="form-control-input" id="txt-nombre" placeholder="Ej. Juan Pérez">
                    <span class="form-error-msg" id="err-nombre"></span>
                  </div>

                  <div class="form-group" id="grp-email">
                    <label class="form-label" for="txt-email">Correo Electrónico *</label>
                    <input type="email" class="form-control-input" id="txt-email" placeholder="Ej. juan@correo.com">
                    <span class="form-error-msg" id="err-email"></span>
                  </div>

                  <div class="form-group" id="grp-telefono">
                    <label class="form-label" for="txt-telefono">Teléfono / Celular</label>
                    <input type="tel" class="form-control-input" id="txt-telefono" placeholder="Ej. 0987654321">
                  </div>

                  <div class="form-group">
                    <label class="form-label" for="sel-tramite">Tipo de Solicitud *</label>
                    <select class="form-control-input" id="sel-tramite" style="appearance: auto;">
                      <option value="solicitud" ${defaultType === 'solicitud' || defaultType === 'tramite' ? 'selected' : ''}>Solicitud / Trámite Administrativo</option>
                      <option value="consulta" ${defaultType === 'consulta' ? 'selected' : ''}>Consulta General / Información</option>
                      <option value="queja">Reclamo / Queja Ciudadana</option>
                    </select>
                  </div>
                </div>

                <!-- STEP 2: Message details -->
                <div class="form-step" id="step-2">
                  <div class="form-group" id="grp-asunto">
                    <label class="form-label" for="txt-asunto">Asunto del Mensaje *</label>
                    <input type="text" class="form-control-input" id="txt-asunto" placeholder="Ej. Solicitud de mejora de alumbrado">
                    <span class="form-error-msg" id="err-asunto"></span>
                  </div>

                  <div class="form-group" id="grp-mensaje">
                    <label class="form-label" for="txt-mensaje">Descripción de la Solicitud / Mensaje *</label>
                    <textarea class="form-control-textarea" id="txt-mensaje" rows="5" placeholder="Escribe los detalles de tu solicitud aquí..."></textarea>
                    <span class="form-error-msg" id="err-mensaje"></span>
                  </div>

                  <div class="form-group" style="display:flex; gap:8px; align-items:center;">
                    <input type="checkbox" id="chk-terminos" style="width:16px; height:16px; cursor:pointer;">
                    <label for="chk-terminos" style="font-size:var(--text-xs); color:var(--color-text-secondary); cursor:pointer;">Acepto que mi información sea procesada para fines de respuesta administrativa.</label>
                  </div>
                  <span class="form-error-msg" id="err-terminos" style="display:none; margin-bottom:12px;">Debe aceptar los términos de procesamiento.</span>
                </div>

                <!-- Navigation buttons -->
                <div class="form-navigation">
                  <button type="button" class="btn btn-outline" id="btn-prev" style="display:none;">Anterior</button>
                  <span style="flex-grow:1;"></span>
                  <button type="button" class="btn btn-primary" id="btn-next">Siguiente</button>
                  <button type="submit" class="btn btn-primary" id="btn-submit" style="display:none;">Enviar Trámite</button>
                </div>
              </form>
            </div>
            
            <!-- Success Message Card (hidden initially) -->
            <div class="card" id="success-card" style="display:none; text-align:center; padding: var(--space-8); border-color:var(--color-success);">
              <i class="bi bi-check-circle-fill" style="font-size: 56px; color:var(--color-success); display:block; margin-bottom:var(--space-4);"></i>
              <h3 style="color:var(--color-success);">¡Trámite Enviado con Éxito!</h3>
              <p style="margin-top:var(--space-2); margin-bottom:var(--space-6);">Su solicitud ha sido ingresada en el buzón ciudadano digital. Se le enviará una respuesta al correo registrado.</p>
              
              <div style="background-color:var(--color-bg-alt); padding:var(--space-4); border-radius:var(--radius-md); font-family:monospace; font-size:var(--text-base); margin-bottom:var(--space-6); border:1px solid var(--color-border);">
                Código de Seguimiento:<br>
                <strong style="font-size:var(--text-lg); color:var(--color-primary);" id="tracking-code">CHU-983172</strong>
              </div>
              <button class="btn btn-primary" id="btn-reset-form">Enviar otro mensaje</button>
            </div>

            <!-- Leaflet Map Container -->
            <div>
              <h4 style="margin-bottom: var(--space-3); color: var(--color-primary); font-family:var(--font-display); font-size:var(--text-lg);">Ubicación en el Mapa</h4>
              <div id="contact-map"></div>
            </div>
          </div>

          <!-- Right Col: Contact info sidebar -->
          <div class="contact-info">
            <div class="card card-accent-border">
              <h3 style="margin-bottom:var(--space-4); font-size:var(--text-base);">Atención Presencial</h3>
              <div class="contact-info-item">
                <div class="contact-info-icon"><i class="bi bi-geo-alt"></i></div>
                <div class="contact-info-text">
                  <h4>Dirección</h4>
                  <p>Vía Esmeraldas-Quinindé, Entrada J3 (hacia el Río Esmeraldas), Cabecera Parroquial de Chura, Quinindé, Esmeraldas, Ecuador.</p>
                </div>
              </div>
            </div>

            <div class="card card-accent-border">
              <h3 style="margin-bottom:var(--space-4); font-size:var(--text-base);">Canales Telefónicos y Digitales</h3>
              <div class="contact-info-item" style="margin-bottom:var(--space-4);">
                <div class="contact-info-icon"><i class="bi bi-telephone"></i></div>
                <div class="contact-info-text">
                  <h4>Teléfono Fijo</h4>
                  <p>(06) 3039-442</p>
                </div>
              </div>
              <div class="contact-info-item">
                <div class="contact-info-icon"><i class="bi bi-envelope"></i></div>
                <div class="contact-info-text">
                  <h4>Correo Institucional</h4>
                  <p>gadchura19@gmail.com</p>
                </div>
              </div>
            </div>

            <div class="card card-accent-border">
              <h3 style="margin-bottom:var(--space-4); font-size:var(--text-base);">Horarios de Atención</h3>
              <div class="contact-info-item">
                <div class="contact-info-icon"><i class="bi bi-clock"></i></div>
                <div class="contact-info-text">
                  <h4>Administración y Secretaría</h4>
                  <p>Lunes a Viernes: 08:00 - 12:30 | 13:30 - 17:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `,
    init: () => {
      // 1. Initialize Leaflet Map Centered in Chura
      loadLeaflet(() => {
        const churaCoords = [0.6005, -79.4834];
        const map = L.map('contact-map', { scrollWheelZoom: false }).setView(churaCoords, 14);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);

        const customIcon = L.divIcon({
          className: 'custom-map-pin',
          html: `<div style="background-color:var(--color-primary); width:18px; height:18px; border-radius:50%; border:3px solid #fff; box-shadow:0 2px 5px rgba(0,0,0,0.3);"></div>`,
          iconSize: [18, 18],
          iconAnchor: [9, 9]
        });

        L.marker(churaCoords, { icon: customIcon }).addTo(map)
          .bindPopup(`
            <div style="font-family:var(--font-body); font-size:12px;">
              <strong style="color:var(--color-primary);">GAD Chura</strong><br>Edificio Administrativo del Gobierno Parroquial.
            </div>
          `)
          .openPopup();
      });

      // 2. Multi-step Form Logic
      let currentStep = 1;
      const formCard = document.getElementById('contact-card-form');
      const successCard = document.getElementById('success-card');
      const form = document.getElementById('multi-step-form');
      
      const step1 = document.getElementById('step-1');
      const step2 = document.getElementById('step-2');
      const dot1 = document.getElementById('dot-step-1');
      const dot2 = document.getElementById('dot-step-2');

      const btnNext = document.getElementById('btn-next');
      const btnPrev = document.getElementById('btn-prev');
      const btnSubmit = document.getElementById('btn-submit');
      
      // Fields
      const txtNombre = document.getElementById('txt-nombre');
      const txtEmail = document.getElementById('txt-email');
      const txtAsunto = document.getElementById('txt-asunto');
      const txtMensaje = document.getElementById('txt-mensaje');
      const chkTerminos = document.getElementById('chk-terminos');

      // Error containers
      const errNombre = document.getElementById('err-nombre');
      const errEmail = document.getElementById('err-email');
      const errAsunto = document.getElementById('err-asunto');
      const errMensaje = document.getElementById('err-mensaje');
      const errTerminos = document.getElementById('err-terminos');

      function validateStep1() {
        let isValid = true;
        
        // Validate Name
        if (!txtNombre.value.trim()) {
          document.getElementById('grp-nombre').classList.add('has-error');
          errNombre.textContent = 'El nombre completo es requerido.';
          isValid = false;
        } else {
          document.getElementById('grp-nombre').classList.remove('has-error');
          errNombre.textContent = '';
        }

        // Validate Email
        const emailVal = txtEmail.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailVal) {
          document.getElementById('grp-email').classList.add('has-error');
          errEmail.textContent = 'El correo electrónico es requerido.';
          isValid = false;
        } else if (!emailRegex.test(emailVal)) {
          document.getElementById('grp-email').classList.add('has-error');
          errEmail.textContent = 'Ingrese un correo electrónico válido.';
          isValid = false;
        } else {
          document.getElementById('grp-email').classList.remove('has-error');
          errEmail.textContent = '';
        }

        return isValid;
      }

      function validateStep2() {
        let isValid = true;

        // Validate Asunto
        if (!txtAsunto.value.trim()) {
          document.getElementById('grp-asunto').classList.add('has-error');
          errAsunto.textContent = 'El asunto es requerido.';
          isValid = false;
        } else {
          document.getElementById('grp-asunto').classList.remove('has-error');
          errAsunto.textContent = '';
        }

        // Validate Mensaje
        if (!txtMensaje.value.trim()) {
          document.getElementById('grp-mensaje').classList.add('has-error');
          errMensaje.textContent = 'El mensaje o descripción del trámite es requerido.';
          isValid = false;
        } else {
          document.getElementById('grp-mensaje').classList.remove('has-error');
          errMensaje.textContent = '';
        }

        // Validate Terminos
        if (!chkTerminos.checked) {
          errTerminos.style.display = 'block';
          isValid = false;
        } else {
          errTerminos.style.display = 'none';
        }

        return isValid;
      }

      btnNext.onclick = () => {
        if (currentStep === 1) {
          if (validateStep1()) {
            currentStep = 2;
            
            // Toggle view
            step1.classList.remove('active');
            step2.classList.add('active');
            
            // Toggle dots
            dot1.classList.remove('active');
            dot2.classList.add('active');

            // Toggle buttons
            btnPrev.style.display = 'inline-flex';
            btnNext.style.display = 'none';
            btnSubmit.style.display = 'inline-flex';
          }
        }
      };

      btnPrev.onclick = () => {
        if (currentStep === 2) {
          currentStep = 1;

          // Toggle view
          step2.classList.remove('active');
          step1.classList.add('active');
          
          // Toggle dots
          dot2.classList.remove('active');
          dot1.classList.add('active');

          // Toggle buttons
          btnPrev.style.display = 'none';
          btnNext.style.display = 'inline-flex';
          btnSubmit.style.display = 'none';
        }
      };

      // Form submission
      if (form) {
        form.onsubmit = (e) => {
          e.preventDefault();
          
          if (validateStep2()) {
            // Generate simulated tracking code
            const code = 'CHU-' + Math.floor(100000 + Math.random() * 900000);
            document.getElementById('tracking-code').textContent = code;
            
            // Hide Form and Show Success Card
            formCard.style.display = 'none';
            successCard.style.display = 'block';
          }
        };
      }

      // Reset form on clicking CTA
      const btnReset = document.getElementById('btn-reset-form');
      if (btnReset) {
        btnReset.onclick = () => {
          // Reset fields
          form.reset();
          currentStep = 1;
          
          // Reset layout view
          step1.classList.add('active');
          step2.classList.remove('active');
          dot1.classList.add('active');
          dot2.classList.remove('active');

          btnPrev.style.display = 'none';
          btnNext.style.display = 'inline-flex';
          btnSubmit.style.display = 'none';

          // Toggle card displays
          successCard.style.display = 'none';
          formCard.style.display = 'block';
        };
      }
    }
  };
}
