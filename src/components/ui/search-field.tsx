"use client";
import { useId, type InputHTMLAttributes } from "react";
import { fieldClass } from "./input";
import { cn } from "@/lib/cn";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> & { label: string; value: string; onValueChange: (v: string) => void; clearLabel?: string };

export function SearchField({ label, value, onValueChange, clearLabel = "Clear search", className, ...rest }: Props) {
  const id = useId();
  return (
    <div role="search" className="relative">
      <label htmlFor={id} className="sr-only">{label}</label>
      <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      <input {...rest} id={id} type="search" value={value} onChange={(e) => onValueChange(e.target.value)} className={cn(fieldClass, "pl-9 pr-10", className)} />
      {value && (
        <button type="button" aria-label={clearLabel} onClick={() => onValueChange("")} className="absolute inset-y-1 right-1 grid w-9 place-items-center rounded-sm hover:bg-surface2">
          <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      )}
    </div>
  );
}
