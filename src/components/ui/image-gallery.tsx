"use client";
import { useState } from "react";
import { Dialog } from "./dialog";

export type GalleryItem = { src: string; alt: string; caption?: string };
export function ImageGallery({ items, label, closeLabel = "Close" }: { items: GalleryItem[]; label: string; closeLabel?: string }) {
  const [sel, setSel] = useState<number | null>(null);
  const cur = sel === null ? null : items[sel];
  return (
    <>
      <ul aria-label={label} className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {items.map((it, i) => (
          <li key={it.src}>
            <button type="button" onClick={() => setSel(i)} className="group block w-full overflow-hidden rounded-lg border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.src} alt={it.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
            </button>
          </li>
        ))}
      </ul>
      <Dialog open={cur !== null} onClose={() => setSel(null)} title={cur?.caption ?? cur?.alt ?? ""} footer={<button type="button" onClick={() => setSel(null)} className="rounded-md border border-line px-4 py-2 font-semibold">{closeLabel}</button>}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {cur && <img src={cur.src} alt={cur.alt} className="w-full rounded-md" />}
      </Dialog>
    </>
  );
}
