# Development

Requirements: Node 20+, pnpm 12.

```bash
pnpm install
pnpm dev
pnpm verify            # typecheck + lint + vitest + CLI tests + build
node scripts/screenshots.mjs   # regenerate docs/screenshots (after build)
```

Environment: no secrets are required (see `.env.example`). For GitHub Pages the workflow sets the base path.
