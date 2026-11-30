/* =========================================================
   TRAZO.ISO — Lógica interactiva multipágina
   ========================================================= */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initTimeline();
  initGallery();
  initGuides();
  initScaleCalculator();
});

/* =========================================================
   1. MENÚ MÓVIL
   ========================================================= */
function initNavigation() {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-drawer .btn');

  if (!menuToggle || !mobileDrawer) return;

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    mobileDrawer.hidden = isExpanded;
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileDrawer.hidden) {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
      menuToggle.focus();
    }
  });
}

/* =========================================================
   2. LÍNEA DE TIEMPO HISTÓRICA (historia.html)
   ========================================================= */
const TIMELINE_DATA = {
  antiguedad: {
    step: '01 / 04',
    badge: 'ETAPA 01 // MESOPOTAMIA Y EGIPTO',
    date: 'c. 2150 – 500 a.C.',
    title: 'Orígenes y Antigüedad',
    description:
      'Las primeras civilizaciones desarrollaron representaciones ortogonales tempranas para planificar templos, canales de riego y fortalezas. Destaca la estatua del rey Gudea de Lagash (Mesopotamia), con la planta de un templo grabada a escala sobre piedra.',
    highlights: [
      'Tablillas de arcilla babilónicas con plantas de edificaciones y parcelas.',
      'Papiros egipcios cuadriculados para alinear fachadas, columnas y tumbas.',
      'Uso de cuerdas con nudos, plomadas y escuadras de madera como base métrica.'
    ],
    svg: `
      <svg viewBox="0 0 360 230" role="img" aria-label="Representación de planta antigua mesopotámica sobre tablilla">
        <rect x="10" y="10" width="340" height="210" rx="6" fill="#0B2545" stroke="#8DA9C4" stroke-width="1.2"/>
        <path d="M50 45 H310 M50 185 H310 M50 45 V185 M310 45 V185" stroke="#8DA9C4" stroke-width="0.7" stroke-dasharray="4 4"/>
        <rect x="85" y="60" width="190" height="110" fill="none" stroke="#EEF4F8" stroke-width="2.2"/>
        <rect x="105" y="80" width="150" height="70" fill="none" stroke="#FFB703" stroke-width="1.4"/>
        <line x1="180" y1="50" x2="180" y2="180" stroke="#EE6C4D" stroke-width="1" stroke-dasharray="8 4"/>
        <rect x="160" y="162" width="40" height="16" fill="#0B2545" stroke="#EEF4F8" stroke-width="1.6"/>
        <text x="180" y="34" fill="#FFB703" font-family="Roboto Mono, monospace" font-size="10" text-anchor="middle">PLANTA TEMPLO // ESCALA APROX. (GUDEA)</text>
        <text x="180" y="205" fill="#8DA9C4" font-family="Roboto Mono, monospace" font-size="9" text-anchor="middle">TRAZADO ORTOGONAL SOBRE PIEDRA Y PAPIRO</text>
      </svg>`
  },
  renacimiento: {
    step: '02 / 04',
    badge: 'ETAPA 02 // PERSPECTIVA Y TRATADOS',
    date: 'Siglos XV – XVI',
    title: 'Renacimiento',
    description:
      'El arte y la ingeniería convergen. Filippo Brunelleschi formula las leyes matemáticas de la perspectiva cónica y Leonardo da Vinci perfecciona los dibujos en corte, despiece y mecanismo para documentar máquinas e inventos con claridad espacial.',
    highlights: [
      'Invención y sistematización de la perspectiva geométrica con punto de fuga.',
      'Primeros dibujos técnicos en sección y vista explosionada en los códices de Da Vinci.',
      'Publicación de tratados arquitectónicos (Alberti, Palladio) con proporciones rigurosas.'
    ],
    svg: `
      <svg viewBox="0 0 360 230" role="img" aria-label="Esquema de perspectiva geométrica renacentista con punto de fuga">
        <rect x="10" y="10" width="340" height="210" rx="6" fill="#0B2545" stroke="#8DA9C4" stroke-width="1.2"/>
        <line x1="25" y1="105" x2="335" y2="105" stroke="#8DA9C4" stroke-width="1" stroke-dasharray="6 4"/>
        <circle cx="180" cy="105" r="4" fill="#EE6C4D"/>
        <line x1="180" y1="105" x2="60" y2="40" stroke="#FFB703" stroke-width="1"/>
        <line x1="180" y1="105" x2="300" y2="40" stroke="#FFB703" stroke-width="1"/>
        <line x1="180" y1="105" x2="60" y2="185" stroke="#FFB703" stroke-width="1"/>
        <line x1="180" y1="105" x2="300" y2="185" stroke="#FFB703" stroke-width="1"/>
        <rect x="92" y="57" width="176" height="110" fill="none" stroke="#EEF4F8" stroke-width="2"/>
        <rect x="132" y="79" width="96" height="62" fill="none" stroke="#8DA9C4" stroke-width="1.5"/>
        <text x="180" y="30" fill="#FFB703" font-family="Roboto Mono, monospace" font-size="10" text-anchor="middle">PERSPECTIVA CÓNICA // PUNTO DE FUGA CENTRAL</text>
        <text x="180" y="205" fill="#8DA9C4" font-family="Roboto Mono, monospace" font-size="9" text-anchor="middle">LEONARDO DA VINCI &amp; BRUNELLESCHI</text>
      </svg>`
  },
  industrial: {
    step: '03 / 04',
    badge: 'ETAPA 03 // GEOMETRÍA DESCRIPTIVA',
    date: '1795 – Siglo XIX',
    title: 'Revolución Industrial',
    description:
      'La producción en serie exigió planos exactos e intercambiables. Gaspard Monge sistematizó la Geometría Descriptiva mediante proyecciones diédricas ortogonales, sentando la base de la normalización moderna del dibujo de máquinas.',
    highlights: [
      'Gaspard Monge publica "Géométrie Descriptive" (1799): proyección en planta y alzado.',
      'Nacimiento de las copias cianotipo (blueprints) en papel azul con líneas blancas.',
      'Fundación de organismos de estandarización técnica (DIN, ASA/ANSI e ISO).'
    ],
    svg: `
      <svg viewBox="0 0 360 230" role="img" aria-label="Proyección diédrica de Gaspard Monge">
        <rect x="10" y="10" width="340" height="210" rx="6" fill="#0B2545" stroke="#8DA9C4" stroke-width="1.2"/>
        <line x1="45" y1="115" x2="315" y2="115" stroke="#EE6C4D" stroke-width="1.6"/>
        <text x="308" y="108" fill="#EE6C4D" font-family="Roboto Mono, monospace" font-size="9" text-anchor="end">LÍNEA DE TIERRA (LT)</text>
        <polygon points="95,100 175,100 175,65 135,45 95,65" fill="none" stroke="#EEF4F8" stroke-width="2"/>
        <rect x="95" y="132" width="80" height="44" fill="none" stroke="#EEF4F8" stroke-width="2"/>
        <line x1="135" y1="45" x2="135" y2="176" stroke="#FFB703" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="95" y1="100" x2="95" y2="132" stroke="#8DA9C4" stroke-width="0.9" stroke-dasharray="3 3"/>
        <line x1="175" y1="100" x2="175" y2="132" stroke="#8DA9C4" stroke-width="0.9" stroke-dasharray="3 3"/>
        <rect x="215" y="55" width="75" height="45" fill="none" stroke="#FFB703" stroke-width="1.6"/>
        <circle cx="252" cy="154" r="22" fill="none" stroke="#FFB703" stroke-width="1.6"/>
        <text x="180" y="30" fill="#FFB703" font-family="Roboto Mono, monospace" font-size="10" text-anchor="middle">SISTEMA DIÉDRICO // GASPARD MONGE</text>
        <text x="180" y="205" fill="#8DA9C4" font-family="Roboto Mono, monospace" font-size="9" text-anchor="middle">PROYECCIÓN ORTOGONAL &amp; NORMALIZACIÓN</text>
      </svg>`
  },
  moderna: {
    step: '04 / 04',
    badge: 'ETAPA 04 // CAD, 3D PARAMÉTRICO Y BIM',
    date: '1960 – Actualidad',
    title: 'Era Moderna y Digital',
    description:
      'Del Sketchpad de Ivan Sutherland (1963) al modelado paramétrico 3D, los gemelos digitales y el estándar BIM. Hoy el plano 2D deriva dinámicamente del modelo tridimensional inteligente, integrando cálculo estructural y fabricación CNC.',
    highlights: [
      'Transición de los estiradores y estilógrafos al dibujo vectorial CAD 2D/3D.',
      'Modelado paramétrico asociativo: modificar una cota actualiza todo el ensamble.',
      'Metodología BIM y fabricación digital directa (CAM, impresión 3D e interoperabilidad).'
    ],
    svg: `
      <svg viewBox="0 0 360 230" role="img" aria-label="Malla paramétrica 3D CAD">
        <rect x="10" y="10" width="340" height="210" rx="6" fill="#0B2545" stroke="#8DA9C4" stroke-width="1.2"/>
        <polygon points="180,45 255,82 255,152 180,188 105,152 105,82" fill="rgba(19,64,116,0.45)" stroke="#EEF4F8" stroke-width="2"/>
        <line x1="180" y1="117" x2="180" y2="188" stroke="#EEF4F8" stroke-width="1.8"/>
        <line x1="180" y1="117" x2="255" y2="82" stroke="#EEF4F8" stroke-width="1.8"/>
        <line x1="180" y1="117" x2="105" y2="82" stroke="#EEF4F8" stroke-width="1.8"/>
        <line x1="142" y1="64" x2="217" y2="100" stroke="#FFB703" stroke-width="1" stroke-dasharray="4 3"/>
        <line x1="217" y1="64" x2="142" y2="100" stroke="#FFB703" stroke-width="1" stroke-dasharray="4 3"/>
        <circle cx="180" cy="117" r="4" fill="#EE6C4D"/>
        <text x="180" y="30" fill="#FFB703" font-family="Roboto Mono, monospace" font-size="10" text-anchor="middle">ENTORNO CAD 3D // GEMELO DIGITAL BIM</text>
        <text x="180" y="206" fill="#8DA9C4" font-family="Roboto Mono, monospace" font-size="9" text-anchor="middle">X: 120.000  Y: 85.000  Z: 64.500</text>
      </svg>`
  }
};

function initTimeline() {
  const visualEl = document.getElementById('timeline-visual');
  if (!visualEl) return;

  const eraKeys = Object.keys(TIMELINE_DATA);
  const nodes = document.querySelectorAll('.timeline-node');
  const badgeEl = document.getElementById('timeline-era-badge');
  const dateEl = document.getElementById('timeline-era-date');
  const titleEl = document.getElementById('timeline-era-title');
  const descEl = document.getElementById('timeline-era-desc');
  const highlightsEl = document.getElementById('timeline-era-highlights');
  const stepEl = document.getElementById('timeline-step');
  const prevBtn = document.getElementById('timeline-prev');
  const nextBtn = document.getElementById('timeline-next');

  let currentIndex = 0;

  function renderEra(index) {
    currentIndex = (index + eraKeys.length) % eraKeys.length;
    const key = eraKeys[currentIndex];
    const era = TIMELINE_DATA[key];

    nodes.forEach((node) => {
      const active = node.dataset.era === key;
      node.classList.toggle('is-active', active);
      node.setAttribute('aria-selected', String(active));
    });

    visualEl.innerHTML = era.svg;
    badgeEl.textContent = era.badge;
    dateEl.textContent = era.date;
    titleEl.textContent = era.title;
    descEl.textContent = era.description;
    stepEl.textContent = era.step;

    highlightsEl.innerHTML = '';
    era.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      highlightsEl.appendChild(li);
    });
  }

  nodes.forEach((node, idx) => {
    node.addEventListener('click', () => renderEra(idx));
  });

  if (prevBtn) prevBtn.addEventListener('click', () => renderEra(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderEra(currentIndex + 1));

  renderEra(0);
}

/* =========================================================
   3. GALERÍA FILTRABLE + LIGHTBOX CON IMÁGENES GENERADAS (galeria.html)
   ========================================================= */
const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    category: 'manual',
    categoryLabel: 'Manual / A Mano Alzada',
    title: 'Croquis Isométrico de Soporte Angular',
    scale: 'ESC 1:2',
    technique: 'Grafito 2H / HB sobre papel milimetrado',
    image: 'assets/img/gal-manual-croquis.jpg',
    alt: 'Croquis isométrico dibujado a lápiz a mano alzada sobre papel milimetrado con líneas de construcción y acotado',
    description:
      'Levantamiento técnico a mano alzada utilizado en etapas iniciales de inspección en taller, respetando proporciones ortogonales y anotación rápida de cotas funcionales.',
    specs: {
      'Código de Plano': 'CROQ-M-014',
      'Norma Aplicada': 'ISO 5456-3 (Axonometría)',
      'Escala': '1:2 (Aproximada)',
      'Técnica': 'Lápiz HB y 2H / Mano alzada',
      'Formato': 'A4 Vertical',
      'Verificación': 'Calibrador Vernier ±0.1 mm'
    }
  },
  {
    id: 'gal-2',
    category: 'mecanico',
    categoryLabel: 'Planos Mecánicos',
    title: 'Eje Escalonado y Chavetero con Corte Parcial',
    scale: 'ESC 1:1',
    technique: 'Proyección ISO-E / Tolerancias ISO 286',
    image: 'assets/img/gal-mecanico-eje.jpg',
    alt: 'Plano mecánico blueprint de eje cilíndrico escalonado con chavetero y sección transversal achurada a 45 grados',
    description:
      'Plano de fabricación mecánica con vistas diédricas en primer ángulo, corte parcial de chavetero, tolerancias de ajuste H7/g6 y simbología de rugosidad superficial.',
    specs: {
      'Código de Plano': 'MEC-204-R2',
      'Norma Aplicada': 'ISO 128 / ISO 286',
      'Escala': '1:1 (Natural)',
      'Técnica': 'CAD 2D Vectorial Normalizado',
      'Material': 'Acero Aleado 4140',
      'Tolerancia General': 'ISO 2768-mK'
    }
  },
  {
    id: 'gal-3',
    category: 'arquitectonico',
    categoryLabel: 'Planos Arquitectónicos',
    title: 'Planta Arquitectónica Pabellón Estudio',
    scale: 'ESC 1:50',
    technique: 'Valorización lineal y ejes estructurales',
    image: 'assets/img/gal-arquitectonico-planta.jpg',
    alt: 'Planta arquitectónica en formato blueprint con muros valorizados, ejes estructurales alfanuméricos y arcos de puerta',
    description:
      'Distribución espacial en planta con muros de carga valorizados, vanos de puertas con arcos de abatimiento, ejes estructurales alfanuméricos y cotas acumuladas.',
    specs: {
      'Código de Plano': 'ARQ-PL-01',
      'Norma Aplicada': 'ISO 7519 (Construcción)',
      'Escala': '1:50 (Reducción)',
      'Técnica': 'Estilógrafo / CAD BIM',
      'Formato': 'A2 Horizontal',
      'Niveles': 'N.P.T. +0.15 m'
    }
  },
  {
    id: 'gal-4',
    category: 'electrico',
    categoryLabel: 'Esquemas Eléctricos/Electrónicos',
    title: 'Esquema de Arranque Estrella-Triángulo',
    scale: 'S/E (Lógico)',
    technique: 'Simbología normalizada IEC 60617',
    image: 'assets/img/gal-electrico-esquema.svg',
    alt: 'Diagrama eléctrico trifásico con disyuntor Q1, contactor KM1, motor M3~ y circuito de mando bajo norma IEC 60617',
    description:
      'Diagrama eléctrico funcional con etapa de potencia trifásica y circuito de mando enclavado, identificación de contactores (KM1, KT1), disyuntor Q1 y protecciones.',
    specs: {
      'Código de Plano': 'ELC-MOT-09',
      'Norma Aplicada': 'IEC 60617 / IEC 61082',
      'Escala': 'Sin Escala (Esquemático)',
      'Tensión Nominal': '400 V AC / 50 Hz',
      'Mando': '24 V AC Protegido',
      'Software': 'EPLAN / KiCad'
    }
  },
  {
    id: 'gal-5',
    category: 'cad3d',
    categoryLabel: 'Modelado 3D/CAD',
    title: 'Carcasa Paramétrica de Reductor Planetario',
    scale: 'ESC 1:2',
    technique: 'Modelado sólido paramétrico 3D + Malla',
    image: 'assets/img/gal-cad-3d.jpg',
    alt: 'Render técnico CAD 3D con corte parcial de carcasa reductora planetaria mostrando engranajes internos y aristas wireframe',
    description:
      'Ensamble tridimensional con corte al cuarto para visualizar engranajes internos, nervaduras de rigidez y parámetros asociativos de diseño orientados a fundición y mecanizado CNC.',
    specs: {
      'Código de Plano': 'CAD-3D-118',
      'Norma Aplicada': 'ISO 16792 (Definición 3D)',
      'Escala': '1:2',
      'Técnica': 'CAD Paramétrico B-Rep',
      'Formato Export': 'STEP AP214 / IGES',
      'Masa Calculada': '4.82 kg'
    }
  },
  {
    id: 'gal-6',
    category: 'mecanico',
    categoryLabel: 'Planos Mecánicos',
    title: 'Detalle de Unión Soldada en Estructura Tubular',
    scale: 'ESC 1:5',
    technique: 'Simbología de soldadura ISO 2553',
    image: 'assets/img/gal-mecanico-soldadura.jpg',
    alt: 'Plano estructural blueprint de unión soldada en T con cordones de soldadura en ángulo y flechas de referencia ISO',
    description:
      'Plano de detalle estructural especificando chaflán, cordón de soldadura en ángulo de 6 mm, ensayo no destructivo y secuencia de armado en taller metálico.',
    specs: {
      'Código de Plano': 'EST-SOL-04',
      'Norma Aplicada': 'ISO 2553 / AWS A2.4',
      'Escala': '1:5',
      'Técnica': 'CAD 2D + Simbología',
      'Proceso': 'GMAW (MIG/MAG)',
      'Cordón': 'a = 6 mm continuo'
    }
  }
];

function initGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  const filterBtns = document.querySelectorAll('.filter-btn');
  const statusEl = document.getElementById('gallery-status');
  const lightbox = document.getElementById('lightbox');
  const lightboxMediaWrap = document.getElementById('lightbox-media-wrap');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxSpecList = document.getElementById('lightbox-spec-list');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get('categoria') || 'all';
  const validCategories = ['all', 'manual', 'mecanico', 'arquitectonico', 'electrico', 'cad3d'];

  let activeFilter = validCategories.includes(initialCategory) ? initialCategory : 'all';
  let visibleItems = [...GALLERY_ITEMS];
  let activeLightboxIndex = 0;
  let lastTriggerEl = null;

  function updateFilterButtons(filter) {
    filterBtns.forEach((btn) => {
      const isCurrent = btn.dataset.filter === filter;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
    });
  }

  function renderCards(filter) {
    activeFilter = filter;
    updateFilterButtons(filter);

    visibleItems =
      filter === 'all'
        ? [...GALLERY_ITEMS]
        : GALLERY_ITEMS.filter((item) => item.category === filter);

    grid.innerHTML = '';

    visibleItems.forEach((item, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'gallery-card';
      card.setAttribute('aria-label', `Ampliar plano: ${item.title}`);

      card.innerHTML = `
        <div class="gallery-card-visual">
          <img src="${item.image}" alt="${item.alt}" class="gallery-card-img" loading="lazy">
          <div class="gallery-card-hover">
            <span class="hover-badge font-mono">${item.categoryLabel}</span>
            <h3 class="hover-title">${item.title}</h3>
            <div class="hover-meta font-mono">
              <span>${item.scale}</span>
              <span>• ${item.technique}</span>
            </div>
          </div>
        </div>
        <div class="gallery-card-footer">
          <p class="card-footer-title">${item.title}</p>
          <span class="card-footer-scale font-mono">${item.scale}</span>
        </div>
      `;

      card.addEventListener('click', () => {
        lastTriggerEl = card;
        openLightbox(index);
      });

      grid.appendChild(card);
    });

    if (statusEl) {
      statusEl.textContent = `Mostrando ${visibleItems.length} de ${GALLERY_ITEMS.length} planos`;
    }
  }

  function renderLightboxItem(index) {
    activeLightboxIndex = (index + visibleItems.length) % visibleItems.length;
    const item = visibleItems[activeLightboxIndex];

    lightboxMediaWrap.innerHTML = `<img src="${item.image}" alt="${item.alt}" class="lightbox-media-img">`;
    lightboxCategory.textContent = item.categoryLabel.toUpperCase();
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.description;
    lightboxCounter.textContent = `${String(activeLightboxIndex + 1).padStart(2, '0')} / ${String(visibleItems.length).padStart(2, '0')}`;

    lightboxSpecList.innerHTML = '';
    Object.entries(item.specs).forEach(([label, value]) => {
      const row = document.createElement('div');
      row.className = 'spec-row';
      row.innerHTML = `<dt>${label}</dt><dd>${value}</dd>`;
      lightboxSpecList.appendChild(row);
    });
  }

  function openLightbox(index) {
    renderLightboxItem(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl) lastTriggerEl.focus();
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => renderCards(btn.dataset.filter));
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.querySelector('[data-close-lightbox]').addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => renderLightboxItem(activeLightboxIndex - 1));
  lightboxNext.addEventListener('click', () => renderLightboxItem(activeLightboxIndex + 1));

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') renderLightboxItem(activeLightboxIndex - 1);
    if (event.key === 'ArrowRight') renderLightboxItem(activeLightboxIndex + 1);
  });

  renderCards(activeFilter);
}

/* =========================================================
   4. GUÍAS PASO A PASO + PROGRESO INTERACTIVO (guias.html)
   ========================================================= */
const GUIDES_DATA = {
  mecanica: {
    tag: 'ESPECIALIDAD 01 // INGENIERÍA MECÁNICA',
    title: 'Elaboración de Plano Mecánico de Fabricación',
    pills: ['FORMATO A4/A3', 'ESCALAS 1:1 / 1:2', 'SISTEMA ISO-E / ISO-A'],
    steps: [
      {
        title: 'Preparación y selección de formato/escala',
        body: 'Elige un formato normalizado (ISO 5457: A4 o A3), traza los márgenes reglamentarios (20 mm izquierdo para archivado, 10 mm restantes) y diseña el cajetín o membrete inferior derecho indicando escala (ej. 1:1 o 1:2), material, proyección y tolerancia general.',
        tip: 'CONSEJO: Reserva espacio libre entre vistas para alojar líneas de cota y notas técnicas sin saturar el plano.'
      },
      {
        title: 'Trazado de líneas guía y ejes',
        body: 'Con mina dura (2H o 4H) o capa auxiliar en CAD, ubica los rectángulos envolventes de cada vista y traza ejes de simetría y líneas de centro mediante línea fina de trazo y punto.',
        tip: 'CONSEJO: Los ejes de simetría deben sobresalir entre 2 mm y 5 mm del contorno exterior de la pieza.'
      },
      {
        title: 'Proyección de vistas / Dibujo de esquemas',
        body: 'Aplica proyecciones ortogonales coherentes (primer ángulo ISO-E o tercer ángulo ISO-A) para representar alzado, planta y vista lateral. Incorpora líneas ocultas discontinuas únicamente cuando aporten claridad y define planos de corte si existen cavidades internas.',
        tip: 'CONSEJO: El alzado principal debe mostrar la posición de trabajo o la cara con mayor cantidad de detalles geométricos.'
      },
      {
        title: 'Acotado y rotulación',
        body: 'Coloca cotas funcionales según ISO 129: líneas auxiliares perpendiculares, líneas de cota con flechas normalizadas cerradas a 15° y cifras centradas. Añade tolerancias dimensionales, símbolos de acabado superficial y roscas normalizadas.',
        tip: 'CONSEJO: Nunca repitas una misma cota en dos vistas distintas ni acotes sobre aristas ocultas.'
      },
      {
        title: 'Revisión y acabado final',
        body: 'Remarca las aristas visibles con trazo grueso (HB o 0.5–0.7 mm), aplica el achurado o rayado de sección a 45° con separación uniforme en zonas cortadas y verifica que el cajetín, escalas y tolerancias coincidan con la lista de materiales.',
        tip: 'VERIFICACIÓN: Comprueba que un operario pueda fabricar la pieza sin tener que sumar o deducir medidas ambiguas.'
      }
    ]
  },
  arquitectura: {
    tag: 'ESPECIALIDAD 02 // ARQUITECTURA Y CONSTRUCCIÓN',
    title: 'Elaboración de Planta y Corte Arquitectónico',
    pills: ['FORMATO A2/A1', 'ESCALAS 1:50 / 1:100', 'EJES ESTRUCTURALES'],
    steps: [
      {
        title: 'Preparación y selección de formato/escala',
        body: 'Define el tamaño de lámina (A2 o A1 para anteproyecto y obra) y selecciona la escala adecuada: 1:100 para conjuntos, 1:50 para plantas detalladas y 1:20 o 1:10 para detalles constructivos. Prepara el membrete con clave de plano, norte magnético y nivel de referencia.',
        tip: 'CONSEJO: Asegúrate de que la escala gráfica acompañe al cajetín por si el plano se imprime reducido.'
      },
      {
        title: 'Trazado de líneas guía y ejes',
        body: 'Dibuja la retícula modular o ejes estructurales (letras en un sentido, números en el perpendicular) con línea fina de eje. Estos ejes gobiernan columnas, muros portantes y cimentaciones.',
        tip: 'CONSEJO: Coloca los círculos identificadores de ejes fuera de las cadenas de cotas exteriores para mantener orden visual.'
      },
      {
        title: 'Proyección de vistas / Dibujo de esquemas',
        body: 'Representa la planta arquitectónica mediante un corte horizontal imaginario a 1.20–1.50 m de altura. Dibuja muros, tabiques, aberturas de puertas con su radio de abatimiento, ventanas, escaleras con flecha de subida y proyección de volados.',
        tip: 'CONSEJO: En cortes y fachadas, proyecta directamente desde la planta para garantizar alineación exacta de vanos y losas.'
      },
      {
        title: 'Acotado y rotulación',
        body: 'Organiza tres cadenas de cotas exteriores: cotas parciales de vanos y muros, cotas a ejes estructurales y cota total de fachada. Rotula nombres de locales, superficies en m², niveles de piso terminado (N.P.T.) y referencias de corte (A-A\', B-B\').',
        tip: 'CONSEJO: Usa ticks arquitectónicos a 45° o puntos rellenos consistentes en todas las intersecciones de cota.'
      },
      {
        title: 'Revisión y acabado final',
        body: 'Aplica jerarquía de grosores (valorización): muros cortados muy gruesos (0.6–0.8 mm), mobiliario fijo medio (0.25 mm) y pisos o texturas muy finos (0.1 mm). Rellena o achura los elementos estructurales seccionados y verifica coherencia entre planta, corte y fachada.',
        tip: 'VERIFICACIÓN: Revisa alturas libres, sentidos de apertura de puertas y concordancia de niveles.'
      }
    ]
  },
  electrica: {
    tag: 'ESPECIALIDAD 03 // ELÉCTRICA Y ELECTRÓNICA',
    title: 'Elaboración de Esquema Eléctrico Normalizado',
    pills: ['ESCALA S/E (LÓGICO)', 'NORMA IEC 60617', 'IDENTIFICADORES K/Q/F'],
    steps: [
      {
        title: 'Preparación y selección de formato/escala',
        body: 'Los diagramas esquemáticos no utilizan escala dimensional (S/E), sino una cuadrícula de referencia por zonas (columnas numéricas y filas alfabéticas) en formato A4 o A3 para localizar contactos cruzados entre hojas.',
        tip: 'CONSEJO: Incluye en el cajetín la tensión nominal, frecuencia, potencia instalada y código de revisión del esquema.'
      },
      {
        title: 'Trazado de líneas guía y ejes',
        body: 'Dibuja las barras de alimentación principales (L1, L2, L3, N, PE en potencia; +24V y 0V en mando o PCB) de manera ortogonal y paralela. Mantén espacios uniformes entre columnas funcionales para cada arrancador o bloque lógico.',
        tip: 'CONSEJO: Evita cruces innecesarios de conductores; cuando dos cables se cruzan sin conexión, no coloques nodo.'
      },
      {
        title: 'Proyección de vistas / Dibujo de esquemas',
        body: 'Inserta simbología normalizada IEC 60617 o IEEE (disyuntores, contactores, relés, resistencias, amplificadores) siempre en estado de reposo (sin tensión). Separa claramente la etapa de potencia de la etapa de control o señal.',
        tip: 'CONSEJO: Usa puntos de conexión sólidos únicamente en empalmes en T para evitar ambigüedad con cruces.'
      },
      {
        title: 'Acotado y rotulación',
        body: 'Etiqueta cada componente con su designación alfanumérica (ej. Q1, KM1, F2, R12), numera bornes y cables, especifica calibres (mm² o AWG) y anota tablas de referencias cruzadas entre bobinas y contactos auxiliares.',
        tip: 'CONSEJO: La rotulación de cables debe mantenerse legible en orientación horizontal o vertical de abajo hacia arriba.'
      },
      {
        title: 'Revisión y acabado final',
        body: 'Verifica la continuidad lógica desde la acometida hasta la carga o masa, comprueba las protecciones contra sobrecarga y cortocircuito, y realiza la revisión de lista de materiales (BOM) y borneras de interconexión.',
        tip: 'VERIFICACIÓN: Simula mentalmente o en CAD eléctrico la secuencia de cierre de contactos para descartar cortocircuitos de fase.'
      }
    ]
  },
  industrial: {
    tag: 'ESPECIALIDAD 04 // DISEÑO INDUSTRIAL Y PROTOTIPADO',
    title: 'Elaboración de Documentación para Prototipado',
    pills: ['CAD 3D + ORTOGONAL', 'ESCALA 1:1 / 1:2', 'MOLDES & CNC'],
    steps: [
      {
        title: 'Preparación y selección de formato/escala',
        body: 'Selecciona el formato A3 o A2 para combinar vistas ortogonales del producto con una vista isométrica de referencia o explosión. Define la escala según el tamaño del objeto (1:1 para dispositivos portátiles, 1:5 para mobiliario).',
        tip: 'CONSEJO: Especifica en el cajetín el método de prototipado previsto (impresión SLA/FDM, mecanizado 5 ejes o inyección).'
      },
      {
        title: 'Trazado de líneas guía y ejes',
        body: 'Establece planos de simetría, líneas de partición de molde y ejes ergonómicos de agarre o ensamble. Si trabajas en papel o boceto base, construye cajas envolventes en perspectiva isométrica para controlar proporciones.',
        tip: 'CONSEJO: Define desde el inicio las caras A (estéticas visibles) y caras B (técnicas con nervios y fijaciones).'
      },
      {
        title: 'Proyección de vistas / Dibujo de esquemas',
        body: 'Genera las vistas ortogonales principales junto con secciones transversales que muestren espesores de pared uniformes, encajes a presión (snap-fits) y radios de empalme continuos (G2). Añade una vista axonométrica sombreada o render técnico.',
        tip: 'CONSEJO: Incluye detalles ampliados (Escala 2:1 o 5:1) para zonas críticas como bisagras, roscas o alojamientos de tornillería.'
      },
      {
        title: 'Acotado y rotulación',
        body: 'Acota dimensiones envolventes máximas, distancias entre centros de montaje, ángulos de desmoldeo (ej. 1.5°–3°) y radios críticos. Especifica polímero o aleación, código de color (Pantone/RAL) y textura superficial (VDI 3400).',
        tip: 'CONSEJO: Evita sobredimensionar curvas orgánicas complejas; referencia el archivo CAD 3D STEP maestro en las notas.'
      },
      {
        title: 'Revisión y acabado final',
        body: 'Verifica interferencias entre carcasas mediante análisis de holguras, repasa grosores de línea en vistas 2D, valida espesores mínimos de pared para manufactura y empaqueta el plano junto al modelo 3D nativo/STEP.',
        tip: 'VERIFICACIÓN: Comprueba que todas las piezas del prototipo compartan el mismo sistema de coordenadas de ensamble.'
      }
    ]
  }
};

function initGuides() {
  const accordionEl = document.getElementById('steps-accordion');
  if (!accordionEl) return;

  const tabs = document.querySelectorAll('.guide-tab');
  const specTagEl = document.getElementById('guide-spec-tag');
  const specTitleEl = document.getElementById('guide-spec-title');
  const quickSpecsEl = document.getElementById('guide-quick-specs');
  const progressLabelEl = document.getElementById('guide-progress-label');
  const progressFillEl = document.getElementById('guide-progress-fill');

  const params = new URLSearchParams(window.location.search);
  const initialGuide = params.get('especialidad');
  const activeStartKey = initialGuide && GUIDES_DATA[initialGuide] ? initialGuide : 'mecanica';

  const completedState = {
    mecanica: new Set(),
    arquitectura: new Set(),
    electrica: new Set(),
    industrial: new Set()
  };

  function updateProgress(guideKey, totalSteps) {
    const done = completedState[guideKey].size;
    const pct = Math.round((done / totalSteps) * 100);
    if (progressLabelEl) progressLabelEl.textContent = `${done} / ${totalSteps} FASES COMPLETADAS`;
    if (progressFillEl) progressFillEl.style.width = `${pct}%`;
  }

  function selectGuide(guideKey) {
    const guide = GUIDES_DATA[guideKey];
    if (!guide) return;

    tabs.forEach((tab) => {
      const active = tab.dataset.guide === guideKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    specTagEl.textContent = guide.tag;
    specTitleEl.textContent = guide.title;

    quickSpecsEl.innerHTML = '';
    guide.pills.forEach((pillText) => {
      const span = document.createElement('span');
      span.className = 'quick-spec-pill';
      span.textContent = pillText;
      quickSpecsEl.appendChild(span);
    });

    accordionEl.innerHTML = '';
    guide.steps.forEach((step, idx) => {
      const isOpen = idx === 0;
      const isChecked = completedState[guideKey].has(idx);
      const item = document.createElement('article');
      item.className = `step-item${isOpen ? ' is-open' : ''}`;

      const contentId = `guide-step-content-${guideKey}-${idx}`;
      item.innerHTML = `
        <div class="step-header-row">
          <button
            type="button"
            class="step-trigger"
            aria-expanded="${isOpen}"
            aria-controls="${contentId}"
          >
            <span class="step-trigger-left">
              <span class="step-number font-mono">0${idx + 1}</span>
              <span class="step-heading">${step.title}</span>
            </span>
            <span class="step-chevron" aria-hidden="true">▾</span>
          </button>
          <label class="step-check-label font-mono">
            <input type="checkbox" ${isChecked ? 'checked' : ''} aria-label="Marcar fase 0${idx + 1} como completada">
            <span>LISTO</span>
          </label>
        </div>
        <div class="step-content" id="${contentId}" ${isOpen ? '' : 'hidden'}>
          <p>${step.body}</p>
          <span class="step-tip font-mono">${step.tip}</span>
        </div>
      `;

      const trigger = item.querySelector('.step-trigger');
      const content = item.querySelector('.step-content');
      const checkbox = item.querySelector('input[type="checkbox"]');

      trigger.addEventListener('click', () => {
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', String(!expanded));
        item.classList.toggle('is-open', !expanded);
        content.hidden = expanded;
      });

      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
          completedState[guideKey].add(idx);
        } else {
          completedState[guideKey].delete(idx);
        }
        updateProgress(guideKey, guide.steps.length);
      });

      accordionEl.appendChild(item);
    });

    updateProgress(guideKey, guide.steps.length);
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => selectGuide(tab.dataset.guide));
  });

  selectGuide(activeStartKey);
}

/* =========================================================
   5. CALCULADORA DE ESCALAS (fundamentos.html)
   ========================================================= */
function initScaleCalculator() {
  const realInput = document.getElementById('calc-real-mm');
  const scaleSelect = document.getElementById('calc-scale');
  const outputEl = document.getElementById('calc-output');
  if (!realInput || !scaleSelect || !outputEl) return;

  function updateCalculation() {
    const realMm = Math.max(0, parseFloat(realInput.value) || 0);
    const factor = parseFloat(scaleSelect.value) || 1;
    const drawMm = realMm * factor;
    const drawCm = drawMm / 10;
    outputEl.textContent = `${drawMm.toFixed(2)} mm (${drawCm.toFixed(2)} cm)`;
  }

  realInput.addEventListener('input', updateCalculation);
  scaleSelect.addEventListener('change', updateCalculation);
  updateCalculation();
}
