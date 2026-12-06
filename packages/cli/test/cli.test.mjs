import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const bin = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../bin/openhumanity.mjs");
const run = (args, cwd) => spawnSync(process.execPath, [bin, ...args], { cwd, encoding: "utf8" });
function project(extra = {}) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), "oh-"));
  fs.mkdirSync(path.join(d, "src"));
  fs.writeFileSync(path.join(d, "package.json"), JSON.stringify({ name: "t", dependencies: { react: "^19.0.0" }, devDependencies: { tailwindcss: "^4.0.0", typescript: "^5.0.0" }, ...extra }));
  fs.writeFileSync(path.join(d, "tsconfig.json"), `{ // comment\n "compilerOptions": { "paths": { "@/*": ["./src/*"] }, } }`);
  return d;
}

test("--version and help", () => {
  assert.equal(run(["--version"]).stdout.trim(), "0.1.0");
  assert.match(run([]).stdout, /Usage/);
});
test("list prints every component", () => {
  const out = run(["list"]).stdout;
  assert.match(out, /button/);
  assert.match(out, /51 components/);
});
test("init writes cn.ts and tokens, and never overwrites", () => {
  const d = project();
  const r = run(["init", "--cwd", d]);
  assert.equal(r.status, 0, r.stderr);
  assert.ok(fs.existsSync(path.join(d, "src/lib/cn.ts")));
  assert.ok(fs.existsSync(path.join(d, "src/styles/openhumanity-tokens.css")));
  fs.writeFileSync(path.join(d, "src/lib/cn.ts"), "// mine");
  const again = run(["init", "--cwd", d]);
  assert.match(again.stdout, /skipped \(exists\)/);
  assert.equal(fs.readFileSync(path.join(d, "src/lib/cn.ts"), "utf8"), "// mine");
});
test("add resolves dependencies and skips existing files", () => {
  const d = project();
  const r = run(["add", "password-input", "--cwd", d]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /required: input/);
  for (const f of ["password-input", "input"]) assert.ok(fs.existsSync(path.join(d, `src/components/ui/${f}.tsx`)));
  assert.ok(fs.existsSync(path.join(d, "src/lib/cn.ts")));
  fs.writeFileSync(path.join(d, "src/components/ui/input.tsx"), "// edited");
  run(["add", "input", "--cwd", d]);
  assert.equal(fs.readFileSync(path.join(d, "src/components/ui/input.tsx"), "utf8"), "// edited");
  run(["add", "input", "--cwd", d, "--force"]);
  assert.notEqual(fs.readFileSync(path.join(d, "src/components/ui/input.tsx"), "utf8"), "// edited");
});
test("add --dry-run writes nothing", () => {
  const d = project();
  const r = run(["add", "button", "--cwd", d, "--dry-run"]);
  assert.match(r.stdout, /would write/);
  assert.equal(fs.existsSync(path.join(d, "src/components")), false);
});
test("unknown component gets a suggestion and exit code 1", () => {
  const d = project();
  const r = run(["add", "dashboard", "--cwd", d]);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /Unknown component "dashboard"/);
  assert.match(r.stderr, /dashboard-widget/);
});
test("rejects destinations without React/Tailwind/alias", () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), "oh-bad-"));
  fs.writeFileSync(path.join(d, "package.json"), JSON.stringify({ name: "x", dependencies: { vue: "3" } }));
  const r = run(["add", "button", "--cwd", d]);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /not ready/);
  assert.equal(fs.existsSync(path.join(d, "src")), false);
});
test("rejects directory without package.json", () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), "oh-empty-"));
  assert.equal(run(["init", "--cwd", d]).status, 1);
});
test("doctor reports status", () => {
  const d = project();
  assert.equal(run(["doctor", "--cwd", d]).status, 0);
  assert.match(run(["doctor", "--cwd", d]).stdout, /design tokens installed/);
  const bad = fs.mkdtempSync(path.join(os.tmpdir(), "oh-doc-"));
  assert.equal(run(["doctor", "--cwd", bad]).status, 1);
});
test("unknown option fails", () => {
  assert.equal(run(["list", "--nope"]).status, 1);
});
