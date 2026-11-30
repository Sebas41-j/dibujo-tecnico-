# TRAZO.ISO — Portal Educativo de Dibujo Técnico

Sitio web educativo e informativo dedicado al **Dibujo Técnico**, su evolución histórica, normalización internacional (ISO / DIN / IEC), áreas de aplicación profesional y guías prácticas paso a paso. Diseñado con estética técnica (*blueprint* / plano de ingeniería), retícula arquitectónica y soporte completamente *responsive*.

---

## Arquitectura Multipágina del Proyecto

El sitio está estructurado de forma modular con **una página independiente por cada opción del menú y segmento principal**:

| Archivo | Sección | Descripción |
| :--- | :--- | :--- |
| `index.html` | **Inicio** | Hero principal con lámina técnica normalizada, resumen de herramientas, pilares fundamentales y tarjetas de acceso rápido a todos los módulos. |
| `herramientas.html` | **Herramientas Principales** | Detalle de instrumentos manuales (Regla T, escuadra y cartabón, compás de precisión, curvígrafos), software CAD/BIM y tabla de grosores/minas según **ISO 128**. |
| `fundamentos.html` | **Fundamentos y Normas** | Desarrollo de los 3 pilares (Normalización, Precisión geométrica, Comunicación universal), diagrama de formatos **Serie A (ISO 216)** y **Calculadora interactiva de escalas**. |
| `historia.html` | **Historia** | Evolución del dibujo técnico desde Mesopotamia y Egipto, el Renacimiento (Da Vinci / Brunelleschi), la Revolución Industrial (Gaspard Monge) hasta el CAD 3D y BIM, con línea de tiempo interactiva y tabla comparativa. |
| `galeria.html` | **Galería de Planos** | Galería filtrable por 5 categorías (*Manual / A Mano Alzada*, *Planos Mecánicos*, *Planos Arquitectónicos*, *Esquemas Eléctricos/Electrónicos*, *Modelado 3D/CAD*), efecto *hover* y **Lightbox** con ficha técnica normalizada. |
| `aplicaciones.html` | **Aplicaciones** | Campos profesionales detallados (Ingeniería Mecánica e Industrial, Arquitectura y Construcción, Ingeniería Eléctrica y Electrónica, Diseño Industrial y Prototipado) con enlaces directos a sus planos y guías. |
| `guias.html` | **Guías Paso a Paso** | Tutoriales interactivos con pestañas por especialidad, acordeón de 5 fases metodológicas y barra de progreso interactiva (*checklist* por fase). |

---

## Estructura de Directorios y Multimedia

```text
Proyecto dibujo tecnico/
├── index.html
├── herramientas.html
├── fundamentos.html
├── historia.html
├── galeria.html
├── aplicaciones.html
├── guias.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── assets/
    └── img/
        ├── hero-blueprint.svg
        ├── fundamentos-normalizacion.svg
        ├── herramientas-mesa.jpg
        ├── historia-evolucion.jpg
        ├── gal-manual-croquis.jpg
        ├── gal-mecanico-eje.jpg
        ├── gal-mecanico-soldadura.jpg
        ├── gal-arquitectonico-planta.jpg
        ├── gal-electrico-esquema.svg
        └── gal-cad-3d.jpg
```

---

## Funcionalidades Interactivas (`js/app.js`)

1. **Navegación Responsive (`initNavigation`)**:
   - Barra fija superior con indicador de página activa y menú desplegable móvil accesible (`aria-expanded`, cierre con `Escape`).
2. **Línea de Tiempo Histórica (`initTimeline`)**:
   - Navegación por pestañas de etapa (`Orígenes y Antigüedad`, `Renacimiento`, `Revolución Industrial`, `Era Moderna y Digital`) y botones anterior/siguiente con diagramas vectoriales dinámicos.
3. **Galería Filtrable + Lightbox (`initGallery`)**:
   - Filtrado instantáneo por categoría (compatible también con parámetro URL `?categoria=...`).
   - Modal Lightbox accesible con navegación por teclado (`ArrowLeft`, `ArrowRight`, `Escape`), imagen ampliada y ficha técnica ISO/IEC.
4. **Guías Metodológicas y Progreso (`initGuides`)**:
   - Pestañas por especialidad (compatible con `?especialidad=...`), acordeón interactivo de 5 pasos y seguimiento de progreso por fase completada.
5. **Calculadora de Escalas (`initScaleCalculator`)**:
   - Conversión inmediata de medidas reales en milímetros a dimensiones en plano para escalas de ampliación (`5:1`, `2:1`), natural (`1:1`) y reducción (`1:2` hasta `1:100`).

---

## Sistema Visual y Tecnologías

- **Tecnologías**: HTML5 semántico, CSS3 moderno (CSS Grid, Flexbox, Custom Properties) y JavaScript Vanilla (`ES6+`), sin dependencias ni pasos de compilación.
- **Paleta de Colores**:
  - Azul técnico / Blueprint: `#0B2545`
  - Gris acero oscuro: `#134074`
  - Gris acero claro: `#8DA9C4`
  - Blanco técnico puro: `#EEF4F8`
  - Naranja / Amarillo de precisión: `#EE6C4D` / `#FFB703`
- **Tipografía**: `Inter` para lectura general y `Roboto Mono` para cotas, códigos de plano, escalas y referencias normativas.

---

## Uso Local

Al tratarse de un proyecto estático sin dependencias externas, puedes:

1. Abrir directamente `index.html` en cualquier navegador moderno, o
2. Servir la carpeta con un servidor HTTP local (por ejemplo, `python -m http.server 8080` o la extensión *Live Server*) para habilitar navegación con parámetros URL y carga óptima de recursos.
