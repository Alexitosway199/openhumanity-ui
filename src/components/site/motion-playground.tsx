"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const tokens = [["--oh-dur-fast", "120ms", "hover, press"], ["--oh-dur", "200ms", "menus, toggles"], ["--oh-dur-slow", "320ms", "dialogs, drawers"]];
export function MotionPlayground({ play, reduced }: { play: string; reduced: string }) {
  const [k, setK] = useState(0);
  return (
    <div className="grid gap-4">
      <table className="w-full max-w-xl text-left"><caption className="sr-only">Motion tokens</caption><thead><tr><th scope="col" className="py-2">Token</th><th scope="col">Value</th><th scope="col">Use</th></tr></thead><tbody>{tokens.map(([a, b, c]) => <tr key={a} className="border-t border-line"><td className="py-2 font-mono text-sm">{a}</td><td>{b}</td><td className="text-muted">{c}</td></tr>)}</tbody></table>
      <p className="text-sm">Easing: <code className="font-mono">cubic-bezier(0.23, 1, 0.32, 1)</code> (ease-out)</p>
      <div className="flex items-center gap-4"><Button onClick={() => setK((n) => n + 1)}>{play}</Button><div key={k} className="oh-fade-up size-12 rounded-md bg-accent" aria-hidden /></div>
      <p className="text-sm text-muted">{reduced}</p>
    </div>
  );
}
