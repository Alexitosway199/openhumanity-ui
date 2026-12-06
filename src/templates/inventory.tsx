"use client";
import { useMemo, useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { DataTable } from "@/components/ui/data-table";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { SearchField } from "@/components/ui/search-field";
import { Select } from "@/components/ui/select";
import { StatCard } from "@/components/ui/stat-card";
import { EmptyState } from "@/components/ui/state-panel";
import type { Locale } from "@/lib/i18n";

const T = {
  en: { h1: "Inventory", sub: "Demonstration with synthetic data. Changes live only in this page.", kpi: ["Items", "Units in stock", "Low stock"], search: "Search items", cat: "Category", allCat: "All categories", low: "Low stock only", cols: ["Item", "Category", "Stock", "Actions"], add: "Add item", name: "Name", stock: "Stock", errs: { name: "Name is required.", category: "Category is required.", stock: "Stock must be a whole number ≥ 0." }, plus: "Add one", minus: "Remove one", del: "Remove", delQ: (n: string) => `Remove “${n}”?`, delM: "This only affects the demo data.", confirm: "Remove", cancel: "Cancel", lowAlert: (n: number) => `${n} item(s) are below the minimum of 10 units.`, empty: "No items match your filters.", added: "Item added.", threshold: "low" },
  es: { h1: "Inventario", sub: "Demostración con datos sintéticos. Los cambios solo viven en esta página.", kpi: ["Artículos", "Unidades en existencia", "Stock bajo"], search: "Buscar artículos", cat: "Categoría", allCat: "Todas las categorías", low: "Solo stock bajo", cols: ["Artículo", "Categoría", "Existencia", "Acciones"], add: "Agregar artículo", name: "Nombre", stock: "Existencia", errs: { name: "El nombre es obligatorio.", category: "La categoría es obligatoria.", stock: "La existencia debe ser un entero ≥ 0." }, plus: "Sumar uno", minus: "Restar uno", del: "Quitar", delQ: (n: string) => `¿Quitar “${n}”?`, delM: "Esto solo afecta los datos de la demo.", confirm: "Quitar", cancel: "Cancelar", lowAlert: (n: number) => `${n} artículo(s) están por debajo del mínimo de 10 unidades.`, empty: "Ningún artículo coincide con los filtros.", added: "Artículo agregado.", threshold: "bajo" },
};
type Item = { id: number; name: string; category: string; stock: number };
const seed: Item[] = [
  { id: 1, name: "Water filter", category: "Water", stock: 24 },
  { id: 2, name: "Blanket", category: "Shelter", stock: 8 },
  { id: 3, name: "First-aid kit", category: "Health", stock: 15 },
  { id: 4, name: "Rice 5 kg", category: "Food", stock: 120 },
  { id: 5, name: "Tent", category: "Shelter", stock: 4 },
  { id: 6, name: "Soap pack", category: "Health", stock: 60 },
];

export default function Inventory({ lang }: { lang: Locale }) {
  const t = T[lang];
  const [items, setItems] = useState(seed);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [low, setLow] = useState(false);
  const [err, setErr] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [del, setDel] = useState<Item | null>(null);
  const cats = [...new Set(items.map((i) => i.category))].sort();
  const lowCount = items.filter((i) => i.stock < 10).length;
  const rows = useMemo(() => items.filter((i) => (!cat || i.category === cat) && (!low || i.stock < 10)), [items, cat, low]);
  const matches = rows.filter((r) => `${r.name} ${r.category}`.toLowerCase().includes(q.toLowerCase()));
  const adj = (id: number, d: number) => setItems((l) => l.map((i) => (i.id === id ? { ...i, stock: Math.max(0, i.stock + d) } : i)));
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-6 px-4 py-8">
      <div>
        <h2 className="font-display text-3xl font-bold">{t.h1}</h2>
        <p className="text-muted">{t.sub}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label={t.kpi[0]} value={String(items.length)} />
        <StatCard label={t.kpi[1]} value={String(items.reduce((s, i) => s + i.stock, 0))} />
        <StatCard label={t.kpi[2]} value={String(lowCount)} trend={lowCount ? "down" : "flat"} />
      </div>
      {lowCount > 0 && <Alert kind="warning" title={t.lowAlert(lowCount)} />}
      <div className="flex flex-wrap items-end gap-3 rounded-lg border border-line bg-surface p-4">
        <div className="min-w-48 flex-1"><SearchField label={t.search} placeholder={t.search} value={q} onValueChange={setQ} /></div>
        <FormField label={t.cat}>{(p) => <Select id={p.id} value={cat} onChange={(e) => setCat(e.target.value)} placeholder={t.allCat} options={cats.map((c) => ({ value: c, label: c }))} />}</FormField>
        <Checkbox label={t.low} checked={low} onChange={(e) => setLow(e.target.checked)} />
      </div>
      {matches.length === 0 ? (
        <EmptyState title={t.empty} />
      ) : (
        <DataTable
          caption={t.h1}
          query={q}
          rows={rows}
          columns={[
            { key: "name", header: t.cols[0] },
            { key: "category", header: t.cols[1] },
            { key: "stock", header: t.cols[2], numeric: true, render: (r) => <span className={r.stock < 10 ? "font-bold text-danger" : ""}>{r.stock}{r.stock < 10 ? ` (${t.threshold})` : ""}</span> },
            { key: "id", header: t.cols[3], render: (r) => (
              <span className="flex gap-1">
                <Button size="sm" variant="secondary" aria-label={`${t.minus}: ${r.name}`} onClick={() => adj(r.id, -1)}>−</Button>
                <Button size="sm" variant="secondary" aria-label={`${t.plus}: ${r.name}`} onClick={() => adj(r.id, 1)}>+</Button>
                <Button size="sm" variant="ghost" aria-label={`${t.del}: ${r.name}`} onClick={() => setDel(items.find((x) => x.id === r.id) ?? null)}>{t.del}</Button>
              </span>
            ) },
          ]}
        />
      )}
      <form
        noValidate
        className="grid gap-3 rounded-lg border border-line bg-surface p-5 md:grid-cols-4 md:items-start"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const name = String(f.get("name") ?? "").trim();
          const category = String(f.get("category") ?? "").trim();
          const stockS = String(f.get("stock") ?? "").trim();
          const stock = Number(stockS);
          const n: Record<string, string> = {};
          if (!name) n.name = t.errs.name;
          if (!category) n.category = t.errs.category;
          if (stockS === "" || !Number.isInteger(stock) || stock < 0) n.stock = t.errs.stock;
          setErr(n);
          setMsg("");
          const first = Object.keys(n)[0];
          if (first) { (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus(); return; }
          setItems((l) => [...l, { id: Date.now(), name, category, stock }]);
          setMsg(t.added);
          e.currentTarget.reset();
        }}
      >
        <h3 className="font-display text-xl font-bold md:col-span-4">{t.add}</h3>
        <FormField label={t.name} required error={err.name}>{(p) => <Input name="name" id={p.id} aria-describedby={p.describedBy} aria-invalid={p.invalid} />}</FormField>
        <FormField label={t.cat} required error={err.category}>{(p) => <Input name="category" id={p.id} list="inv-cats" aria-describedby={p.describedBy} aria-invalid={p.invalid} />}</FormField>
        <datalist id="inv-cats">{cats.map((c) => <option key={c} value={c} />)}</datalist>
        <FormField label={t.stock} required error={err.stock}>{(p) => <Input name="stock" id={p.id} inputMode="numeric" aria-describedby={p.describedBy} aria-invalid={p.invalid} />}</FormField>
        <div className="md:pt-7"><Button type="submit">{t.add}</Button></div>
        <p role="status" aria-live="polite" className="font-semibold text-success md:col-span-4">{msg}</p>
      </form>
      <ConfirmDialog open={del !== null} danger title={del ? t.delQ(del.name) : ""} message={t.delM} confirmLabel={t.confirm} cancelLabel={t.cancel} onCancel={() => setDel(null)} onConfirm={() => { if (del) setItems((l) => l.filter((i) => i.id !== del.id)); setDel(null); }} />
    </div>
  );
}
