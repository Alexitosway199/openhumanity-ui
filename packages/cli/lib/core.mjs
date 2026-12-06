import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

/** Where the component sources live: env override, else the repository this CLI sits in. */
export function sourceRoot() {
  const root = process.env.OPENHUMANITY_SOURCE ? path.resolve(process.env.OPENHUMANITY_SOURCE) : path.resolve(here, "../../..");
  if (!fs.existsSync(path.join(root, "registry", "components.json"))) {
    throw new CliError(`Component sources not found at ${root}. Run the CLI from a clone of the repository or set OPENHUMANITY_SOURCE.`);
  }
  return root;
}
export class CliError extends Error {}

export function loadRegistry(root = sourceRoot()) {
  return JSON.parse(fs.readFileSync(path.join(root, "registry", "components.json"), "utf8"));
}

/** Resolve a component and its (transitive) requirements, dependencies first. */
export function resolveComponents(registry, names) {
  const byName = new Map(registry.components.map((c) => [c.name, c]));
  const out = [];
  const seen = new Set();
  const visit = (n, from) => {
    if (seen.has(n)) return;
    const c = byName.get(n);
    if (!c) throw new CliError(unknownMessage(registry, n));
    seen.add(n);
    for (const r of c.requires) visit(r, n);
    out.push(c);
  };
  for (const n of names) visit(n);
  return out;
}

function unknownMessage(registry, n) {
  const near = registry.components.map((c) => c.name).filter((x) => x.includes(n) || n.includes(x) || lev(x, n) <= 3).slice(0, 4);
  return `Unknown component "${n}".` + (near.length ? ` Did you mean: ${near.join(", ")}?` : " Run \"openhumanity list\" to see all components.");
}
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

export function readJson(file) {
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return null; }
}
/** Remove line and block comments and trailing commas from JSONC, respecting string literals. */
export function stripJsonc(src) {
  let out = "", i = 0, str = false;
  while (i < src.length) {
    const ch = src[i], nx = src[i + 1];
    if (str) { out += ch; if (ch === "\\") { out += nx ?? ""; i += 2; continue; } if (ch === '"') str = false; i++; continue; }
    if (ch === '"') { str = true; out += ch; i++; continue; }
    if (ch === "/" && nx === "/") { while (i < src.length && src[i] !== "\n") i++; continue; }
    if (ch === "/" && nx === "*") { i += 2; while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) i++; i += 2; continue; }
    out += ch; i++;
  }
  return out.replace(/,(\s*[}\]])/g, "$1");
}
export function readTsconfig(file) {
  try { return JSON.parse(stripJsonc(fs.readFileSync(file, "utf8"))); } catch { return null; }
}
const major = (v) => { const m = String(v ?? "").match(/\d+/); return m ? Number(m[0]) : 0; };

/** Inspect the destination project. Returns checks (ok/warn/fail) plus the base dir for source files. */
export function inspectProject(cwd) {
  const checks = [];
  const add = (level, label, detail = "") => checks.push({ level, label, detail });
  const nodeMajor = major(process.versions.node);
  add(nodeMajor >= 20 ? "ok" : "fail", "Node.js >= 20", `found ${process.versions.node}`);
  const pkg = readJson(path.join(cwd, "package.json"));
  if (!pkg) { add("fail", "package.json", `not found in ${cwd}`); return { checks, base: cwd, pkg: null }; }
  add("ok", "package.json", pkg.name ?? "");
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  add(major(deps.react) >= 19 ? "ok" : "fail", "React 19+", deps.react ? `found ${deps.react}` : "react is not a dependency");
  add(major(deps.tailwindcss) >= 4 ? "ok" : "fail", "Tailwind CSS 4+", deps.tailwindcss ? `found ${deps.tailwindcss}` : "tailwindcss is not a dependency");
  add(deps.typescript ? "ok" : "warn", "TypeScript", deps.typescript ? `found ${deps.typescript}` : "components are .tsx files; TypeScript recommended");
  const base = fs.existsSync(path.join(cwd, "src")) ? path.join(cwd, "src") : cwd;
  const ts = readTsconfig(path.join(cwd, "tsconfig.json"));
  const paths = ts?.compilerOptions?.paths ?? {};
  const alias = paths["@/*"];
  add(ts ? "ok" : "fail", "tsconfig.json", ts ? "" : "not found or unreadable");
  if (ts) add(alias ? "ok" : "fail", 'path alias "@/*"', alias ? `-> ${alias.join(", ")}` : 'add "paths": { "@/*": ["./src/*"] } to compilerOptions');
  return { checks, base, pkg };
}
export const hasFailures = (checks) => checks.some((c) => c.level === "fail");

/** Copy files without overwriting. Returns a report. */
export function copyFiles(files, destRoot, { force = false, dryRun = false } = {}) {
  const report = [];
  for (const f of files) {
    const dest = path.resolve(destRoot, f.dest);
    if (!dest.startsWith(path.resolve(destRoot) + path.sep)) throw new CliError(`Refusing to write outside the project: ${f.dest}`);
    const exists = fs.existsSync(dest);
    if (exists && !force) { report.push({ file: f.dest, status: "skipped (exists)" }); continue; }
    if (!dryRun) { fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.copyFileSync(f.src, dest); }
    report.push({ file: f.dest, status: dryRun ? "would write" : exists ? "overwritten" : "created" });
  }
  return report;
}
