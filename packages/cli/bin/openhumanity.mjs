#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { CliError, copyFiles, hasFailures, inspectProject, loadRegistry, resolveComponents, sourceRoot } from "../lib/core.mjs";

const VERSION = "0.1.0";
const icon = { ok: "✓", warn: "!", fail: "✗" };

function parse(argv) {
  const flags = { cwd: process.cwd(), force: false, dryRun: false };
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--force") flags.force = true;
    else if (a === "--dry-run") flags.dryRun = true;
    else if (a === "--cwd") flags.cwd = path.resolve(argv[++i] ?? "");
    else if (a === "-h" || a === "--help") flags.help = true;
    else if (a === "-v" || a === "--version") flags.version = true;
    else if (a.startsWith("--")) throw new CliError(`Unknown option ${a}`);
    else rest.push(a);
  }
  return { flags, rest };
}

const help = `openhumanity ${VERSION}: install OpenHumanity UI components into your project

Usage
  openhumanity init [--cwd <dir>] [--force] [--dry-run]
  openhumanity list
  openhumanity add <component...> [--cwd <dir>] [--force] [--dry-run]
  openhumanity doctor [--cwd <dir>]

Options
  --cwd <dir>   destination project (default: current directory)
  --force       overwrite existing files (default: skip them)
  --dry-run     show what would be written without writing
`;

function printChecks(checks, log = console.log) {
  for (const c of checks) log(`  ${icon[c.level]} ${c.label}${c.detail ? ` — ${c.detail}` : ""}`);
}
function printReport(report) {
  for (const r of report) console.log(`  ${r.status.startsWith("skipped") ? "-" : "+"} ${r.file}  (${r.status})`);
}
function requireProject(cwd) {
  const { checks, base } = inspectProject(cwd);
  if (hasFailures(checks)) {
    console.error("This directory is not ready for OpenHumanity UI:");
    printChecks(checks, console.error);
    console.error('\nFix the items marked ✗, then retry. "openhumanity doctor" shows them again.');
    process.exit(1);
  }
  return base;
}

function cmdList() {
  const reg = loadRegistry();
  const cats = [...new Set(reg.components.map((c) => c.category))];
  for (const cat of cats) {
    console.log(`\n${cat.toUpperCase()}`);
    for (const c of reg.components.filter((x) => x.category === cat)) console.log(`  ${c.name.padEnd(20)} ${c.description.en}`);
  }
  console.log(`\n${reg.components.length} components. Add one with: openhumanity add <name>`);
}

function cmdInit({ cwd, force, dryRun }) {
  const base = requireProject(cwd);
  const root = sourceRoot();
  const files = [
    { src: path.join(root, "src/lib/cn.ts"), dest: path.relative(cwd, path.join(base, "lib/cn.ts")) },
    { src: path.join(root, "src/styles/tokens.css"), dest: path.relative(cwd, path.join(base, "styles/openhumanity-tokens.css")) },
  ];
  console.log(`Initializing OpenHumanity UI in ${cwd}${dryRun ? " (dry run)" : ""}`);
  printReport(copyFiles(files, cwd, { force, dryRun }));
  console.log(`
Next steps
  1. Import the tokens in your global CSS, after Tailwind:
       @import "tailwindcss";
       @import "./styles/openhumanity-tokens.css";
  2. Map the tokens to Tailwind colours with @theme inline (see src/app/globals.css in the repository).
  3. Add components:  openhumanity add button`);
}

function cmdAdd(names, { cwd, force, dryRun }) {
  if (names.length === 0) throw new CliError("Tell me which component to add, e.g. \"openhumanity add button\". See \"openhumanity list\".");
  const base = requireProject(cwd);
  const root = sourceRoot();
  const comps = resolveComponents(loadRegistry(root), names);
  const seen = new Set();
  const files = [];
  for (const c of comps) for (const f of c.files) {
    if (seen.has(f)) continue;
    seen.add(f);
    files.push({ src: path.join(root, "src", f), dest: path.relative(cwd, path.join(base, f)) });
  }
  const cn = path.join(base, "lib/cn.ts");
  if (!fs.existsSync(cn)) files.unshift({ src: path.join(root, "src/lib/cn.ts"), dest: path.relative(cwd, cn) });
  const extra = comps.filter((c) => !names.includes(c.name)).map((c) => c.name);
  console.log(`Adding ${names.join(", ")}${extra.length ? ` (+ required: ${extra.join(", ")})` : ""}${dryRun ? " (dry run)" : ""}`);
  const report = copyFiles(files, cwd, { force, dryRun });
  printReport(report);
  const skipped = report.filter((r) => r.status.startsWith("skipped")).length;
  if (skipped) console.log(`\n${skipped} file(s) already existed and were left untouched. Use --force to overwrite.`);
}

function cmdDoctor({ cwd }) {
  console.log(`OpenHumanity doctor — ${cwd}`);
  const { checks, base } = inspectProject(cwd);
  const tokens = path.join(base, "styles/openhumanity-tokens.css");
  const cn = path.join(base, "lib/cn.ts");
  checks.push({ level: fs.existsSync(tokens) ? "ok" : "warn", label: "design tokens installed", detail: fs.existsSync(tokens) ? path.relative(cwd, tokens) : 'run "openhumanity init"' });
  checks.push({ level: fs.existsSync(cn) ? "ok" : "warn", label: "lib/cn.ts present", detail: fs.existsSync(cn) ? "" : 'run "openhumanity init"' });
  const ui = path.join(base, "components/ui");
  const n = fs.existsSync(ui) ? fs.readdirSync(ui).filter((f) => f.endsWith(".tsx")).length : 0;
  checks.push({ level: "ok", label: "installed component files", detail: String(n) });
  printChecks(checks);
  const fail = hasFailures(checks);
  console.log(fail ? "\nProblems found." : "\nAll required checks passed.");
  if (fail) process.exit(1);
}

try {
  const { flags, rest } = parse(process.argv.slice(2));
  const [cmd, ...args] = rest;
  if (flags.version) console.log(VERSION);
  else if (flags.help || !cmd) console.log(help);
  else if (cmd === "list") cmdList();
  else if (cmd === "init") cmdInit(flags);
  else if (cmd === "add") cmdAdd(args, flags);
  else if (cmd === "doctor") cmdDoctor(flags);
  else throw new CliError(`Unknown command "${cmd}".\n\n${help}`);
} catch (e) {
  if (e instanceof CliError) { console.error(`Error: ${e.message}`); process.exit(1); }
  throw e;
}
