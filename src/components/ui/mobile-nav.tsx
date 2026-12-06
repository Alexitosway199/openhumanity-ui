"use client";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "./navbar";

/** Slide-in drawer on the native <dialog>; closes on Escape, backdrop click and link activation. */
export function MobileNav({ items, label = "Menu", close = "Close" }: { items: NavItem[]; label?: string; close?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = ref.current; if (!d) return; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="h-11 rounded-md border border-line px-4 font-semibold" aria-haspopup="dialog">{label}</button>
      <dialog ref={ref} aria-label={label} onClose={() => setOpen(false)} onClick={(e) => { if (e.target === ref.current) setOpen(false); }}
        className="m-0 ml-auto h-dvh max-h-none w-[min(20rem,85vw)] border-l border-line bg-surface p-0 text-ink backdrop:bg-black/50 open:animate-[oh-drawer_var(--oh-dur-slow)_var(--oh-ease-out)]">
        <div className="flex items-center justify-between border-b border-line p-4"><strong>{label}</strong><button type="button" onClick={() => setOpen(false)} className="rounded-md px-3 py-2 font-semibold hover:bg-surface2">{close}</button></div>
        <ul className="grid p-2">{items.map((i) => <li key={i.href}><a href={i.href} onClick={() => setOpen(false)} aria-current={i.current ? "page" : undefined} className="block rounded-md px-3 py-3.5 text-lg font-medium hover:bg-surface2">{i.label}</a></li>)}</ul>
      </dialog>
      <style>{`@keyframes oh-drawer{from{transform:translateX(100%)}to{transform:none}}`}</style>
    </>
  );
}
