"use client";
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type T = { id: number; text: string };
const Ctx = createContext<(text: string) => void>(() => {});
export const useToast = () => useContext(Ctx);

/** Polite live-region toasts; auto-dismiss after 5 s, dismissible by keyboard. */
export function ToastProvider({ children, dismissLabel = "Dismiss" }: { children: ReactNode; dismissLabel?: string }) {
  const [list, setList] = useState<T[]>([]);
  const push = useCallback((text: string) => {
    const id = Date.now() + Math.random();
    setList((l) => [...l, { id, text }]);
    setTimeout(() => setList((l) => l.filter((t) => t.id !== id)), 5000);
  }, []);
  return (
    <Ctx.Provider value={push}>
      {children}
      <div role="status" aria-live="polite" className="fixed bottom-4 right-4 z-50 grid max-w-sm gap-2">
        {list.map((t) => (
          <div key={t.id} className="oh-pop flex items-center gap-3 rounded-md border border-line bg-ink px-4 py-3 text-bg shadow-2">
            <span className="flex-1">{t.text}</span>
            <button type="button" onClick={() => setList((l) => l.filter((x) => x.id !== t.id))} className="rounded-sm px-2 py-1 font-semibold underline">{dismissLabel}</button>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
