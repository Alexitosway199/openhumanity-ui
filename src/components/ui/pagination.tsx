import { cn } from "@/lib/cn";

/** Page numbers with ellipsis; current page exposed via aria-current. */
export function Pagination({ page, pages, onPage, label = "Pagination", prev = "Previous", next = "Next" }: { page: number; pages: number; onPage: (p: number) => void; label?: string; prev?: string; next?: string }) {
  const set = new Set([1, pages, page - 1, page, page + 1].filter((p) => p >= 1 && p <= pages));
  const list = [...set].sort((a, b) => a - b);
  const btn = "grid min-h-11 min-w-11 place-items-center rounded-md border border-line px-3 font-medium transition-colors hover:bg-surface2 disabled:opacity-50 disabled:pointer-events-none";
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap items-center gap-1">
        <li><button className={btn} disabled={page <= 1} onClick={() => onPage(page - 1)}>{prev}</button></li>
        {list.map((p, i) => (
          <li key={p} className="flex items-center gap-1">
            {i > 0 && p - list[i - 1] > 1 && <span aria-hidden className="px-1 text-muted">…</span>}
            <button className={cn(btn, p === page && "border-primary bg-primary text-primary-ink hover:bg-primary")} aria-current={p === page ? "page" : undefined} aria-label={`${p}`} onClick={() => onPage(p)}>{p}</button>
          </li>
        ))}
        <li><button className={btn} disabled={page >= pages} onClick={() => onPage(page + 1)}>{next}</button></li>
      </ul>
    </nav>
  );
}
