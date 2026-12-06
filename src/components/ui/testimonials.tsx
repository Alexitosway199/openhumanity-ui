export type Testimonial = { quote: string; name: string; role: string };
/** Always labelled as fictional in demos: pass `fictionalNote`. */
export function Testimonials({ heading, items, fictionalNote }: { heading: string; items: Testimonial[]; fictionalNote: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="oh-test">
      <h2 id="oh-test" className="mb-6 font-display text-3xl font-bold">{heading}</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((t) => (
          <figure key={t.name} className="border-l-4 border-accent pl-5"><blockquote className="font-display text-xl leading-snug">“{t.quote}”</blockquote><figcaption className="mt-3 text-sm text-muted"><strong className="text-ink">{t.name}</strong> — {t.role}</figcaption></figure>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">{fictionalNote}</p>
    </section>
  );
}
