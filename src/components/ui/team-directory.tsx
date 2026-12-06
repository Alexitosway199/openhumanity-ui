"use client";
import { useState } from "react";
import { SearchField } from "./search-field";

export type Member = { name: string; role: string; area: string };
/** Searchable team list. Initials avatars avoid real photographs; members are fictional in demos. */
export function TeamDirectory({ heading, members, searchLabel }: { heading: string; members: Member[]; searchLabel: string }) {
  const [q, setQ] = useState("");
  const list = members.filter((m) => `${m.name} ${m.role} ${m.area}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="oh-team">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><h2 id="oh-team" className="font-display text-3xl font-bold">{heading}</h2><div className="w-full md:w-72"><SearchField label={searchLabel} placeholder={searchLabel} value={q} onValueChange={setQ} /></div></div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((m) => (
          <li key={m.name} className="flex items-center gap-4 rounded-lg border border-line bg-surface p-4">
            <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-accent font-bold text-accent-ink">{m.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}</span>
            <div><p className="font-semibold">{m.name}</p><p className="text-sm text-muted">{m.role} · {m.area}</p></div>
          </li>
        ))}
      </ul>
      <p className="sr-only" role="status" aria-live="polite">{list.length}</p>
    </section>
  );
}
