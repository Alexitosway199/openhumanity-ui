"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { dictionaries, type Locale } from "@/lib/i18n";

export function ThemeToggle({ lang }: { lang: Locale }) {
  const d = dictionaries[lang].theme;
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === "dark"); }, []);
  const toggle = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("oh-theme", next); } catch {}
    setDark(!dark);
  };
  return (
    <button type="button" onClick={toggle} aria-pressed={dark} aria-label={dark ? d.toLight : d.toDark} data-testid="theme-toggle"
      className="grid size-11 place-items-center rounded-md border border-line bg-surface hover:bg-surface2">
      <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></> : <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z" />}
      </svg>
    </button>
  );
}

export function LangSwitch({ lang }: { lang: Locale }) {
  const path = usePathname() || `/${lang}/`;
  const other: Locale = lang === "en" ? "es" : "en";
  const href = path.replace(/^\/(en|es)(?=\/|$)/, `/${other}`);
  const d = dictionaries[lang].lang;
  return <Link href={href} hrefLang={other} lang={other} aria-label={d.label} data-testid="lang-switch" className="grid h-11 place-items-center rounded-md border border-line bg-surface px-3 text-sm font-bold hover:bg-surface2">{d.switch}</Link>;
}
