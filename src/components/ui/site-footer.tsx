export type FooterColumn = { title: string; links: { label: string; href: string }[] };
export function SiteFooter({ brand, columns, legal }: { brand: string; columns: FooterColumn[]; legal: string }) {
  return (
    <footer className="border-t border-line bg-surface2">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <p className="font-display text-2xl font-bold">{brand}</p>
        {columns.map((c) => (<nav key={c.title} aria-label={c.title}><h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-muted">{c.title}</h2><ul className="grid gap-1.5">{c.links.map((l) => <li key={l.href}><a href={l.href} className="underline-offset-4 hover:underline">{l.label}</a></li>)}</ul></nav>))}
      </div>
      <p className="mx-auto max-w-6xl border-t border-line px-4 py-5 text-sm text-muted">{legal}</p>
    </footer>
  );
}
