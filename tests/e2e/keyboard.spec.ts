import { expect, test } from "@playwright/test";
import { go } from "./helpers";

// Safari/WebKit does not Tab to links and buttons unless the OS "full keyboard access" option is on; Option+Tab is the Safari convention.
test("skip link is first tab stop and moves focus to main", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "WebKit Tab order excludes links by default");
  await go(page, "/en/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main#main")).toBeFocused();
});

test("focus is visible on interactive elements", async ({ page }) => {
  await go(page, "/en/components/");
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press("Tab");
    const ok = await page.evaluate(() => { const e = document.activeElement as HTMLElement; const s = getComputedStyle(e); return s.outlineStyle !== "none" && parseFloat(s.outlineWidth) >= 2; });
    expect(ok).toBe(true);
  }
});

test("tabs component supports arrows, Home and End", async ({ page }) => {
  await go(page, "/en/components/#tabs");
  const box = page.getByTestId("preview-tabs");
  const tabs = box.getByRole("tab");
  await tabs.first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Home");
  await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
});

test("modal dialog opens, traps focus and closes with Escape returning focus", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "WebKit Tab order excludes buttons by default");
  await go(page, "/en/components/#dialog");
  const box = page.getByTestId("preview-dialog");
  const open = box.getByRole("button", { name: "Open dialog" });
  await open.focus();
  await page.keyboard.press("Enter");
  const dlg = page.getByRole("dialog", { name: "Accessible dialog" });
  await expect(dlg).toBeVisible();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(dlg.locator(":focus")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(dlg).toBeHidden();
  await expect(open).toBeFocused();
});

test("command menu opens with Ctrl+K, filters, navigates with arrows and closes with Escape", async ({ page }) => {
  await go(page, "/en/components/#command-menu");
  await page.keyboard.press("Control+k");
  const input = page.getByRole("combobox", { name: "Command menu" });
  await expect(input).toBeVisible();
  const opts = page.getByRole("listbox", { name: "Command menu" }).getByRole("option");
  await expect(opts).toHaveCount(3);
  await input.fill("sett");
  await expect(opts).toHaveCount(1);
  await input.fill("");
  await page.keyboard.press("ArrowDown");
  await expect(opts.nth(1)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Escape");
  await expect(input).toBeHidden();
});

test("mobile menu toggles with aria-expanded", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await go(page, "/en/");
  const btn = page.getByRole("button", { name: "Menu" });
  await expect(btn).toHaveAttribute("aria-expanded", "false");
  await btn.click();
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#site-menu").getByRole("link", { name: "Components" })).toBeVisible();
});

test("reduced motion collapses animation durations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await go(page, "/en/design-system/");
  const d = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--oh-dur").trim());
  expect(d).toMatch(/^0(ms|s)$/);
});
