export type TimelineItem = { date: string; title: string; detail?: string };
export function Timeline({ items, label }: { items: TimelineItem[]; label: string }) {
  return (
    <ol aria-label={label} className="relative grid gap-5 border-l-2 border-line pl-6">
      {items.map((it) => (
        <li key={it.title} className="relative">
          <span aria-hidden className="absolute -left-[1.95rem] top-1.5 size-3 rounded-full border-2 border-primary bg-surface" />
          <time className="text-sm font-semibold text-muted">{it.date}</time>
          <p className="font-semibold">{it.title}</p>
          {it.detail && <p className="text-muted">{it.detail}</p>}
        </li>
      ))}
    </ol>
  );
}
