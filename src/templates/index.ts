import type { Locale } from "@/lib/i18n";
export type TemplateMeta = { slug: string; status: "ready" | "planned"; title: Record<Locale, string>; text: Record<Locale, string> };
export const templates: TemplateMeta[] = [
  { slug: "humanitarian-site", status: "ready", title: { en: "Humanitarian organization website", es: "Sitio de organización humanitaria" }, text: { en: "Mission, programs, impact counters, volunteer sign-up and a donation interface (demo).", es: "Misión, programas, contadores de impacto, voluntariado e interfaz de donación (demo)." } },
  { slug: "admin-dashboard", status: "ready", title: { en: "Administrative dashboard", es: "Panel administrativo" }, text: { en: "KPIs, chart, searchable and sortable table with filters, notifications.", es: "Indicadores, gráfico, tabla con búsqueda, orden y filtros, notificaciones." } },
  { slug: "inventory", status: "ready", title: { en: "Inventory management system", es: "Sistema de inventario" }, text: { en: "Add, search, filter, adjust stock and remove items with low-stock alerts.", es: "Agregar, buscar, filtrar, ajustar existencias y quitar artículos con alertas de stock bajo." } },
  { slug: "volunteers", status: "ready", title: { en: "Volunteer management system", es: "Sistema de voluntariado" }, text: { en: "Directory, shift scheduling, hours log and availability filters.", es: "Directorio, turnos, registro de horas y filtros de disponibilidad." } },
  { slug: "education-site", status: "planned", title: { en: "Educational institution website", es: "Sitio de institución educativa" }, text: { en: "Programs, admissions calendar, news and contact.", es: "Programas, calendario de admisiones, noticias y contacto." } },
  { slug: "health-dashboard", status: "planned", title: { en: "Healthcare management dashboard (synthetic data)", es: "Panel de gestión de salud (datos sintéticos)" }, text: { en: "Appointments, occupancy and supply indicators with synthetic data only.", es: "Citas, ocupación e insumos solo con datos sintéticos." } },
  { slug: "portfolio", status: "planned", title: { en: "Professional portfolio website", es: "Portafolio profesional" }, text: { en: "Editorial portfolio with project case studies.", es: "Portafolio editorial con casos de estudio." } },
  { slug: "saas-landing", status: "planned", title: { en: "Modern SaaS landing page", es: "Landing page SaaS moderna" }, text: { en: "Product landing with pricing and FAQ.", es: "Landing de producto con precios y preguntas frecuentes." } },
];
export const readyTemplates = templates.filter((t) => t.status === "ready");
