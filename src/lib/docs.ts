import type { Locale } from "./i18n";
export type Block = { h?: string; p?: string; code?: string; list?: string[] };
export type Doc = { title: string; blocks: Block[] };
export const docSlugs = ["getting-started", "accessibility", "contributing", "changelog", "roadmap"] as const;
export type DocSlug = (typeof docSlugs)[number];

const cli = "node packages/cli/bin/openhumanity.mjs";
export const docs: Record<Locale, Record<DocSlug, Doc>> = {
  en: {
    "getting-started": { title: "Getting started", blocks: [
      { p: "OpenHumanity UI is source-first: you copy components into your project and own them. The CLI is not published to npm yet, so run it from a clone of the repository." },
      { h: "1. Run the project", code: "git clone <repository-url>\ncd openhumanity-ui\npnpm install\npnpm dev" },
      { h: "2. Prepare your app (React + TypeScript + Tailwind CSS 4)", code: `${cli} init --cwd ../my-app` },
      { p: "init validates the destination (package.json, React, Tailwind, the @/* path alias), then writes lib/cn.ts and styles/openhumanity-tokens.css without overwriting existing files." },
      { h: "3. Add components", code: `${cli} list\n${cli} add button --cwd ../my-app\n${cli} add data-table --cwd ../my-app` },
      { p: "Dependencies between components are resolved automatically. Existing files are skipped unless you pass --force." },
      { h: "4. Check your setup", code: `${cli} doctor --cwd ../my-app` },
      { h: "Requirements", list: ["Node.js 20 or newer", "React 19 and Tailwind CSS 4 in the destination project", "The @/* → src/* alias in tsconfig.json"] },
    ] },
    accessibility: { title: "Accessibility", blocks: [
      { p: "Target: WCAG 2.2 AA. This is a goal, not a certification: automated tests catch only part of the issues, so manual testing with assistive technology is encouraged." },
      { h: "What is tested automatically", list: ["axe-core on the home page, gallery, design system, templates and demo pages, in light and dark themes", "Keyboard navigation: skip link, menus, tabs, dialogs", "Reduced motion: durations collapse to 0 under prefers-reduced-motion"] },
      { h: "Design rules", list: ["Native elements first (button, dialog, details, select)", "Never colour alone: trends and statuses also use text or symbols", "Visible focus ring on every interactive element", "Targets of at least 44px for primary controls", "Error messages are linked to fields and announced"] },
      { h: "Known limitations", list: ["No manual screen-reader audit has been performed yet", "Chart component gives a text summary but no data table export", "Right-to-left languages are not tested"] },
    ] },
    contributing: { title: "Contributing", blocks: [
      { p: "Contributions of every size are welcome: code, translations, accessibility reviews and documentation. Be kind: this project follows the Contributor Covenant." },
      { h: "Set up", code: "pnpm install\npnpm dev\npnpm verify" },
      { h: "Good first contributions", list: ["Pick an issue labelled good first issue or help wanted", "Improve a translation in src/lib/i18n.ts", "Test a component with a screen reader and report what you find", "Add one of the planned templates"] },
      { h: "Pull request checklist", list: ["pnpm verify passes", "New components have an entry in scripts/build-registry.mjs, a preview and accessibility notes", "No real personal data, logos or secrets: demos use synthetic data only"] },
    ] },
    changelog: { title: "Changelog", blocks: [
      { h: "0.1.0 — first public release", list: ["51 documented components with live previews and source", "4 working templates: humanitarian website, administrative dashboard, inventory, volunteers", "Design tokens with light and dark themes and motion tokens", "English and Spanish website", "CLI with init, list, add and doctor", "Automated tests: unit, CLI and end-to-end (Chromium, Firefox, WebKit) with axe"] },
    ] },
    roadmap: { title: "Roadmap", blocks: [
      { h: "Next", list: ["4 more templates: educational institution, healthcare dashboard (synthetic data), portfolio, SaaS landing", "Storybook for isolated component development", "Publish the CLI to npm (pending maintainer decision)", "Manual screen-reader audit and fixes", "More chart types with data-table fallback", "Right-to-left support"] },
      { p: "Items become issues in the repository. Nothing here is promised for a date." },
    ] },
  },
  es: {
    "getting-started": { title: "Primeros pasos", blocks: [
      { p: "OpenHumanity UI es 'source-first': copias los componentes a tu proyecto y son tuyos. El CLI aún no está publicado en npm, así que se ejecuta desde un clon del repositorio." },
      { h: "1. Ejecuta el proyecto", code: "git clone <url-del-repositorio>\ncd openhumanity-ui\npnpm install\npnpm dev" },
      { h: "2. Prepara tu app (React + TypeScript + Tailwind CSS 4)", code: `${cli} init --cwd ../mi-app` },
      { p: "init valida el destino (package.json, React, Tailwind, el alias @/*) y luego escribe lib/cn.ts y styles/openhumanity-tokens.css sin sobrescribir archivos existentes." },
      { h: "3. Agrega componentes", code: `${cli} list\n${cli} add button --cwd ../mi-app\n${cli} add data-table --cwd ../mi-app` },
      { p: "Las dependencias entre componentes se resuelven solas. Los archivos existentes se omiten salvo que uses --force." },
      { h: "4. Revisa tu configuración", code: `${cli} doctor --cwd ../mi-app` },
      { h: "Requisitos", list: ["Node.js 20 o superior", "React 19 y Tailwind CSS 4 en el proyecto de destino", "El alias @/* → src/* en tsconfig.json"] },
    ] },
    accessibility: { title: "Accesibilidad", blocks: [
      { p: "Objetivo: WCAG 2.2 AA. Es una meta, no una certificación: las pruebas automáticas detectan solo parte de los problemas, por eso se recomienda probar con tecnologías de asistencia." },
      { h: "Qué se prueba automáticamente", list: ["axe-core en inicio, galería, sistema de diseño, plantillas y páginas de documentación, en tema claro y oscuro", "Navegación por teclado: enlace para saltar, menús, pestañas, diálogos", "Movimiento reducido: las duraciones pasan a 0 con prefers-reduced-motion"] },
      { h: "Reglas de diseño", list: ["Primero elementos nativos (button, dialog, details, select)", "Nunca solo color: tendencias y estados también usan texto o símbolos", "Anillo de foco visible en todo elemento interactivo", "Objetivos de al menos 44px en controles principales", "Los mensajes de error se enlazan a los campos y se anuncian"] },
      { h: "Limitaciones conocidas", list: ["Aún no se realizó una auditoría manual con lector de pantalla", "El gráfico ofrece un resumen en texto pero no exporta tabla de datos", "Idiomas de derecha a izquierda sin probar"] },
    ] },
    contributing: { title: "Contribuir", blocks: [
      { p: "Se agradecen contribuciones de todo tamaño: código, traducciones, revisiones de accesibilidad y documentación. Sé amable: el proyecto sigue el Contributor Covenant." },
      { h: "Preparación", code: "pnpm install\npnpm dev\npnpm verify" },
      { h: "Buenas primeras contribuciones", list: ["Toma un issue con la etiqueta good first issue o help wanted", "Mejora una traducción en src/lib/i18n.ts", "Prueba un componente con lector de pantalla y reporta lo que encuentres", "Agrega una de las plantillas planificadas"] },
      { h: "Lista para pull requests", list: ["pnpm verify pasa", "Los componentes nuevos tienen entrada en scripts/build-registry.mjs, vista previa y notas de accesibilidad", "Sin datos personales reales, logos ni secretos: las demos usan solo datos sintéticos"] },
    ] },
    changelog: { title: "Cambios", blocks: [
      { h: "0.1.0 — primera versión pública", list: ["51 componentes documentados con vista previa y código", "4 plantillas funcionales: sitio humanitario, panel administrativo, inventario, voluntariado", "Tokens de diseño con tema claro y oscuro y tokens de movimiento", "Sitio en inglés y español", "CLI con init, list, add y doctor", "Pruebas automáticas: unitarias, del CLI y de extremo a extremo (Chromium, Firefox, WebKit) con axe"] },
    ] },
    roadmap: { title: "Hoja de ruta", blocks: [
      { h: "Próximo", list: ["4 plantillas más: institución educativa, panel de salud (datos sintéticos), portafolio, landing SaaS", "Storybook para desarrollo aislado de componentes", "Publicar el CLI en npm (pendiente de decisión del mantenedor)", "Auditoría manual con lector de pantalla y correcciones", "Más tipos de gráfico con tabla de datos alterna", "Soporte de derecha a izquierda"] },
      { p: "Los elementos se convierten en issues del repositorio. Nada aquí está prometido para una fecha." },
    ] },
  },
};
