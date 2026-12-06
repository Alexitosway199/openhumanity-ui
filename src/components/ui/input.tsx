import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export const fieldClass =
  "h-11 w-full rounded-md border border-line bg-surface px-3 text-ink placeholder:text-muted/80 transition-colors aria-[invalid=true]:border-danger disabled:opacity-60";

export function Input({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...rest} className={cn(fieldClass, className)} />;
}
