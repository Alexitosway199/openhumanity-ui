export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

const en = {
  skip: "Skip to content",
  nav: { components: "Components", design: "Design system", templates: "Templates", docs: "Docs", main: "Main", menu: "Menu" },
  theme: { toDark: "Switch to dark theme", toLight: "Switch to light theme" },
  lang: { switch: "Español", label: "Cambiar a español" },
  brandTag: "Open-source UI for people who serve people.",
  home: {
    eyebrow: "Open source · MIT · Accessible by default",
    title: "Interfaces that open doors.",
    lead: "Components, a design system and working templates for schools, nonprofits and humanitarian teams that need professional software without a professional budget.",
    cta1: "Browse components",
    cta2: "See templates",
    stats: { components: "components", templates: "templates", languages: "languages", deps: "runtime dependencies in the CLI" },
    principlesTitle: "Three principles",
    principles: [
      { t: "Accessible first", d: "Keyboard, screen reader and contrast are designed in, then tested with axe in three browsers." },
      { t: "Yours to own", d: "Components are copied into your project, not locked in a package. Read them, change them, ship them." },
      { t: "Honest by design", d: "Demos are labelled, data is synthetic, and every claim here is backed by a test you can run." },
    ],
    liveTitle: "A few components, live",
    teaserTitle: "Templates you can start from",
    teaserLead: "Each template is a working demo with synthetic data. Nothing is sent to a server.",
    ctaTitle: "Help it grow",
    ctaLead: "Pick a labelled issue, improve a translation, or review accessibility. Every contribution counts.",
    ctaBtn: "Contribution guide",
  },
  gallery: { title: "Component gallery", lead: "Every component has a working preview, source, usage and accessibility notes.", categories: { forms: "Forms", navigation: "Navigation", data: "Data", feedback: "Feedback", sections: "Website sections", interactive: "Interactive" }, preview: "Preview", source: "Source", install: "Install with the CLI", a11y: "Accessibility", count: (n: number) => `${n} components` },
  design: { title: "OpenHumanity design system", lead: "Tokens first. Every colour pair below meets WCAG AA for body text in its theme.", colors: "Colour tokens", type: "Typography", spacing: "Spacing & radius", motion: "Motion", motionLead: "Short, purposeful, interruptible. Entering elements decelerate (ease-out); nothing animates on keyboard-heavy actions. Under prefers-reduced-motion every duration becomes 0.", play: "Play", reduced: "Reduced motion is respected automatically.", typeLead: "Editorial serif for headlines, system sans for interface text: no web-font downloads.", sampleH: "Dignity in every pixel", sampleP: "Body text is set at 17–18px with generous line height for long reading." },
  templates: { title: "Templates", lead: "Working demos with synthetic data. Copy the ideas, replace the data.", open: "Open demo", demoBanner: "Demonstration: simulated data, no real operations.", back: "All templates", soon: "Planned templates", status: { ready: "Ready", planned: "Planned" } },
  docs: { title: "Documentation", getting: "Getting started", a11y: "Accessibility", contributing: "Contributing", changelog: "Changelog", roadmap: "Roadmap" },
  footer: { legal: "OpenHumanity UI is independent and not affiliated with any organization. MIT License. All demo data is synthetic.", project: "Project", github: "GitHub repository", resources: "Resources", community: "Community", license: "License" },
  notFound: "Page not found",
};
type Dict = typeof en;
const es: Dict = {
  skip: "Saltar al contenido",
  nav: { components: "Componentes", design: "Sistema de diseño", templates: "Plantillas", docs: "Documentación", main: "Principal", menu: "Menú" },
  theme: { toDark: "Cambiar a tema oscuro", toLight: "Cambiar a tema claro" },
  lang: { switch: "English", label: "Switch to English" },
  brandTag: "Interfaces abiertas para quienes sirven a las personas.",
  home: {
    eyebrow: "Código abierto · MIT · Accesible por defecto",
    title: "Interfaces que abren puertas.",
    lead: "Componentes, un sistema de diseño y plantillas funcionales para escuelas, organizaciones sin fines de lucro y equipos humanitarios que necesitan software profesional sin presupuesto profesional.",
    cta1: "Ver componentes",
    cta2: "Ver plantillas",
    stats: { components: "componentes", templates: "plantillas", languages: "idiomas", deps: "dependencias de ejecución en el CLI" },
    principlesTitle: "Tres principios",
    principles: [
      { t: "Accesible primero", d: "Teclado, lector de pantalla y contraste se diseñan desde el inicio y se prueban con axe en tres navegadores." },
      { t: "Tuyo desde el día uno", d: "Los componentes se copian a tu proyecto, no quedan atados a un paquete. Léelos, cámbialos, publícalos." },
      { t: "Honesto por diseño", d: "Las demos están identificadas, los datos son sintéticos y cada afirmación tiene una prueba que puedes ejecutar." },
    ],
    liveTitle: "Algunos componentes, en vivo",
    teaserTitle: "Plantillas para empezar",
    teaserLead: "Cada plantilla es una demo funcional con datos sintéticos. Nada se envía a un servidor.",
    ctaTitle: "Ayuda a que crezca",
    ctaLead: "Toma un issue etiquetado, mejora una traducción o revisa accesibilidad. Toda contribución cuenta.",
    ctaBtn: "Guía de contribución",
  },
  gallery: { title: "Galería de componentes", lead: "Cada componente tiene vista previa funcional, código fuente, uso y notas de accesibilidad.", categories: { forms: "Formularios", navigation: "Navegación", data: "Datos", feedback: "Retroalimentación", sections: "Secciones web", interactive: "Interactivos" }, preview: "Vista previa", source: "Código", install: "Instalar con el CLI", a11y: "Accesibilidad", count: (n: number) => `${n} componentes` },
  design: { title: "Sistema de diseño OpenHumanity", lead: "Primero los tokens. Cada par de color cumple WCAG AA para texto en su tema.", colors: "Tokens de color", type: "Tipografía", spacing: "Espaciado y radios", motion: "Movimiento", motionLead: "Corto, con propósito, interrumpible. Los elementos que entran desaceleran (ease-out); no se anima lo que se usa con mucha frecuencia por teclado. Con prefers-reduced-motion toda duración pasa a 0.", play: "Reproducir", reduced: "El movimiento reducido se respeta automáticamente.", typeLead: "Serif editorial para títulos y sans del sistema para la interfaz: sin descargar fuentes web.", sampleH: "Dignidad en cada píxel", sampleP: "El texto base usa 17–18px con interlineado amplio para lectura prolongada." },
  templates: { title: "Plantillas", lead: "Demos funcionales con datos sintéticos. Copia las ideas, reemplaza los datos.", open: "Abrir demo", demoBanner: "Demostración: datos simulados, sin operaciones reales.", back: "Todas las plantillas", soon: "Plantillas planificadas", status: { ready: "Lista", planned: "Planificada" } },
  docs: { title: "Documentación", getting: "Primeros pasos", a11y: "Accesibilidad", contributing: "Contribuir", changelog: "Cambios", roadmap: "Hoja de ruta" },
  footer: { legal: "OpenHumanity UI es independiente y no está afiliado a ninguna organización. Licencia MIT. Todos los datos de demostración son sintéticos.", project: "Proyecto", github: "Repositorio en GitHub", resources: "Recursos", community: "Comunidad", license: "Licencia" },
  notFound: "Página no encontrada",
};
export const dictionaries: Record<Locale, Dict> = { en, es };
export const t = (l: Locale) => dictionaries[l];
export const REPO_URL = process.env.NEXT_PUBLIC_REPO_URL || "https://github.com/Alexitosway199/openhumanity-ui";
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
/** Prefix plain <a href> links with the deploy sub-path (next/link does this automatically). */
export const withBase = (p: string) => (p.startsWith("/") ? BASE + p : p);
