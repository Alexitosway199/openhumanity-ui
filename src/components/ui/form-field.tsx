import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { label: string; hint?: string; error?: string; required?: boolean; children: (p: { id: string; describedBy?: string; invalid: boolean }) => ReactNode; className?: string };

/** Associates a label, hint and error message with a control (WCAG 1.3.1, 3.3.1, 3.3.2). */
export function FormField({ label, hint, error, required, children, className }: Props) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedBy = [hintId, errId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("grid gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}{required && <span aria-hidden className="text-danger"> *</span>}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {hint && <p id={hintId} className="text-sm text-muted">{hint}</p>}
      {error && <p id={errId} role="alert" className="text-sm font-medium text-danger">{error}</p>}
    </div>
  );
}
