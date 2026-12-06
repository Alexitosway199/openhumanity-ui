"use client";
import type { ComponentType } from "react";
import Admin from "@/templates/admin-dashboard";
import Humanitarian from "@/templates/humanitarian-site";
import Inventory from "@/templates/inventory";
import Volunteers from "@/templates/volunteers";
import type { Locale } from "@/lib/i18n";

const map: Record<string, ComponentType<{ lang: Locale }>> = {
  "admin-dashboard": Admin,
  "humanitarian-site": Humanitarian,
  inventory: Inventory,
  volunteers: Volunteers,
};
export function TemplateHost({ slug, lang }: { slug: string; lang: Locale }) {
  const C = map[slug];
  return C ? <C lang={lang} /> : null;
}
