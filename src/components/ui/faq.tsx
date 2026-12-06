export type QA = { q: string; a: string };
/** Native <details>/<summary>: keyboard, find-in-page and screen-reader support with zero JS. */
export function Faq({ heading, items }: { heading: string; items: QA[] }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14" aria-labelledby="oh-faq">
      <h2 id="oh-faq" className="mb-6 font-display text-3xl font-bold">{heading}</h2>
      <div className="divide-y divide-line border-y border-line">
        {items.map((i) => (
          <details key={i.q} className="group py-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">{i.q}<span aria-hidden className="text-xl transition-transform duration-200 group-open:rotate-45">+</span></summary><p className="mt-2 text-muted">{i.a}</p></details>
        ))}
      </div>
    </section>
  );
}
