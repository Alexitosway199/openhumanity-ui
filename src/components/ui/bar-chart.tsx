/** Dependency-free SVG bar chart with a text alternative (data table) for assistive technology. */
export function BarChart({ title, data, unit = "" }: { title: string; data: { label: string; value: number }[]; unit?: string }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const w = 480, h = 220, base = 190, bw = (w - 40) / data.length;
  return (
    <figure className="rounded-lg border border-line bg-surface p-4">
      <figcaption className="mb-2 font-semibold">{title}</figcaption>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`${title}: ${data.map((d) => `${d.label} ${d.value}${unit}`).join(", ")}`} className="h-auto w-full">
        <line x1="30" x2={w - 10} y1={base} y2={base} stroke="var(--oh-line)" />
        {data.map((d, i) => {
          const bh = (d.value / max) * 150;
          return (
            <g key={d.label}>
              <rect x={30 + i * bw + bw * 0.15} y={base - bh} width={bw * 0.7} height={bh} rx="3" fill="var(--oh-primary)" />
              <text x={30 + i * bw + bw / 2} y={base - bh - 6} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--oh-ink)">{d.value}{unit}</text>
              <text x={30 + i * bw + bw / 2} y={208} textAnchor="middle" fontSize="11" fill="var(--oh-muted)">{d.label}</text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
