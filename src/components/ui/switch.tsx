"use client";
import { cn } from "@/lib/cn";

export function Switch({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3">
      <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
        className={cn("relative h-7 w-12 shrink-0 rounded-full border border-line transition-colors duration-200", checked ? "bg-primary" : "bg-surface2")}>
        <span aria-hidden className={cn("absolute left-0.5 top-0.5 size-5.5 rounded-full bg-surface shadow-1 transition-transform duration-200 ease-out", checked && "translate-x-5")} />
      </button>
      <span aria-hidden>{label}</span>
    </label>
  );
}
