import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dictionaries, isLocale, locales } from "@/lib/i18n";
import { docs, docSlugs, type DocSlug } from "@/lib/docs";

export const dynamicParams = false;
export function generateStaticParams() { return locales.flatMap((lang) => docSlugs.map((slug) => ({ lang, slug }))); }
export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  return { title: isLocale(lang) && slug in docs[lang] ? docs[lang][slug as DocSlug].title : "Docs" };
}

export default async function DocPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !docSlugs.includes(slug as DocSlug)) notFound();
  const doc = docs[lang][slug as DocSlug];
  const labels: Record<DocSlug, string> = { "getting-started": dictionaries[lang].docs.getting, accessibility: dictionaries[lang].docs.a11y, contributing: dictionaries[lang].docs.contributing, changelog: dictionaries[lang].docs.changelog, roadmap: dictionaries[lang].docs.roadmap };
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-12 md:grid-cols-[14rem_minmax(0,1fr)]">
      <nav aria-label={dictionaries[lang].docs.title}>
        <ul className="grid gap-1 md:sticky md:top-24">
          {docSlugs.map((s) => <li key={s}><Link href={`/${lang}/docs/${s}/`} aria-current={s === slug ? "page" : undefined} className={`block rounded-md px-3 py-2.5 font-medium hover:bg-surface2 ${s === slug ? "bg-primary text-primary-ink hover:bg-primary" : ""}`}>{labels[s]}</Link></li>)}
        </ul>
      </nav>
      <article className="max-w-3xl">
        <h1 className="font-display text-4xl font-bold md:text-5xl">{doc.title}</h1>
        {doc.blocks.map((b, i) => (
          <section key={i} className="mt-6">
            {b.h && <h2 className="font-display text-2xl font-bold">{b.h}</h2>}
            {b.p && <p className="mt-2 text-lg">{b.p}</p>}
            {b.list && <ul className="mt-2 list-disc space-y-1 pl-6 text-lg">{b.list.map((x) => <li key={x}>{x}</li>)}</ul>}
            {b.code && <pre className="mt-2 overflow-auto rounded-lg bg-ink p-4 text-sm text-bg" tabIndex={0}><code>{b.code}</code></pre>}
          </section>
        ))}
      </article>
    </div>
  );
}
