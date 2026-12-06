"use client";
import { useMemo, useState } from "react";
import { Sidebar } from "@/components/ui/sidebar";
import { StatCard } from "@/components/ui/stat-card";
import { BarChart } from "@/components/ui/bar-chart";
import { DashboardWidget } from "@/components/ui/dashboard-widget";
import { DataTable } from "@/components/ui/data-table";
import { FilterBar } from "@/components/ui/filter-bar";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { SearchField } from "@/components/ui/search-field";
import { NotificationList } from "@/components/ui/notification-list";
import { Timeline } from "@/components/ui/timeline";
import { Progress } from "@/components/ui/progress";
import { ToastProvider, useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n";

const T = {
  en: { side: "Dashboard", nav: ["Overview", "Requests", "Reports"], h1: "Operations overview", kpi: ["Families served", "Open requests", "On-time delivery", "Volunteers active"], chart: "Deliveries per day", days: ["Mon", "Tue", "Wed", "Thu", "Fri"], table: "Requests", cols: ["Request", "Region", "Items", "Status"], search: "Search requests", region: "Region", all: "All regions", status: "Status", allS: "All statuses", reset: "Reset filters", results: (n: number) => `${n} results`, empty: "No requests match.", notif: "Notifications", notifs: ["Route 4 delayed by weather", "Monthly report ready"], read: "Mark as read", ago: ["10 min ago", "Yesterday"], activity: "Recent activity", act: [{ date: "Today", title: "Kits packed", detail: "120 units" }, { date: "Yesterday", title: "Route 2 completed" }], goal: "Quarterly goal", export: "Export (demo)", exported: "Export simulated (demo)", st: ["Open", "In transit", "Delivered"], dismiss: "Dismiss" },
  es: { side: "Panel", nav: ["Resumen", "Solicitudes", "Informes"], h1: "Resumen de operaciones", kpi: ["Familias atendidas", "Solicitudes abiertas", "Entregas a tiempo", "Voluntarios activos"], chart: "Entregas por día", days: ["Lun", "Mar", "Mié", "Jue", "Vie"], table: "Solicitudes", cols: ["Solicitud", "Región", "Artículos", "Estado"], search: "Buscar solicitudes", region: "Región", all: "Todas las regiones", status: "Estado", allS: "Todos los estados", reset: "Restablecer filtros", results: (n: number) => `${n} resultados`, empty: "Ninguna solicitud coincide.", notif: "Notificaciones", notifs: ["Ruta 4 demorada por clima", "Informe mensual listo"], read: "Marcar como leída", ago: ["Hace 10 min", "Ayer"], activity: "Actividad reciente", act: [{ date: "Hoy", title: "Kits empacados", detail: "120 unidades" }, { date: "Ayer", title: "Ruta 2 completada" }], goal: "Meta trimestral", export: "Exportar (demo)", exported: "Exportación simulada (demo)", st: ["Abierta", "En tránsito", "Entregada"], dismiss: "Cerrar" },
};
const regions = ["Quito", "Cuenca", "Loja", "Guayaquil"];
const rows = Array.from({ length: 14 }, (_, i) => ({ id: `R-${1001 + i}`, region: regions[i % 4], items: 10 + ((i * 7) % 40), s: i % 3 }));

function Inner({ lang }: { lang: Locale }) {
  const t = T[lang];
  const toast = useToast();
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("");
  const [st, setSt] = useState("");
  const [n, setN] = useState([
    { id: "1", title: t.notifs[0], time: t.ago[0], unread: true },
    { id: "2", title: t.notifs[1], time: t.ago[1], unread: true },
  ]);
  const data = useMemo(
    () => rows.filter((r) => (!region || r.region === region) && (!st || String(r.s) === st)).map((r) => ({ request: r.id, region: r.region, items: r.items, status: t.st[r.s] })),
    [region, st, t],
  );
  const visible = data.filter((r) => `${r.request} ${r.region} ${r.status}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-6 px-4 py-8 md:grid-cols-[15rem_minmax(0,1fr)]">
      <Sidebar title={t.side} items={t.nav.map((x, i) => ({ label: x, href: `#s${i}`, current: i === 0 }))} />
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl font-bold">{t.h1}</h2>
          <Button variant="secondary" onClick={() => toast(t.exported)}>{t.export}</Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label={t.kpi[0]} value="1,284" delta="6.2%" trend="up" />
          <StatCard label={t.kpi[1]} value={String(data.length)} delta="4" trend="down" />
          <StatCard label={t.kpi[2]} value="93.4%" delta="1.1 pt" trend="up" />
          <StatCard label={t.kpi[3]} value="96" trend="flat" />
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <BarChart title={t.chart} data={t.days.map((d, i) => ({ label: d, value: [18, 24, 15, 29, 22][i] }))} />
          <DashboardWidget title={t.goal}>
            <Progress label={t.goal} value={68} />
            <div className="mt-5"><Timeline label={t.activity} items={t.act} /></div>
          </DashboardWidget>
        </div>
        <section aria-label={t.table} className="grid grid-cols-[minmax(0,1fr)] gap-3">
          <FilterBar label={t.table} onReset={() => { setQ(""); setRegion(""); setSt(""); }} resultLabel={t.results(visible.length)} resetLabel={t.reset}>
            <div className="min-w-48 flex-1"><SearchField label={t.search} placeholder={t.search} value={q} onValueChange={setQ} /></div>
            <FormField label={t.region}>{(p) => <Select id={p.id} value={region} onChange={(e) => setRegion(e.target.value)} placeholder={t.all} options={regions.map((r) => ({ value: r, label: r }))} />}</FormField>
            <FormField label={t.status}>{(p) => <Select id={p.id} value={st} onChange={(e) => setSt(e.target.value)} placeholder={t.allS} options={t.st.map((s, i) => ({ value: String(i), label: s }))} />}</FormField>
          </FilterBar>
          <DataTable caption={t.table} pageSize={6} empty={t.empty} columns={[{ key: "request", header: t.cols[0] }, { key: "region", header: t.cols[1] }, { key: "items", header: t.cols[2], numeric: true }, { key: "status", header: t.cols[3] }]} rows={visible} />
        </section>
        <section>
          <h2 className="mb-2 font-display text-2xl font-bold">{t.notif}</h2>
          <NotificationList label={t.notif} readLabel={t.read} items={n} onRead={(id) => setN((l) => l.map((x) => (x.id === id ? { ...x, unread: false } : x)))} />
        </section>
      </div>
    </div>
  );
}

export default function AdminDashboard({ lang }: { lang: Locale }) {
  return (
    <ToastProvider dismissLabel={T[lang].dismiss}>
      <Inner lang={lang} />
    </ToastProvider>
  );
}
