"use client";
import type { ReactNode } from "react";
import { Button } from "./button";

/** Groups filter controls in a labelled search landmark with a reset action and live result count. */
export function FilterBar({ label, children, onReset, resultLabel, resetLabel = "Reset filters" }: { label: string; children: ReactNode; onReset: () => void; resultLabel: string; resetLabel?: string }) {
  return (
    <form role="search" aria-label={label} onSubmit={(e) => e.preventDefault()} className="flex flex-wrap items-end gap-3 rounded-lg border border-line bg-surface p-4">
      {children}
      <Button type="button" variant="ghost" onClick={onReset}>{resetLabel}</Button>
      <p className="ml-auto text-sm text-muted" role="status" aria-live="polite">{resultLabel}</p>
    </form>
  );
}
