"use client";
import { useState } from "react";
import { Button } from "./button";
import { FormField } from "./form-field";
import { Input } from "./input";
import { fieldClass } from "./input";

type Labels = { name: string; email: string; message: string; send: string; required: string; invalidEmail: string; sent: string };
/** Validates on submit, moves focus to the first invalid field and announces success. Demo: sends nothing. */
export function ContactForm({ labels, onSubmit }: { labels: Labels; onSubmit?: (v: { name: string; email: string; message: string }) => void }) {
  const [err, setErr] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  return (
    <form noValidate className="grid max-w-xl gap-4" onSubmit={(e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      const v = { name: String(f.get("name") ?? "").trim(), email: String(f.get("email") ?? "").trim(), message: String(f.get("message") ?? "").trim() };
      const next: Record<string, string> = {};
      if (!v.name) next.name = labels.required;
      if (!v.email) next.email = labels.required; else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) next.email = labels.invalidEmail;
      if (!v.message) next.message = labels.required;
      setErr(next); setDone(false);
      const first = Object.keys(next)[0];
      if (first) { (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus(); return; }
      onSubmit?.(v); setDone(true); e.currentTarget.reset();
    }}>
      <FormField label={labels.name} required error={err.name}>{(p) => <Input name="name" id={p.id} aria-describedby={p.describedBy} aria-invalid={p.invalid} autoComplete="name" />}</FormField>
      <FormField label={labels.email} required error={err.email}>{(p) => <Input name="email" id={p.id} type="email" aria-describedby={p.describedBy} aria-invalid={p.invalid} autoComplete="email" />}</FormField>
      <FormField label={labels.message} required error={err.message}>{(p) => <textarea name="message" id={p.id} rows={4} aria-describedby={p.describedBy} aria-invalid={p.invalid} className={`${fieldClass} h-auto py-2`} />}</FormField>
      <Button type="submit">{labels.send}</Button>
      <p role="status" aria-live="polite" className="font-semibold text-success">{done ? labels.sent : ""}</p>
    </form>
  );
}
