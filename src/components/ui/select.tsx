import type { SelectHTMLAttributes } from "react";
import { fieldClass } from "./input";
import { cn } from "@/lib/cn";

export type Option = { value: string; label: string };
/** Native <select>: best keyboard, mobile and screen-reader support. */
export function Select({ options, placeholder, className, ...rest }: SelectHTMLAttributes<HTMLSelectElement> & { options: Option[]; placeholder?: string }) {
  return (
    <select {...rest} className={cn(fieldClass, "appearance-auto", className)}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}
