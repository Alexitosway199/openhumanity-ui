# OpenHumanity UI

> Componentes accesibles y bilingües (EN/ES), sistema de diseño y plantillas funcionales para ONG, escuelas y equipos humanitarios. Licencia MIT.

[English](README.md) · [Hoja de ruta](ROADMAP.es.md) · [Contribuir](CONTRIBUTING.md) · [Cambios](CHANGELOG.md)

![Inicio, tema claro](docs/screenshots/home-light-desktop.png)

**Proyecto comunitario independiente.** No está afiliado, respaldado ni es un proyecto oficial de ninguna organización (incluida la Cruz Roja u otro organismo humanitario). Todas las organizaciones, personas y datos de demostración son ficticios o sintéticos.

## Lo que existe hoy

| Elemento | Estado |
| --- | --- |
| Componentes | **51**, con vista previa, código fuente y notas de accesibilidad EN/ES |
| Plantillas | **4 funcionales** (sitio humanitario, panel administrativo, inventario, voluntariado). **Planificadas** 4 más (educación, panel de salud, portafolio, landing SaaS) |
| Sistema de diseño | Tokens de color, tipografía, espaciado, radio, sombra y movimiento; claro y oscuro |
| CLI | `openhumanity init`, `list`, `add`, `doctor` (local, sin red, sin sobrescribir sin `--force`) |
| Idiomas | Inglés y español |
| Pruebas | Vitest 13, CLI 10, Playwright 85 por navegador (axe claro + oscuro, teclado, formularios, temas, 6 anchos) |

Los componentes son **source-first**: los copias a tu proyecto y son tuyos. Stack: Next.js 16 (exportación estática), React 19, TypeScript, Tailwind CSS 4, motion.

## Inicio rápido

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm verify         # tipos, lint, unitarias, CLI, build
```

CLI desde este repositorio (no está publicada en npm):

```bash
node packages/cli/bin/openhumanity.mjs list
node packages/cli/bin/openhumanity.mjs add button dialog --cwd ../mi-app --dry-run
node packages/cli/bin/openhumanity.mjs doctor --cwd ../mi-app
```

## Resultados verificados (2026-12-06, este equipo: Windows 11, sin interfaz)

- Chromium: 85/85 e2e aprobadas. WebKit: 82 aprobadas, 2 omitidas (el orden de Tab en WebKit excluye enlaces y botones por defecto).
- Firefox: **no verificado**. El Firefox de Playwright no arrancó en este equipo (`spawn UNKNOWN`). Se espera cubrirlo en CI.
- Lighthouse (inicio, local): Accesibilidad 100, Buenas prácticas 100, SEO 90, en escritorio y móvil; rendimiento no medido. Detalles en [TESTING.md](TESTING.md).

## Documentación

[ARCHITECTURE](ARCHITECTURE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [DEVELOPMENT](DEVELOPMENT.md) · [TESTING](TESTING.md) · [SECURITY](SECURITY.md)

## Licencia

[MIT](LICENSE). Este repositorio no incluye datos personales, de salud ni institucionales reales.
