"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type Command = { id: string; label: string; hint?: string; run: () => void };

/** Ctrl/Cmd+K palette: combobox + listbox pattern, filtered list, Arrow/Enter/Escape keys. */
export function CommandMenu({ commands, label = "Command menu", placeholder = "Type a command…", empty = "No results" }: { commands: Command[]; label?: string; placeholder?: string; empty?: string }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const dlg = useRef<HTMLDialogElement>(null);
  const uid = useId();
  const list = useMemo(() => commands.filter((c) => c.label.toLowerCase().includes(q.toLowerCase())), [commands, q]);
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); } };
    window.addEventListener("keydown", on); return () => window.removeEventListener("keydown", on);
  }, []);
  useEffect(() => { const d = dlg.current; if (!d) return; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); if (open) { setQ(""); setIdx(0); } }, [open]);
  const run = (c?: Command) => { if (!c) return; setOpen(false); c.run(); };
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="inline-flex h-11 items-center gap-3 rounded-md border border-line bg-surface px-4 text-muted hover:bg-surface2">
        {label} <kbd className="rounded border border-line px-1.5 text-xs">Ctrl K</kbd>
      </button>
      <dialog ref={dlg} aria-label={label} onClose={() => setOpen(false)} onClick={(e) => { if (e.target === dlg.current) setOpen(false); }}
        className="mx-auto mt-[12vh] w-[min(34rem,calc(100%-2rem))] rounded-lg border border-line bg-surface p-0 text-ink shadow-2 backdrop:bg-black/50">
        <input role="combobox" aria-expanded aria-controls={`${uid}-l`} aria-activedescendant={list[idx] ? `${uid}-${list[idx].id}` : undefined} aria-autocomplete="list" aria-label={label}
          value={q} placeholder={placeholder} onChange={(e) => { setQ(e.target.value); setIdx(0); }}
          onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(i + 1, list.length - 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); } if (e.key === "Enter") run(list[idx]); }}
          className="h-14 w-full border-b border-line bg-transparent px-4 text-lg outline-none focus-visible:outline-none" />
        <ul role="listbox" id={`${uid}-l`} aria-label={label} className="max-h-72 overflow-auto p-2">
          {list.map((c, i) => (
            <li key={c.id} id={`${uid}-${c.id}`} role="option" aria-selected={i === idx} onMouseMove={() => setIdx(i)} onClick={() => run(c)}
              className={cn("flex cursor-pointer justify-between rounded-md px-3 py-2.5", i === idx && "bg-primary text-primary-ink")}>
              <span>{c.label}</span>{c.hint && <span className="text-sm opacity-80">{c.hint}</span>}
            </li>
          ))}
          {list.length === 0 && <li className="px-3 py-6 text-center text-muted">{empty}</li>}
        </ul>
      </dialog>
    </>
  );
}
