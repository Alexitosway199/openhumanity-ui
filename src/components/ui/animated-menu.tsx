"use client";
import { useEffect, useId, useRef, useState } from "react";

/** Disclosure menu (button + list of links). Escape closes and returns focus; outside click closes. */
export function AnimatedMenu({ label, items }: { label: string; items: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const out = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("mousedown", out); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", out); document.removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <div ref={root} className="relative inline-block">
      <button ref={btn} type="button" aria-expanded={open} aria-controls={menuId} onClick={() => setOpen((o) => !o)} className="h-11 rounded-md border border-line bg-surface px-4 font-semibold hover:bg-surface2">{label} <span aria-hidden>{open ? "▴" : "▾"}</span></button>
      {open && (
        <ul id={menuId} className="oh-pop absolute left-0 top-full z-20 mt-2 min-w-48 origin-top-left rounded-md border border-line bg-surface p-1 shadow-2">
          {items.map((i) => <li key={i.href}><a href={i.href} className="block rounded-sm px-3 py-2.5 font-medium hover:bg-surface2">{i.label}</a></li>)}
        </ul>
      )}
    </div>
  );
}
