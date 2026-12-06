import { expect, test } from "@playwright/test";
import { langs, paths } from "./helpers";

test("root redirects to the browser language (English default)", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/en\/$/);
});

test.describe("Spanish browser", () => {
  test.use({ locale: "es-EC" });
  test("root redirects to /es/", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/es\/$/);
  });
});

for (const lang of langs) {
  test(`every page in /${lang}/ loads and has one h1, main landmark and lang`, async ({ page }) => {
    for (const p of paths) {
      const res = await page.goto(`/${lang}/${p}`);
      expect(res?.status(), `${lang}/${p}`).toBe(200);
      await expect(page.locator("h1"), `${lang}/${p}`).toHaveCount(1);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("main#main")).toHaveCount(1);
    }
  });

  test(`all internal links reachable from /${lang}/ pages return 200`, async ({ page, request }) => {
    const seen = new Set<string>();
    for (const p of ["", "components/", "templates/", "docs/getting-started/"]) {
      await page.goto(`/${lang}/${p}`);
      const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => (a as HTMLAnchorElement).href));
      for (const h of hrefs) {
        const u = new URL(h);
        if (u.origin !== new URL(page.url()).origin || u.hash && u.pathname === new URL(page.url()).pathname) continue;
        seen.add(u.pathname);
      }
    }
    expect(seen.size).toBeGreaterThan(10);
    for (const path of seen) { const r = await request.get(path); expect(r.status(), path).toBe(200); }
  });
}

test("unknown route returns the 404 page", async ({ page }) => {
  const res = await page.goto("/en/does-not-exist/");
  expect(res?.status()).toBe(404);
});

test("language switch keeps the current page", async ({ page }) => {
  await page.goto("/en/design-system/");
  await page.getByTestId("lang-switch").click();
  await expect(page).toHaveURL(/\/es\/design-system\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Sistema de diseño");
});

test("theme toggle switches, persists across reload and is announced", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en/");
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "light");
  const btn = page.getByTestId("theme-toggle");
  await expect(btn).toHaveAttribute("aria-pressed", "false");
  await btn.click();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(btn).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "dark");
});

test("system dark preference is respected on first visit", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/en/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
