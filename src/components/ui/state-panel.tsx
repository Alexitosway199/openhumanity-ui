import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tone = { empty: "text-muted", error: "text-danger", success: "text-success" } as const;
const sym = { empty: "∅", error: "!", success: "✓" } as const;

/** Shared layout for empty, error and success states. */
export function StatePanel({ kind, title, children, action }: { kind: keyof typeof tone; title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div role={kind === "error" ? "alert" : "status"} className="grid justify-items-center gap-2 rounded-lg border border-dashed border-line bg-surface p-10 text-center">
      <span aria-hidden className={cn("grid size-14 place-items-center rounded-full border-2 border-current font-display text-2xl font-bold", tone[kind])}>{sym[kind]}</span>
      <h3 className="font-display text-xl font-bold">{title}</h3>
      {children && <p className="max-w-md text-muted">{children}</p>}
      {action}
    </div>
  );
}
export const EmptyState = (p: Omit<Parameters<typeof StatePanel>[0], "kind">) => <StatePanel kind="empty" {...p} />;
export const ErrorState = (p: Omit<Parameters<typeof StatePanel>[0], "kind">) => <StatePanel kind="error" {...p} />;
export const SuccessState = (p: Omit<Parameters<typeof StatePanel>[0], "kind">) => <StatePanel kind="success" {...p} />;
