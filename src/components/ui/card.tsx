import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Card whose whole surface is one link (single focus stop, large target). Lifts subtly on hover. */
export function LinkCard({ href, title, children, meta }: { href: string; title: string; children?: ReactNode; meta?: string }) {
  return (
    <a href={href} className={cn("group grid gap-2 rounded-lg border border-line bg-surface p-5 transition-[transform,box-shadow,border-color] duration-200 ease-out", "hover:-translate-y-0.5 hover:border-primary hover:shadow-2 active:translate-y-0")}>
      {meta && <span className="text-xs font-bold uppercase tracking-wider text-muted">{meta}</span>}
      <span className="font-display text-xl font-bold group-hover:underline group-hover:underline-offset-4">{title}</span>
      {children && <span className="text-muted">{children}</span>}
    </a>
  );
}
