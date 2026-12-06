"use client";
import { useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Props = { label: string; hint?: string; accept?: string; maxSizeMB?: number; onFiles?: (files: File[]) => void };

/** Drop zone backed by a real file input, so keyboard and screen readers keep working. */
export function FileUpload({ label, hint, accept, maxSizeMB = 5, onFiles }: Props) {
  const id = useId();
  const ref = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);
  const take = (list: FileList | null) => {
    const arr = Array.from(list ?? []);
    const big = arr.find((f) => f.size > maxSizeMB * 1024 * 1024);
    if (big) { setError(`${big.name} > ${maxSizeMB} MB`); return; }
    setError(""); setFiles(arr); onFiles?.(arr);
  };
  return (
    <div className="grid gap-2">
      <label htmlFor={id} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files); }}
        className={cn("grid cursor-pointer gap-1 rounded-lg border-2 border-dashed p-8 text-center transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-primary", over ? "border-primary bg-surface2" : "border-line bg-surface")}>
        <span className="font-semibold">{label}</span>
        {hint && <span className="text-sm text-muted">{hint}</span>}
        <input ref={ref} id={id} type="file" accept={accept} multiple className="sr-only" onChange={(e) => take(e.target.files)} />
      </label>
      {error && <p role="alert" className="text-sm font-medium text-danger">{error}</p>}
      {files.length > 0 && <ul className="text-sm" aria-label="Selected files">{files.map((f) => <li key={f.name}>{f.name} <span className="text-muted">({Math.ceil(f.size / 1024)} KB)</span></li>)}</ul>}
    </div>
  );
}
