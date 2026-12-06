"use client";
import { useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { SearchField } from "@/components/ui/search-field";
import { Switch } from "@/components/ui/switch";
import { Tabs } from "@/components/ui/tabs";
import { AnimatedCounter } from "@/components/ui/animated-counter";

export function HomeLive() {
  const [q, setQ] = useState("");
  const [on, setOn] = useState(true);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="grid content-start gap-4 rounded-lg border border-line bg-surface p-6">
        <SearchField label="Search" placeholder="Search…" value={q} onValueChange={setQ} />
        <Switch label="Email updates" checked={on} onChange={setOn} />
        <div className="flex gap-2"><Button>Primary</Button><Button variant="secondary">Secondary</Button></div>
        <Alert kind="success" title="Accessible by default">Labels, focus and live regions included.</Alert>
      </div>
      <div className="grid content-start gap-6 rounded-lg border border-line bg-surface p-6">
        <Tabs label="Demo tabs" tabs={[{ id: "a", label: "Impact", content: <AnimatedCounter to={12840} suffix="+" label="meals shared (sample figure)" /> }, { id: "b", label: "Keyboard", content: <p>Use ← → Home End to move between tabs.</p> }]} />
      </div>
    </div>
  );
}
