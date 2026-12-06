"use client";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type NavItem = { label: string; href: string; current?: boolean };

/** Responsive navigation bar: inline links on wide screens, disclosure menu on narrow ones. */
export function Navbar({ brand, items, actions, menuLabel = "Menu" }: { brand: ReactNode; items: NavItem[]; actions?: ReactNode; menuLabel?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="font-display text-xl font-bold">{brand}</div>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex gap-1">{items.map((i) => <li key={i.href}><a href={i.href} aria-current={i.current ? "page" : undefined} className={cn("rounded-md px-3 py-2 font-medium hover:bg-surface2", i.current && "underline decoration-2 underline-offset-8")}>{i.label}</a></li>)}</ul>
        </nav>
        <div className="flex items-center gap-2">
          {actions}
          <button type="button" className="rounded-md border border-line px-3 py-2 font-semibold md:hidden" aria-expanded={open} aria-controls="navbar-menu" onClick={() => setOpen((o) => !o)}>{menuLabel}</button>
        </div>
      </div>
      <nav id="navbar-menu" aria-label="Primary mobile" hidden={!open} className="border-t border-line md:hidden">
        <ul className="grid p-2">{items.map((i) => <li key={i.href}><a href={i.href} aria-current={i.current ? "page" : undefined} className="block rounded-md px-3 py-3 font-medium hover:bg-surface2">{i.label}</a></li>)}</ul>
      </nav>
    </header>
  );
}
