import type { InputHTMLAttributes } from "react";
import { fieldClass } from "./input";
import { cn } from "@/lib/cn";

/** Uses the native date control for accessible keyboard entry and platform pickers. */
export function DatePicker({ className, ...rest }: Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  return <input {...rest} type="date" className={cn(fieldClass, "w-auto min-w-44", className)} />;
}
