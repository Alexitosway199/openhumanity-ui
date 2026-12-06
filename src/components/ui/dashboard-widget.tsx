import type { ReactNode } from "react";

export function DashboardWidget({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section aria-label={title} className="rounded-lg border border-line bg-surface">
      <header className="flex items-center justify-between border-b border-line px-5 py-3"><h3 className="font-semibold">{title}</h3>{action}</header>
      <div className="p-5">{children}</div>
    </section>
  );
}
