import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tone = { info: "border-info", success: "border-success", warning: "border-accent", danger: "border-danger" } as const;
const icon = { info: "ⓘ", success: "✓", warning: "!", danger: "✕" } as const;
export function Alert({ kind = "info", title, children }: { kind?: keyof typeof tone; title: string; children?: ReactNode }) {
  return (
    <div role={kind === "danger" || kind === "warning" ? "alert" : "status"} className={cn("flex gap-3 rounded-md border-l-4 bg-surface p-4 shadow-1", tone[kind])}>
      <span aria-hidden className="font-bold">{icon[kind]}</span>
      <div><p className="font-semibold">{title}</p>{children && <div className="text-muted">{children}</div>}</div>
    </div>
  );
}
