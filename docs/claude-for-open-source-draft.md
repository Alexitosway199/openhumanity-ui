# Claude for Open Source — application draft (NOT SUBMITTED)

> Draft for the maintainer to review. Nothing has been sent. Verify every claim and fill the bracketed fields yourself before submitting anywhere.

**Project:** OpenHumanity UI — https://github.com/Alexitosway199/openhumanity-ui
**Live demo:** https://alexitosway199.github.io/openhumanity-ui/en/
**License:** MIT
**Maintainer:** Alexitosway199 [add real name / contact if you wish]

## What it is
Accessible, bilingual (English/Spanish) React components, a design system with tokens, working templates and a small CLI for nonprofits, schools and humanitarian teams that need professional software without a professional budget. Components are source-first: copied into the user's project, not locked in a package.

## Honest current state (2026-12-06)
- 51 components; 4 working templates (4 more planned); CLI with init/list/add/doctor (not published to npm).
- Tests: Vitest 13, CLI 10, Playwright e2e on Chromium/WebKit locally and Chromium/Firefox/WebKit in CI, with axe in light and dark.
- Lighthouse (home, local): Accessibility 100, Best Practices 100, SEO 90; performance not measured.
- Brand new project: no external contributors, stars or users yet. [Update if that changes.]
- Independent community project, not affiliated with any organization. All demo data is synthetic.

## How Claude would help
- Reviewing and expanding accessibility coverage (manual screen-reader test plans, WCAG 2.2 audits).
- Building the 4 planned templates and an isolated component workbench with tests.
- Triage and review of community pull requests; keeping docs EN/ES in sync.
- Dependency upgrade review (Dependabot already proposes major bumps that need careful testing).

## Why it matters
Small organizations often ship inaccessible, English-only interfaces. A tested, free, bilingual toolkit lowers that barrier.

## Open items before applying
- Confirm the program's current eligibility and form (not verified here).
- Decide on npm publishing for the CLI (not authorized yet).
- Add real adoption evidence only if it exists.
