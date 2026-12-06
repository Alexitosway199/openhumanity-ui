import { expect, test } from "@playwright/test";
import { paths } from "./helpers";

const widths = [360, 390, 768, 1024, 1440, 1920];
for (const w of widths) {
  test(`no horizontal overflow at ${w}px on every page`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: w < 800 ? 800 : 900 });
    const bad: string[] = [];
    for (const p of paths) {
      await page.goto(`/en/${p}`);
      const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (o > 0) bad.push(`${p || "home"}: +${o}px`);
    }
    expect(bad, bad.join("\n")).toEqual([]);
  });
}

test("no console errors on any page", async ({ page }) => {
  test.setTimeout(180_000);
  const errs: string[] = [];
  // WebKit reports a prefetch aborted by an immediate navigation as an "access control" error; the server answers 200 for these files.
  const abortedPrefetch = /^Fetch API cannot load .*__next\..*\.txt/;
  page.on("console", (m) => { if (m.type() === "error" && !abortedPrefetch.test(m.text())) errs.push(m.text()); });
  page.on("response", (r) => { if (r.status() >= 400) errs.push(`${r.status()} ${r.url()}`); });
  page.on("pageerror", (e) => errs.push(String(e)));
  for (const lang of ["en", "es"]) for (const p of paths) { await page.goto(`/${lang}/${p}`); await page.waitForLoadState("networkidle"); }
  expect(errs).toEqual([]);
});
