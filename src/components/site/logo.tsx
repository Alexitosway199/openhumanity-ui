/** OpenHumanity mark: an open circle (door, hand, welcome) with a saffron point where it opens. */
export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden focusable="false">
      <path d="M26.2 9.5A12 12 0 1 0 28 16" fill="none" stroke="var(--oh-primary)" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="26.6" cy="10.4" r="3" fill="var(--oh-accent)" />
    </svg>
  );
}
export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Logo />
      <span className="font-display text-xl font-bold tracking-tight">OpenHumanity <span className="font-sans text-xs font-extrabold tracking-widest text-primary">UI</span></span>
    </span>
  );
}
