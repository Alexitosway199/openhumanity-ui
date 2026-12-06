"use client";
import { useEffect, useRef, useState } from "react";

/** Counts up once when scrolled into view. Shows the final value immediately under reduced motion. */
export function AnimatedCounter({ to, duration = 1200, prefix = "", suffix = "", label }: { to: number; duration?: number; prefix?: string; suffix?: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(to); return; }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => { const p = Math.min(1, (t - t0) / duration); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el); return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);
  return (
    <div>
      <p className="font-display text-5xl font-bold tabular-nums"><span ref={ref} aria-hidden>{prefix}{n.toLocaleString("en-US")}{suffix}</span><span className="sr-only">{prefix}{to.toLocaleString("en-US")}{suffix}</span></p>
      <p className="text-muted">{label}</p>
    </div>
  );
}
