# Testing

| Suite | Command | Result (2026-12-06) |
| --- | --- | --- |
| Types | `pnpm typecheck` | pass |
| Lint | `pnpm lint` | pass |
| Unit (Vitest) | `pnpm test` | 13/13 |
| CLI | `pnpm test:cli` | 10/10 |
| E2E Chromium | `pnpm build && pnpm test:e2e --project=chromium` | 85/85 |
| E2E WebKit | same, `--project=webkit` | 82 pass, 2 skipped by design |
| E2E Firefox | same, `--project=firefox` | not runnable locally (launch failed); **passed in GitHub Actions CI** |
| CI (Linux, commit e4ed0c0) | GitHub Actions | 253 passed, 2 skipped across 3 browsers |

E2E covers axe (light/dark, EN/ES, all pages), navigation, keyboard, forms, theme and language, overflow at 360/390/768/1024/1440/1920 px and console errors. The axe tests emulate reduced motion so they do not sample mid-fade frames.

Security scans run locally: gitleaks (only false positives inside the git-ignored `.next` cache), trivy (0 findings), `pnpm audit --prod` (no known vulnerabilities).

## Lighthouse (English home, local Pages build, 2026-12-07)

| Device | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- |
| Desktop | 100 | 100 | 100 |
| Mobile | 100 | 100 | 100 |

Built with `NEXT_PUBLIC_BASE_PATH=/openhumanity-ui pnpm build` and served the export at `/openhumanity-ui/`. Lighthouse 13.7.0 passed the `hreflang` audit on `/openhumanity-ui/en/` with both the mobile default and the desktop preset. Both localized home pages link to the absolute English and Spanish alternates under `https://alexitosway199.github.io/openhumanity-ui/`.

The previous home-page audit on December 6 scored 90 for SEO with relative alternate URLs. Both runs measured accessibility, best practices and SEO only.
