import { test } from "@playwright/test";
import { expectNoAxeViolations, langs, paths, setTheme } from "./helpers";

for (const theme of ["light", "dark"] as const) {
  for (const lang of langs) {
    for (const p of paths) {
      test(`axe · ${theme} · /${lang}/${p}`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: "reduce" }); // axe must not sample mid-fade frames
        await setTheme(page, theme);
        await page.goto(`/${lang}/${p}`);
        await page.waitForLoadState("networkidle");
        await expectNoAxeViolations(page);
      });
    }
  }
}
