import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

export const langs = ["en", "es"] as const;
export const paths = [
  "", "components/", "design-system/", "templates/",
  "templates/humanitarian-site/", "templates/admin-dashboard/", "templates/inventory/", "templates/volunteers/",
  "docs/getting-started/", "docs/accessibility/", "docs/contributing/", "docs/changelog/", "docs/roadmap/",
];
export async function go(page: Page, path: string) {
  await page.goto(path);
  await page.waitForLoadState("networkidle");
}
export async function setTheme(page: Page, theme: "light" | "dark") {
  await page.addInitScript((t) => { try { localStorage.setItem("oh-theme", t); } catch {} }, theme);
}
export async function expectNoAxeViolations(page: Page) {
  await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important}" });
  // let style/layout settle (WebKit under CI load can report stale computed colors right after theme changes)
  await page.evaluate(() => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))));
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  const msg = r.violations.map((v) => `${v.id} [${v.impact}] ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`).join("\n");
  expect(r.violations, msg).toEqual([]);
}
