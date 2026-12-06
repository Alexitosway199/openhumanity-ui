import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dictionaries, isLocale, withBase } from "@/lib/i18n";
import { templates } from "@/templates";
import { LinkCard } from "@/components/ui/card";

export const metadata: Metadata = { title: "Templates" };
export default async function Templates({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = dictionaries[lang].templates;
  const ready = templates.filter((x) => x.status === "ready");
  const planned = templates.filter((x) => x.status === "planned");
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold md:text-5xl">{d.title}</h1>
      <p className="mt-2 max-w-2xl text-lg text-muted">{d.lead}</p>
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {ready.map((x) => (
          <li key={x.slug}>
            <LinkCard href={withBase(`/${lang}/templates/${x.slug}/`)} meta={d.status.ready} title={x.title[lang]}>
              {x.text[lang]} <span className="mt-2 block font-semibold text-primary">{d.open} →</span>
            </LinkCard>
          </li>
        ))}
      </ul>
      <h2 className="mb-3 mt-12 font-display text-2xl font-bold">{d.soon}</h2>
      <ul className="grid gap-3 md:grid-cols-2">
        {planned.map((x) => (
          <li key={x.slug} className="rounded-lg border border-dashed border-line p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">{d.status.planned}</p>
            <p className="font-display text-lg font-bold">{x.title[lang]}</p>
            <p className="text-muted">{x.text[lang]}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
