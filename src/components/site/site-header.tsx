"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { dictionaries, type Locale } from "@/lib/i18n";
import { Wordmark } from "./logo";
import { LangSwitch, ThemeToggle } from "./theme-lang";
import { cn } from "@/lib/cn";

export function SiteHeader({ lang }: { lang: Locale }) {
  const d = dictionaries[lang];
  const path = usePathname() || "";
  const [open, setOpen] = useState(false);
  const items = [
    { href: `/${lang}/components/`, label: d.nav.components },
    { href: `/${lang}/design-system/`, label: d.nav.design },
    { href: `/${lang}/templates/`, label: d.nav.templates },
    { href: `/${lang}/docs/getting-started/`, label: d.nav.docs, match: `/${lang}/docs` },
  ];
  const cur = (i: { href: string; match?: string }) => path.startsWith(i.match ?? i.href.replace(/\/$/, ""));
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-2.5">
        <Link href={`/${lang}/`} className="rounded-md"><Wordmark /></Link>
        <nav aria-label={d.nav.main} className="hidden lg:block">
          <ul className="flex gap-1">{items.map((i) => <li key={i.href}><Link href={i.href} aria-current={cur(i) ? "page" : undefined} className={cn("rounded-md px-3 py-2 font-medium hover:bg-surface2", cur(i) && "underline decoration-2 decoration-primary underline-offset-8")}>{i.label}</Link></li>)}</ul>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <LangSwitch lang={lang} /><ThemeToggle lang={lang} />
          <button type="button" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((o) => !o)} className="h-11 rounded-md border border-line bg-surface px-4 font-semibold lg:hidden">{d.nav.menu}</button>
        </div>
      </div>
      <nav id="site-menu" aria-label={d.nav.main} hidden={!open} className="border-t border-line lg:hidden">
        <ul className="grid p-2">{items.map((i) => <li key={i.href}><Link href={i.href} onClick={() => setOpen(false)} aria-current={cur(i) ? "page" : undefined} className="block rounded-md px-3 py-3.5 text-lg font-medium hover:bg-surface2">{i.label}</Link></li>)}</ul>
      </nav>
    </header>
  );
}
