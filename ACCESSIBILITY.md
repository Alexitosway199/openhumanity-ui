# Accessibility

Target: WCAG 2.2 AA. Tested with axe-core in Chromium and WebKit (light and dark, EN and ES, every page) plus keyboard tests.

- Native elements first: `<dialog>`, `<details>`, `<select>`, real buttons and links.
- Focus is always visible (3px outline). Skip link on every page.
- Tabs follow WAI-ARIA (arrows, Home, End). Command menu is a combobox/listbox.
- State is never conveyed by color alone (trends use text and symbols).
- `prefers-reduced-motion` sets motion durations to 0.
- Form errors are linked with `aria-describedby` and announced.

Known limits: automated checks cover only part of WCAG; manual screen-reader testing has **not** been done. WebKit Tab-order tests are skipped because Safari excludes links and buttons from Tab by default. Please report issues.
