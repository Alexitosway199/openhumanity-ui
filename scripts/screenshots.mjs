// Captures real screenshots of the built site (run `pnpm build` first). Output: docs/screenshots/
import { chromium } from "@playwright/test";
import http from "node:http";
import { spawn } from "node:child_process";
const port = 4190;
const srv = spawn("node", ["scripts/serve-out.mjs", String(port)], { stdio: "ignore" });
await new Promise((r) => setTimeout(r, 1200));
const b = await chromium.launch();
const shots = [
  ["home-light-desktop", "/en/", "light", 1440, 900, false],
  ["home-dark-desktop", "/en/", "dark", 1440, 900, false],
  ["home-es-mobile", "/es/", "light", 390, 844, false],
  ["components-light", "/en/components/", "light", 1440, 900, false],
  ["design-system-dark", "/en/design-system/", "dark", 1440, 900, false],
  ["template-dashboard", "/en/templates/admin-dashboard/", "light", 1440, 900, false],
  ["template-inventory-dark", "/en/templates/inventory/", "dark", 1440, 900, false],
  ["template-humanitarian-tablet", "/en/templates/humanitarian-site/", "light", 768, 1024, false],
];
for (const [name, path, theme, w, h, full] of shots) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: theme, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  await p.addInitScript((t) => localStorage.setItem("oh-theme", t), theme);
  await p.goto(`http://127.0.0.1:${port}${path}`);
  await p.waitForLoadState("networkidle");
  await p.screenshot({ path: `docs/screenshots/${name}.png`, fullPage: full });
  await ctx.close();
}
await b.close(); srv.kill();
console.log("done");
