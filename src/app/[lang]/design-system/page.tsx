import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dictionaries, isLocale } from "@/lib/i18n";
import { MotionPlayground } from "@/components/site/motion-playground";

export const metadata: Metadata = { title: "Design system" };
const swatches = [["bg", "Background"], ["surface", "Surface"], ["surface-2", "Surface 2"], ["ink", "Ink"], ["muted", "Muted text"], ["line", "Line"], ["primary", "Primary"], ["accent", "Accent"], ["danger", "Danger"], ["success", "Success"], ["info", "Info"]] as const;
const space = [4, 8, 12, 16, 24, 32, 48, 64];

export default async function DesignSystem({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = dictionaries[lang].design;
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold md:text-5xl">{d.title}</h1>
      <p className="mt-2 max-w-2xl text-lg text-muted">{d.lead}</p>
      <section className="mt-12" aria-labelledby="ds-c"><h2 id="ds-c" className="mb-4 border-b border-ink pb-2 font-display text-3xl font-bold">{d.colors}</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{swatches.map(([v, n]) => <li key={v} className="overflow-hidden rounded-lg border border-line bg-surface"><div className="h-16" style={{ background: `var(--oh-${v})` }} /><div className="p-3"><p className="font-semibold">{n}</p><code className="text-sm text-muted">--oh-{v}</code></div></li>)}</ul>
      </section>
      <section className="mt-12" aria-labelledby="ds-t"><h2 id="ds-t" className="mb-2 border-b border-ink pb-2 font-display text-3xl font-bold">{d.type}</h2><p className="mb-4 text-muted">{d.typeLead}</p>
        <p className="font-display text-5xl font-bold leading-tight">{d.sampleH}</p><p className="mt-3 max-w-xl text-lg">{d.sampleP}</p>
        <dl className="mt-4 grid gap-1 text-sm text-muted"><div><dt className="inline font-semibold text-ink">Display: </dt><dd className="inline font-mono">Iowan Old Style, Palatino, Georgia</dd></div><div><dt className="inline font-semibold text-ink">Text: </dt><dd className="inline font-mono">system-ui</dd></div></dl>
      </section>
      <section className="mt-12" aria-labelledby="ds-s"><h2 id="ds-s" className="mb-4 border-b border-ink pb-2 font-display text-3xl font-bold">{d.spacing}</h2>
        <ul className="grid gap-2">{space.map((s) => <li key={s} className="flex items-center gap-3"><code className="w-14 text-sm text-muted">{s}px</code><span className="h-4 rounded-sm bg-primary" style={{ width: s * 3 }} /></li>)}</ul>
        <ul className="mt-6 flex flex-wrap gap-4">{[["sm", 4], ["md", 8], ["lg", 14]].map(([n, r]) => <li key={n} className="grid size-20 place-items-center border-2 border-primary bg-surface text-sm font-semibold" style={{ borderRadius: Number(r) }}>{n} · {r}</li>)}</ul>
      </section>
      <section className="mt-12" aria-labelledby="ds-m"><h2 id="ds-m" className="mb-2 border-b border-ink pb-2 font-display text-3xl font-bold">{d.motion}</h2><p className="mb-4 max-w-2xl text-muted">{d.motionLead}</p><MotionPlayground play={d.play} reduced={d.reduced} /></section>
    </div>
  );
}
