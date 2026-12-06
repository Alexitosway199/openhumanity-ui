import { cn } from "@/lib/cn";
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("rounded-md bg-[linear-gradient(90deg,var(--oh-surface-2)_25%,var(--oh-line)_37%,var(--oh-surface-2)_63%)] bg-[length:200%_100%] motion-safe:animate-[oh-shimmer_1.4s_linear_infinite]", className)} />;
}
export function SkeletonCard({ label = "Loading" }: { label?: string }) {
  return <div role="status" aria-label={label} className="grid gap-3 rounded-lg border border-line bg-surface p-5"><Skeleton className="h-5 w-1/3" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /></div>;
}
