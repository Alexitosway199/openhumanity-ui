import fs from "node:fs";
import path from "node:path";
import raw from "../../registry/components.json";
import type { Locale } from "./i18n";

export type Category = "forms" | "navigation" | "data" | "feedback" | "sections" | "interactive";
export type Entry = { name: string; category: Category; files: string[]; requires: string[]; title: Record<Locale, string>; description: Record<Locale, string>; a11y: Record<Locale, string> };
export const components = raw.components as Entry[];
export const categories: Category[] = ["forms", "navigation", "data", "feedback", "sections", "interactive"];
export const sourceOf = (e: Entry) => fs.readFileSync(path.join(process.cwd(), "src", e.files[0]), "utf8");
