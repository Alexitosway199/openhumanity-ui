# Contributing / Contribuir

## English
1. Fork, branch from `main`, run `pnpm install`.
2. Make a focused change. New component? Add its file in `src/components/ui/`, an entry in `registry/components.json` (EN/ES title, description, a11y), a preview in `src/components/site/previews.tsx`, and run `node scripts/build-registry.mjs`.
3. Run `pnpm verify` and `pnpm test:e2e` (build first). Accessibility regressions (axe) block merges.
4. Use only original code and synthetic data. No real people, health records, logos you do not own, or secrets.
5. Open a PR describing what changed and how you tested it. Be kind: see the [Code of Conduct](CODE_OF_CONDUCT.md).

## Español
1. Haz fork, crea una rama desde `main` y ejecuta `pnpm install`.
2. Haz un cambio enfocado. ¿Componente nuevo? Agrega su archivo en `src/components/ui/`, una entrada en `registry/components.json` (título, descripción y a11y EN/ES), una vista previa en `src/components/site/previews.tsx` y ejecuta `node scripts/build-registry.mjs`.
3. Ejecuta `pnpm verify` y `pnpm test:e2e` (primero compila). Las regresiones de accesibilidad (axe) bloquean la fusión.
4. Usa solo código original y datos sintéticos. Sin personas reales, historias clínicas, logos ajenos ni secretos.
5. Abre un PR explicando qué cambió y cómo lo probaste. Sé amable: ver el [Código de conducta](CODE_OF_CONDUCT.md).
