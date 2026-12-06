import { cn } from "@/lib/cn";

/** KPI indicator. Trend is conveyed by text and sign, never by color alone. */
export function StatCard({ label, value, delta, trend = "flat", note }: { label: string; value: string; delta?: string; trend?: "up" | "down" | "flat"; note?: string }) {
  const sign = trend === "up" ? "▲" : trend === "down" ? "▼" : "■";
  return (
    <article className="rounded-lg border border-line bg-surface p-5">
      <h3 className="text-sm font-semibold text-muted">{label}</h3>
      <p className="mt-1 font-display text-4xl font-bold tabular-nums">{value}</p>
      {delta && <p className={cn("mt-1 text-sm font-semibold", trend === "up" && "text-success", trend === "down" && "text-danger", trend === "flat" && "text-muted")}><span aria-hidden>{sign} </span>{delta}</p>}
      {note && <p className="mt-1 text-xs text-muted">{note}</p>}
    </article>
  );
}
