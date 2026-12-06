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

## Lighthouse (home `/en/`, local static server, Chrome DevTools audit, 2026-12-06)

| Device | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- |
| Desktop | 100 | 100 | 90 |
| Mobile | 100 | 100 | 90 |

SEO 90: the only failed audit was `hreflang` (relative URLs). Absolute alternates were added afterwards; Lighthouse has **not** been re-run since, so the score is unconfirmed. **Performance was not measured** (not covered by this audit mode), so no performance claim is made. Scores are for one page on one machine and are not a guarantee.
