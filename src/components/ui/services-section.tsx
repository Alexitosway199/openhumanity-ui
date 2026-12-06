export type Service = { name: string; text: string; href?: string };
export function ServicesSection({ heading, items }: { heading: string; items: Service[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="oh-serv">
      <h2 id="oh-serv" className="mb-6 font-display text-3xl font-bold">{heading}</h2>
      <ul className="divide-y divide-line border-y border-line">
        {items.map((s) => (
          <li key={s.name} className="grid gap-1 py-5 md:grid-cols-[1fr_2fr]"><h3 className="font-display text-xl font-bold">{s.href ? <a className="underline-offset-4 hover:underline" href={s.href}>{s.name}</a> : s.name}</h3><p className="text-muted">{s.text}</p></li>
        ))}
      </ul>
    </section>
  );
}
