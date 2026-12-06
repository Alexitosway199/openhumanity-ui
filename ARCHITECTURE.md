# Architecture

- `registry/components.json` is the single source of truth: component name, category, files, `requires` (other components) and bilingual metadata. `scripts/build-registry.mjs` validates it.
- `src/components/ui/` holds the components. They depend only on React, `@/lib/cn` and Tailwind classes mapped to CSS variables.
- `src/styles/tokens.css` defines `--oh-*` tokens (light and dark). `src/app/globals.css` maps them into Tailwind 4 via `@theme inline`.
- `src/app/[lang]/` is the bilingual site (static export, `generateStaticParams`). `src/templates/` holds full-page templates. `src/components/site/` is site chrome and previews.
- `packages/cli/` is a dependency-free Node CLI that reads the registry and copies source files into a target project; it validates the destination and refuses to overwrite without `--force`.
- `scripts/fix-rsc-paths.mjs` mirrors Next segment-prefetch files to the dotted names static hosts request.
