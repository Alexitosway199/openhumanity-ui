"use client";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { SearchField } from "@/components/ui/search-field";
import { Select } from "@/components/ui/select";
import { StatCard } from "@/components/ui/stat-card";
import { Switch } from "@/components/ui/switch";
import { Tabs } from "@/components/ui/tabs";
import { Timeline } from "@/components/ui/timeline";
import type { Locale } from "@/lib/i18n";

const T = {
  en: { h1: "Volunteers", sub: "Demonstration with fictional people and synthetic data.", kpi: ["Volunteers", "Available now", "Hours logged"], tabs: ["Directory", "Shifts", "Log hours"], search: "Search volunteers", area: "Area", all: "All areas", avail: "Available only", cols: ["Name", "Area", "Hours", "Available"], yes: "Yes", no: "No", shifts: "Upcoming shifts", join: "Sign up", leave: "Cancel", joined: "Signed up", volunteer: "Volunteer", hours: "Hours", log: "Log hours", errV: "Choose a volunteer.", errH: "Enter hours between 0.5 and 12.", ok: (n: string, h: string) => `${h} h logged for ${n} (demo).`, activity: "Recent hours" },
  es: { h1: "Voluntariado", sub: "Demostración con personas ficticias y datos sintéticos.", kpi: ["Voluntarios", "Disponibles ahora", "Horas registradas"], tabs: ["Directorio", "Turnos", "Registrar horas"], search: "Buscar voluntarios", area: "Área", all: "Todas las áreas", avail: "Solo disponibles", cols: ["Nombre", "Área", "Horas", "Disponible"], yes: "Sí", no: "No", shifts: "Próximos turnos", join: "Inscribirme", leave: "Cancelar", joined: "Inscrito", volunteer: "Voluntario", hours: "Horas", log: "Registrar horas", errV: "Elige un voluntario.", errH: "Ingresa horas entre 0,5 y 12.", ok: (n: string, h: string) => `${h} h registradas para ${n} (demo).`, activity: "Horas recientes" },
};
const people = [
  ["Amara Okafor", "Logistics", 42, true],
  ["Lucas Vera", "Teaching", 18, true],
  ["Inés Salazar", "Health", 64, false],
  ["Tomás Rivera", "Logistics", 7, true],
  ["Noor Haddad", "Health", 31, false],
  ["Sofía Paredes", "Teaching", 25, true],
] as const;
const shifts = [
  { id: "a", title: "Food kit packing", when: "Sat 09:00–12:00" },
  { id: "b", title: "Reading club", when: "Sat 14:00–16:00" },
  { id: "c", title: "Health day set-up", when: "Sun 08:00–11:00" },
];

export default function Volunteers({ lang }: { lang: Locale }) {
  const t = T[lang];
  const [q, setQ] = useState("");
  const [area, setArea] = useState("");
  const [only, setOnly] = useState(false);
  const [signed, setSigned] = useState<string[]>([]);
  const [log, setLog] = useState<{ date: string; title: string }[]>([]);
  const [err, setErr] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const rows = useMemo(() => people.filter((p) => (!area || p[1] === area) && (!only || p[3])).map((p) => ({ name: p[0], area: p[1], hours: p[2], avail: p[3] ? t.yes : t.no })), [area, only, t]);
  const areas = [...new Set(people.map((p) => p[1]))];

  const directory = (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
      <div className="flex flex-wrap items-end gap-3 rounded-lg border border-line bg-surface p-4">
        <div className="min-w-48 flex-1"><SearchField label={t.search} placeholder={t.search} value={q} onValueChange={setQ} /></div>
        <FormField label={t.area}>{(p) => <Select id={p.id} value={area} onChange={(e) => setArea(e.target.value)} placeholder={t.all} options={areas.map((a) => ({ value: a, label: a }))} />}</FormField>
        <Switch label={t.avail} checked={only} onChange={setOnly} />
      </div>
      <DataTable caption={t.h1} query={q} columns={[{ key: "name", header: t.cols[0] }, { key: "area", header: t.cols[1] }, { key: "hours", header: t.cols[2], numeric: true }, { key: "avail", header: t.cols[3] }]} rows={rows} />
    </div>
  );
  const shiftList = (
    <section aria-label={t.shifts}>
      <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
        {shifts.map((s) => {
          const on = signed.includes(s.id);
          return (
            <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div><p className="font-semibold">{s.title}</p><p className="text-sm text-muted">{s.when}</p></div>
              <div className="flex items-center gap-3">
                {on && <span className="font-semibold text-success" role="status">✓ {t.joined}</span>}
                <Button variant={on ? "secondary" : "primary"} aria-pressed={on} onClick={() => setSigned((l) => (on ? l.filter((x) => x !== s.id) : [...l, s.id]))}>{on ? t.leave : t.join}</Button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
  const form = (
    <form
      noValidate
      className="grid max-w-md gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const v = String(f.get("v") ?? "");
        const h = Number(String(f.get("h") ?? "").replace(",", "."));
        const n: Record<string, string> = {};
        if (!v) n.v = t.errV;
        if (!(h >= 0.5 && h <= 12)) n.h = t.errH;
        setErr(n);
        setMsg("");
        const first = Object.keys(n)[0];
        if (first) { (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus(); return; }
        setLog((l) => [{ date: new Date().toISOString().slice(0, 10), title: `${v} · ${h} h` }, ...l]);
        setMsg(t.ok(v, String(h)));
        e.currentTarget.reset();
      }}
    >
      <FormField label={t.volunteer} required error={err.v}>{(p) => <Select name="v" id={p.id} aria-describedby={p.describedBy} aria-invalid={p.invalid} placeholder="—" options={people.map((p2) => ({ value: p2[0], label: p2[0] }))} />}</FormField>
      <FormField label={t.hours} required error={err.h}>{(p) => <Input name="h" id={p.id} inputMode="decimal" aria-describedby={p.describedBy} aria-invalid={p.invalid} />}</FormField>
      <Button type="submit">{t.log}</Button>
      <p role="status" aria-live="polite" className="font-semibold text-success">{msg}</p>
      {log.length > 0 && <Timeline label={t.activity} items={log} />}
    </form>
  );
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-6 px-4 py-8">
      <div>
        <h2 className="font-display text-3xl font-bold">{t.h1}</h2>
        <p className="text-muted">{t.sub}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label={t.kpi[0]} value={String(people.length)} />
        <StatCard label={t.kpi[1]} value={String(people.filter((p) => p[3]).length)} trend="up" />
        <StatCard label={t.kpi[2]} value={String(people.reduce((s, p) => s + p[2], 0))} />
      </div>
      <Tabs label={t.h1} tabs={[{ id: "d", label: t.tabs[0], content: directory }, { id: "s", label: t.tabs[1], content: shiftList }, { id: "l", label: t.tabs[2], content: form }]} />
    </div>
  );
}
