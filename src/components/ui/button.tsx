import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
};

const variants = {
  primary: "bg-primary text-primary-ink hover:brightness-110",
  secondary: "bg-surface text-ink border border-line hover:bg-surface2",
  ghost: "text-ink hover:bg-surface2",
  danger: "bg-danger text-danger-ink hover:brightness-110",
} as const;
const sizes = { sm: "h-9 px-3 text-sm", md: "h-11 px-5 text-base", lg: "h-13 px-7 text-lg" } as const;

export function Button({ variant = "primary", size = "md", loading, className, children, disabled, ...rest }: ButtonProps) {
  return (
    <button
      {...rest}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md font-semibold select-none",
        "transition-[transform,background-color,filter] duration-150 ease-out active:scale-[0.97]",
        "disabled:opacity-60 disabled:pointer-events-none",
        variants[variant], sizes[size], className,
      )}
    >
      {loading && <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />}
      {children}
    </button>
  );
}
