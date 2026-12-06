"use client";
import { useMemo, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type Column<T> = { key: keyof T & string; header: string; numeric?: boolean; render?: (row: T) => ReactNode };
type Props<T> = { caption: string; columns: Column<T>[]; rows: T[]; query?: string; empty?: string; pageSize?: number };

/** Sortable (and optionally filtered) table. Sort buttons live inside <th aria-sort>. */
export function DataTable<T extends Record<string, unknown>>({ caption, columns, rows, query = "", empty = "No results", pageSize }: Props<T>) {
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 } | null>(null);
  const [page, setPage] = useState(0);
  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    let out = q ? rows.filter((r) => columns.some((c) => String(r[c.key]).toLowerCase().includes(q))) : rows;
    if (sort) out = [...out].sort((a, b) => (a[sort.key] as never) > (b[sort.key] as never) ? sort.dir : (a[sort.key] as never) < (b[sort.key] as never) ? -sort.dir : 0);
    return out;
  }, [rows, columns, query, sort]);
  const pages = pageSize ? Math.max(1, Math.ceil(data.length / pageSize)) : 1;
  const visible = pageSize ? data.slice(Math.min(page, pages - 1) * pageSize, Math.min(page, pages - 1) * pageSize + pageSize) : data;
  return (
    <div>
      <div className="overflow-x-auto rounded-lg border border-line bg-surface" tabIndex={0} role="region" aria-label={caption}>
        <table className="w-full min-w-[32rem] border-collapse text-left">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-surface2">
            <tr>{columns.map((c) => (
              <th key={c.key} scope="col" aria-sort={sort?.key === c.key ? (sort.dir === 1 ? "ascending" : "descending") : "none"} className={cn("px-4 py-3 text-sm", c.numeric && "text-right")}>
                <button type="button" onClick={() => setSort((s) => ({ key: c.key, dir: s?.key === c.key && s.dir === 1 ? -1 : 1 }))} className="rounded-sm font-bold text-ink hover:underline">
                  {c.header}{sort?.key === c.key && <span aria-hidden>{sort.dir === 1 ? " ↑" : " ↓"}</span>}
                </button>
              </th>))}</tr>
          </thead>
          <tbody>
            {visible.map((r, i) => <tr key={i} className="border-t border-line">{columns.map((c) => <td key={c.key} className={cn("px-4 py-3", c.numeric && "text-right tabular-nums")}>{c.render ? c.render(r) : String(r[c.key])}</td>)}</tr>)}
            {visible.length === 0 && <tr><td colSpan={columns.length} className="px-4 py-8 text-center text-muted">{empty}</td></tr>}
          </tbody>
        </table>
      </div>
      {pageSize && pages > 1 && (
        <div className="mt-3 flex items-center justify-between text-sm" aria-live="polite">
          <span>{page + 1} / {pages}</span>
          <span className="flex gap-2">
            <button type="button" className="rounded-md border border-line px-3 py-2 disabled:opacity-50" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>‹</button>
            <button type="button" className="rounded-md border border-line px-3 py-2 disabled:opacity-50" disabled={page >= pages - 1} onClick={() => setPage((p) => p + 1)}>›</button>
          </span>
        </div>
      )}
    </div>
  );
}
