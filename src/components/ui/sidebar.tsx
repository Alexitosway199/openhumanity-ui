import { cn } from "@/lib/cn";
import type { NavItem } from "./navbar";

export function Sidebar({ title, items, className }: { title: string; items: NavItem[]; className?: string }) {
  return (
    <aside className={cn("w-full rounded-lg border border-line bg-surface p-3 md:w-60", className)}>
      <nav aria-label={title}>
        <p className="px-3 pb-2 text-xs font-bold uppercase tracking-wider text-muted">{title}</p>
        <ul className="grid gap-0.5">
          {items.map((i) => (
            <li key={i.href}><a href={i.href} aria-current={i.current ? "page" : undefined} className={cn("block rounded-md px-3 py-2.5 font-medium transition-colors hover:bg-surface2", i.current && "bg-primary text-primary-ink hover:bg-primary")}>{i.label}</a></li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
