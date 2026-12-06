import type { ReactNode } from "react";

/** Editorial hero: large serif headline, one primary call to action, optional aside. */
export function Hero({ eyebrow, title, lead, actions, aside, as: Tag = "h1" }: { eyebrow?: string; title: string; lead: string; actions?: ReactNode; aside?: ReactNode; as?: "h1" | "h2" | "h3" }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
      <div>
        {eyebrow && <p className="mb-4 text-sm font-bold uppercase tracking-widest text-primary">{eyebrow}</p>}
        <Tag className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance md:text-6xl">{title}</Tag>
        <p className="mt-5 max-w-xl text-lg text-muted">{lead}</p>
        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
      </div>
      {aside && <div>{aside}</div>}
    </section>
  );
}
