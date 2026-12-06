"use client";
import { useState } from "react";
import { Button } from "./button";
import { MultiSelect } from "./multi-select";
import type { Option } from "./select";

/** Interest picker for volunteer programs (demo: no data leaves the browser). */
export function VolunteerSignup({ heading, areas, cta, thanks }: { heading: string; areas: Option[]; cta: string; thanks: (n: number) => string }) {
  const [sel, setSel] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  return (
    <section className="mx-auto max-w-3xl rounded-lg border border-line bg-surface p-6" aria-labelledby="oh-vol">
      <h2 id="oh-vol" className="mb-4 font-display text-2xl font-bold">{heading}</h2>
      <MultiSelect legend={heading} options={areas} value={sel} onChange={(v) => { setSel(v); setSent(false); }} />
      <div className="mt-4 flex items-center gap-4"><Button disabled={sel.length === 0} onClick={() => setSent(true)}>{cta}</Button><p role="status" aria-live="polite" className="font-semibold text-success">{sent ? thanks(sel.length) : ""}</p></div>
    </section>
  );
}
