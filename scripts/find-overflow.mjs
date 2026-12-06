// Dev helper: lists elements that stick out of the viewport (outside scroll containers).
import { chromium } from "@playwright/test";
const [, , url, width = "360"] = process.argv;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: Number(width), height: 800 } });
await p.goto(url, { waitUntil: "networkidle" });
const r = await p.evaluate(() => {
  const vw = document.documentElement.clientWidth;
  const inScroll = (e) => { for (let n = e.parentElement; n; n = n.parentElement) { const o = getComputedStyle(n).overflowX; if (o === "auto" || o === "scroll" || o === "hidden") return true; } return false; };
  return [...document.querySelectorAll("body *")].filter((e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.right > vw + 0.5 && !inScroll(e); }).slice(0, 8).map((e) => `${e.tagName.toLowerCase()}${e.className ? "." + String(e.className).split(" ").slice(0, 3).join(".") : ""} right=${Math.round(e.getBoundingClientRect().right)} w=${Math.round(e.getBoundingClientRect().width)}`);
});
console.log(url, "vw", width, "\n" + r.join("\n"));
await b.close();
