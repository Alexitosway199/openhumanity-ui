"use client";
import { cn } from "@/lib/cn";
import type { Option } from "./select";

/** Accessible multi-select built from a checkbox group inside a fieldset. */
export function MultiSelect({ legend, options, value, onChange }: { legend: string; options: Option[]; value: string[]; onChange: (v: string[]) => void }) {
  const toggle = (v: string) => onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  return (
    <fieldset className="grid gap-2">
      <legend className="mb-1 text-sm font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value.includes(o.value);
          return (
            <label key={o.value} className={cn("cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-primary", on ? "border-primary bg-primary text-primary-ink" : "border-line bg-surface hover:bg-surface2")}>
              <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(o.value)} />
              {o.label}
            </label>
          );
        })}
      </div>
      <p className="text-sm text-muted" aria-live="polite">{value.length} / {options.length}</p>
    </fieldset>
  );
}
