export function Breadcrumbs({ items, label = "Breadcrumb" }: { items: { label: string; href?: string }[]; label?: string }) {
  return (
    <nav aria-label={label}>
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={it.label} className="flex items-center gap-2">
              {last || !it.href ? <span aria-current={last ? "page" : undefined} className="font-semibold">{it.label}</span> : <a href={it.href} className="text-muted underline underline-offset-4 hover:text-ink">{it.label}</a>}
              {!last && <span aria-hidden className="text-muted">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
