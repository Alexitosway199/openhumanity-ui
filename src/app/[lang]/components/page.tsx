import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dictionaries, isLocale } from "@/lib/i18n";
import { categories, components, sourceOf } from "@/lib/registry";
import { Preview } from "@/components/site/preview";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params; return { title: isLocale(lang) ? dictionaries[lang].gallery.title : "Components" };
}

export default async function Gallery({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const g = dictionaries[lang].gallery;
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold md:text-5xl">{g.title}</h1>
      <p className="mt-2 max-w-2xl text-lg text-muted">{g.lead} <strong>{g.count(components.length)}.</strong></p>
      <nav aria-label={g.title} className="my-8"><ul className="flex flex-wrap gap-2">{categories.map((c) => <li key={c}><a href={`#cat-${c}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 font-medium hover:bg-surface2">{g.categories[c]} <span className="ml-2 text-sm text-muted">{components.filter((x) => x.category === c).length}</span></a></li>)}</ul></nav>
      {categories.map((c) => (
        <section key={c} id={`cat-${c}`} aria-labelledby={`h-${c}`} className="mb-14 scroll-mt-24">
          <h2 id={`h-${c}`} className="mb-6 border-b border-ink pb-2 font-display text-3xl font-bold">{g.categories[c]}</h2>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-10">
            {components.filter((x) => x.category === c).map((e) => (
              <article key={e.name} id={e.name} className="scroll-mt-24" aria-labelledby={`t-${e.name}`}>
                <h3 id={`t-${e.name}`} className="font-display text-2xl font-bold">{e.title[lang]}</h3>
                <p className="text-muted">{e.description[lang]}</p>
                <div className="my-3 overflow-x-auto rounded-lg border border-line bg-bg p-5" data-testid={`preview-${e.name}`}><Preview name={e.name} /></div>
                <p className="text-sm"><strong>{g.a11y}:</strong> {e.a11y[lang]}</p>
                <p className="mt-2 text-sm"><strong>{g.install}:</strong> <code className="rounded bg-surface2 px-2 py-1 font-mono">openhumanity add {e.name}</code></p>
                <details className="mt-2"><summary className="cursor-pointer font-semibold">{g.source} · {e.files[0].split("/").pop()}</summary><pre className="mt-2 max-h-96 overflow-auto rounded-lg bg-ink p-4 text-sm text-bg" tabIndex={0}><code>{sourceOf(e)}</code></pre></details>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
