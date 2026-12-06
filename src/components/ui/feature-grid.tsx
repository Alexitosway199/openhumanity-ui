export type Feature = { title: string; text: string };
/** Numbered feature list: typographic rhythm instead of icon-in-a-circle cards. */
export function FeatureGrid({ heading, items }: { heading: string; items: Feature[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="oh-feat">
      <h2 id="oh-feat" className="mb-8 max-w-xl font-display text-3xl font-bold md:text-4xl">{heading}</h2>
      <ol className="grid gap-x-8 gap-y-6 border-t border-ink pt-6 md:grid-cols-3">
        {items.map((f, i) => (
          <li key={f.title}><span className="text-sm font-bold text-primary">{String(i + 1).padStart(2, "0")}</span><h3 className="mt-1 font-display text-xl font-bold">{f.title}</h3><p className="mt-1 text-muted">{f.text}</p></li>
        ))}
      </ol>
    </section>
  );
}
