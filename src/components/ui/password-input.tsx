"use client";
import { useState, type InputHTMLAttributes } from "react";
import { fieldClass } from "./input";
import { cn } from "@/lib/cn";

export function PasswordInput({ className, showLabel = "Show password", hideLabel = "Hide password", ...rest }: Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & { showLabel?: string; hideLabel?: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <input {...rest} type={visible ? "text" : "password"} className={cn(fieldClass, "pr-20", className)} autoComplete={rest.autoComplete ?? "current-password"} />
      <button type="button" onClick={() => setVisible((v) => !v)} aria-pressed={visible}
        className="absolute inset-y-1 right-1 rounded-sm px-3 text-sm font-semibold text-primary hover:bg-surface2">
        {visible ? hideLabel : showLabel}
      </button>
    </div>
  );
}
