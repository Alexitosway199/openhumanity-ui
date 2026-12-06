import Link from "next/link";
import { notFound } from "next/navigation";
import { Hero } from "@/components/ui/hero";
import { LinkCard } from "@/components/ui/card";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { HomeLive } from "@/components/site/home-live";
import { dictionaries, isLocale, withBase } from "@/lib/i18n";
import { components } from "@/lib/registry";
import { readyTemplates } from "@/templates";

const btn = "inline-flex h-12 items-center rounded-md px-6 font-semibold transition-[transform,filter] duration-150 active:scale-[0.97]";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = dictionaries[lang].home;
  const stats = [[components.length, d.stats.components], [readyTemplates.length, d.stats.templates], [2, d.stats.languages], [0, d.stats.deps]] as const;
  return (
    <>
      <Hero eyebrow={d.eyebrow} title={d.title} lead={d.lead}
        actions={<><Link className={`${btn} bg-primary text-primary-ink hover:brightness-110`} href={`/${lang}/components/`}>{d.cta1}</Link><Link className={`${btn} border border-line bg-surface hover:bg-surface2`} href={`/${lang}/templates/`}>{d.cta2}</Link></>}
        aside={<dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line">{stats.map(([n, l]) => <div key={l} className="bg-surface p-5"><dt className="sr-only">{l}</dt><dd><span className="font-display text-5xl font-bold tabular-nums">{n}</span><span className="mt-1 block text-sm text-muted">{l}</span></dd></div>)}</dl>} />
      <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="pr">
        <h2 id="pr" className="mb-8 font-display text-3xl font-bold md:text-4xl">{d.principlesTitle}</h2>
        <ol className="grid gap-8 border-t border-ink pt-6 md:grid-cols-3">
          {d.principles.map((p, i) => <li key={p.t}><ScrollReveal delay={i * 80}><span className="text-sm font-bold text-primary">{String(i + 1).padStart(2, "0")}</span><h3 className="mt-1 font-display text-2xl font-bold">{p.t}</h3><p className="mt-2 text-muted">{p.d}</p></ScrollReveal></li>)}
        </ol>
      </section>
      <section className="bg-surface2 py-14" aria-labelledby="lv"><div className="mx-auto max-w-6xl px-4"><h2 id="lv" className="mb-8 font-display text-3xl font-bold">{d.liveTitle}</h2><HomeLive /></div></section>
      <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="tp">
        <h2 id="tp" className="font-display text-3xl font-bold">{d.teaserTitle}</h2><p className="mb-6 mt-1 text-muted">{d.teaserLead}</p>
        <ul className="grid gap-4 md:grid-cols-2">{readyTemplates.map((t) => <li key={t.slug}><LinkCard href={withBase(`/${lang}/templates/${t.slug}/`)} title={t.title[lang]}>{t.text[lang]}</LinkCard></li>)}</ul>
      </section>
      <section className="border-t border-line bg-primary text-primary-ink"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 py-14"><div><h2 className="font-display text-3xl font-bold">{d.ctaTitle}</h2><p className="mt-1 max-w-xl opacity-90">{d.ctaLead}</p></div><Link className={`${btn} bg-accent text-accent-ink hover:brightness-105`} href={`/${lang}/docs/contributing/`}>{d.ctaBtn}</Link></div></section>
    </>
  );
}
