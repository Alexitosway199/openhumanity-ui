"use client";
import { useState } from "react";
import { Button } from "./button";
import { cn } from "@/lib/cn";

/** DEMONSTRATION ONLY. No payment is processed and no data is collected or sent anywhere. */
export function DonationDemo({ legend, amounts, currency = "USD", cta, note, thanks }: { legend: string; amounts: number[]; currency?: string; cta: string; note: string; thanks: (amount: string) => string }) {
  const [amt, setAmt] = useState(amounts[1] ?? amounts[0]);
  const [done, setDone] = useState(false);
  const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 });
  return (
    <form className="grid max-w-md gap-4 rounded-lg border border-line bg-surface p-6" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <fieldset><legend className="mb-2 font-semibold">{legend}</legend>
        <div className="grid grid-cols-3 gap-2">{amounts.map((a) => (
          <label key={a} className={cn("grid min-h-12 cursor-pointer place-items-center rounded-md border font-semibold transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-primary", a === amt ? "border-primary bg-primary text-primary-ink" : "border-line hover:bg-surface2")}>
            <input type="radio" name="amt" className="sr-only" checked={a === amt} onChange={() => { setAmt(a); setDone(false); }} />{fmt.format(a)}
          </label>))}</div>
      </fieldset>
      <Button type="submit">{cta} {fmt.format(amt)}</Button>
      <p className="text-sm text-muted">{note}</p>
      <p role="status" aria-live="polite" className="font-semibold text-success">{done ? thanks(fmt.format(amt)) : ""}</p>
    </form>
  );
}
