import { expect, test } from "@playwright/test";
import { go } from "./helpers";

test.describe("component previews", () => {
  test("data table: search filters, sort toggles, pagination works", async ({ page }) => {
    await go(page, "/en/components/#data-table");
    const box = page.getByTestId("preview-data-table");
    await expect(box.getByRole("row")).toHaveCount(5); // header + 4 (page size)
    await box.getByRole("button", { name: "Hours" }).click();
    await expect(box.getByRole("columnheader", { name: /Hours/ })).toHaveAttribute("aria-sort", "ascending");
    await box.getByRole("searchbox").fill("quito");
    await expect(box.getByRole("row")).toHaveCount(3);
    await box.getByRole("searchbox").fill("zzz");
    await expect(box.getByText("No results")).toBeVisible();
    await box.getByRole("button", { name: "Clear search" }).click();
    await box.getByRole("button", { name: "›" }).click();
    await expect(box.getByText("2 / 2")).toBeVisible();
  });

  test("form field shows linked error text", async ({ page }) => {
    await go(page, "/en/components/#form-field");
    const box = page.getByTestId("preview-form-field");
    const name = box.getByLabel(/Name/);
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(box.getByRole("alert")).toHaveText("Name is required.");
  });

  test("password toggle, switch, multi-select, radio and file validation", async ({ page }) => {
    await go(page, "/en/components/");
    const pw = page.getByTestId("preview-password-input");
    await pw.getByRole("button", { name: "Show password" }).click();
    await expect(pw.locator("input")).toHaveAttribute("type", "text");
    const sw = page.getByTestId("preview-switch").getByRole("switch");
    await expect(sw).toHaveAttribute("aria-checked", "true");
    await sw.click();
    await expect(sw).toHaveAttribute("aria-checked", "false");
    const ms = page.getByTestId("preview-multi-select");
    await ms.getByText("Health").click();
    await expect(ms.getByText("2 / 3")).toBeVisible();
    await page.getByTestId("preview-radio-group").getByLabel("Weekly").check();
    await expect(page.getByTestId("preview-radio-group").getByLabel("Weekly")).toBeChecked();
    const big = Buffer.alloc(6 * 1024 * 1024);
    await page.getByTestId("preview-file-upload").locator("input[type=file]").setInputFiles({ name: "big.bin", mimeType: "application/octet-stream", buffer: big });
    await expect(page.getByTestId("preview-file-upload").getByRole("alert")).toContainText("big.bin");
  });

  test("confirm dialog, toast, notifications and pagination", async ({ page }) => {
    await go(page, "/en/components/");
    await page.getByTestId("preview-confirm-dialog").getByRole("button", { name: "Delete record" }).click();
    await expect(page.getByRole("dialog", { name: "Delete this record?" })).toBeVisible();
    await page.getByRole("button", { name: "Cancel" }).click();
    await page.getByTestId("preview-toast").getByRole("button", { name: "Show toast" }).click();
    await expect(page.getByRole("status").filter({ hasText: "Saved (demo message)" })).toBeVisible();
    const n = page.getByTestId("preview-notification-list");
    await n.getByRole("button", { name: "Mark as read" }).click();
    await expect(n.getByRole("button", { name: "Mark as read" })).toHaveCount(0);
    const pg = page.getByTestId("preview-pagination");
    await pg.getByRole("button", { name: "Next" }).click();
    await expect(pg.getByRole("button", { name: "4" })).toHaveAttribute("aria-current", "page");
  });

  test("contact form validates and then confirms", async ({ page }) => {
    await go(page, "/en/components/#contact-form");
    const f = page.getByTestId("preview-contact-form");
    await f.getByRole("button", { name: "Send" }).click();
    await expect(f.getByRole("alert")).toHaveCount(3);
    await expect(f.getByLabel(/Name/)).toBeFocused();
    await f.getByLabel(/Name/).fill("Ada");
    await f.getByLabel(/Email/).fill("bad");
    await f.getByLabel(/Message/).fill("Hi");
    await f.getByRole("button", { name: "Send" }).click();
    await expect(f.getByRole("alert")).toHaveText("Enter a valid email.");
    await f.getByLabel(/Email/).fill("ada@example.org");
    await f.getByRole("button", { name: "Send" }).click();
    await expect(f.getByText(/nothing was sent/)).toBeVisible();
  });
});

test.describe("templates", () => {
  test("humanitarian site: volunteer and donation demos, no real payment", async ({ page }) => {
    await go(page, "/en/templates/humanitarian-site/");
    await expect(page.getByRole("note")).toContainText("Demonstration");
    await page.getByRole("button", { name: "Sign me up" }).isDisabled();
    await page.getByText("Health", { exact: true }).click();
    await page.getByRole("button", { name: "Sign me up" }).click();
    await expect(page.getByText(/1 area\(s\) noted/)).toBeVisible();
    await page.locator("label", { hasText: "$50" }).click();
    await page.getByRole("button", { name: /Donate/ }).click();
    await expect(page.getByText(/Thank you! .*simulated/)).toBeVisible();
    await expect(page.getByText(/no payment is processed/i)).toBeVisible();
  });

  test("dashboard: search, filters and reset update results", async ({ page }) => {
    await go(page, "/en/templates/admin-dashboard/");
    const status = page.getByRole("status").filter({ hasText: /results/ });
    await expect(status).toHaveText("14 results");
    await page.getByLabel("Region").selectOption("Quito");
    await expect(status).not.toHaveText("14 results");
    await page.getByRole("searchbox", { name: "Search requests" }).fill("zzzz");
    await expect(status).toHaveText("0 results");
    await expect(page.getByText("No requests match.")).toBeVisible();
    await page.getByRole("button", { name: "Reset filters" }).click();
    await expect(status).toHaveText("14 results");
    await page.getByRole("button", { name: "Export (demo)" }).click();
    await expect(page.getByText("Export simulated (demo)")).toBeVisible();
  });

  test("inventory: validation errors, add, adjust, low-stock alert, remove with confirmation", async ({ page }) => {
    await go(page, "/en/templates/inventory/");
    await expect(page.getByText(/2 item\(s\) are below the minimum/)).toBeVisible();
    await page.getByRole("button", { name: "Add item" }).click();
    await expect(page.locator("form [role=alert]")).toHaveCount(3);
    await expect(page.getByLabel(/^Name/)).toBeFocused();
    await page.getByLabel(/^Name/).fill("Lantern");
    await page.locator("input[name=category]").fill("Shelter");
    await page.locator("input[name=stock]").fill("-2");
    await page.getByRole("button", { name: "Add item" }).click();
    await expect(page.locator("form [role=alert]")).toHaveText("Stock must be a whole number ≥ 0.");
    await page.locator("input[name=stock]").fill("3");
    await page.getByRole("button", { name: "Add item" }).click();
    await expect(page.getByText("Item added.")).toBeVisible();
    await expect(page.getByText(/3 item\(s\) are below/)).toBeVisible();
    await page.getByRole("button", { name: "Add one: Lantern" }).click();
    await expect(page.getByRole("row", { name: /Lantern/ })).toContainText("4");
    await page.getByRole("button", { name: "Remove: Lantern" }).click();
    await page.getByRole("dialog").getByRole("button", { name: "Remove" }).click();
    await expect(page.getByRole("row", { name: /Lantern/ })).toHaveCount(0);
    await page.getByLabel("Low stock only").check();
    await expect(page.getByRole("row", { name: /Rice/ })).toHaveCount(0);
  });

  test("volunteers: filters, shifts toggle and hours log validation", async ({ page }) => {
    await go(page, "/en/templates/volunteers/");
    await page.getByLabel("Area").selectOption("Health");
    await expect(page.getByRole("row")).toHaveCount(3);
    await page.getByRole("switch", { name: "Available only" }).click();
    await expect(page.getByText("No results")).toBeVisible();
    await page.getByRole("tab", { name: "Shifts" }).click();
    const sign = page.getByRole("button", { name: "Sign up" }).first();
    await sign.click();
    await expect(page.getByText("Signed up")).toBeVisible();
    await page.getByRole("tab", { name: "Log hours" }).click();
    await page.getByRole("button", { name: "Log hours" }).last().click();
    await expect(page.locator("form [role=alert]")).toHaveCount(2);
    await page.locator("select[name=v]").selectOption("Lucas Vera");
    await page.locator("input[name=h]").fill("3");
    await page.getByRole("button", { name: "Log hours" }).last().click();
    await expect(page.getByText("3 h logged for Lucas Vera (demo).")).toBeVisible();
  });
});
