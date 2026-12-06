// Static hosts (GitHub Pages) request segment prefetch files as `__next.$d$lang.__PAGE__.txt`,
// while the export writes `__next.$d$lang/__PAGE__.txt`. Mirror each file to the dotted name.
import fs from "node:fs";
import path from "node:path";
const root = path.resolve("out");
let n = 0;
function files(d, base = "") {
  return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(d, e.name), `${base}${e.name}.`) : [[path.join(d, e.name), `${base}${e.name}`]]));
}
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const p = path.join(d, e.name);
    if (e.name.startsWith("__next.")) {
      for (const [src, rel] of files(p)) { fs.copyFileSync(src, path.join(d, `${e.name}.${rel}`)); n++; }
    } else walk(p);
  }
})(root);
console.log(`fix-rsc-paths: mirrored ${n} segment file(s)`);
