# OpenHumanity UI

> Accessible, bilingual (EN/ES) components, design system and working templates for nonprofits, schools and humanitarian teams. MIT licensed.

[Español](README.es.md) · [Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

![Home, light theme](docs/screenshots/home-light-desktop.png)

**Live demo:** https://alexitosway199.github.io/openhumanity-ui/en/

**Independent community project.** It is not affiliated with, endorsed by or an official project of any organization (including the Red Cross or any humanitarian body). All demo organizations, people and data are fictional or synthetic.

## What is real today

| Item | Status |
| --- | --- |
| Components | **51**, each with a live preview, source view and EN/ES accessibility notes |
| Templates | **4 working** (humanitarian site, admin dashboard, inventory, volunteers). 4 more are **planned** (education, healthcare dashboard, portfolio, SaaS landing) |
| Design system | Tokens for color, type, spacing, radius, shadow and motion; light and dark |
| CLI | `openhumanity init`, `list`, `add`, `doctor` (local, no network, no overwrite without `--force`) |
| Languages | English and Spanish |
| Tests | Vitest 13, CLI 10, Playwright 85 per browser (axe light + dark, keyboard, forms, themes, 6 widths) |

Components are **source-first**: you copy them into your project and own them. Stack: Next.js 16 (static export), React 19, TypeScript, Tailwind CSS 4, motion.

## Quick start

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm verify         # typecheck, lint, unit, CLI tests, build
```

Use the CLI from this repository (it is not published to npm):

```bash
node packages/cli/bin/openhumanity.mjs list
node packages/cli/bin/openhumanity.mjs add button dialog --cwd ../my-app --dry-run
node packages/cli/bin/openhumanity.mjs doctor --cwd ../my-app
```

## Verified results (2026-12-06, this machine: Windows 11, Node, headless)

- GitHub Actions CI (Linux, commit e4ed0c0): typecheck, lint, unit, CLI, build and Playwright on Chromium, Firefox and WebKit: 253 passed, 2 skipped (WebKit Tab-order tests, by design); secret scan and `pnpm audit` passed.
- Local run on Windows: Chromium 85/85; Firefox could not launch locally (`spawn UNKNOWN`) but passed in CI.
- Lighthouse (home, local): Accessibility 100, Best Practices 100, SEO 100, on desktop and mobile; performance not measured. Details in [TESTING.md](TESTING.md).

## Screenshots

| Dark | Spanish, mobile | Dashboard template |
| --- | --- | --- |
| ![](docs/screenshots/home-dark-desktop.png) | ![](docs/screenshots/home-es-mobile.png) | ![](docs/screenshots/template-dashboard.png) |

## Docs

[ARCHITECTURE](ARCHITECTURE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [DEVELOPMENT](DEVELOPMENT.md) · [TESTING](TESTING.md) · [SECURITY](SECURITY.md)

## License

[MIT](LICENSE). No real personal, health or institutional data is included anywhere in this repository.
