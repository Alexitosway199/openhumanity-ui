import { notFound } from "next/navigation";
import Link from "next/link";
import { dictionaries, isLocale, locales } from "@/lib/i18n";
import { readyTemplates } from "@/templates";
import { TemplateHost } from "@/components/site/template-host";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => readyTemplates.map((t) => ({ lang, slug: t.slug })));
}

export default async function TemplatePage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const meta = readyTemplates.find((t) => t.slug === slug);
  if (!isLocale(lang) || !meta) notFound();
  const d = dictionaries[lang].templates;
  return (
    <>
      <div className="border-b border-line bg-accent text-accent-ink">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-sm font-semibold">
          <p role="note">{d.demoBanner}</p>
          <Link href={`/${lang}/templates/`} className="underline underline-offset-4">← {d.back}</Link>
        </div>
      </div>
      <h1 className="sr-only">{meta.title[lang]}</h1>
      <TemplateHost slug={slug} lang={lang} />
    </>
  );
}
