# 0004 — Astryx 0.7.16 through precompiled CSS and D0 validation as the first task

Estado: aceptada · 2026-11-14

## Context

Astryx is in beta; the research could not pin a version or confirm an accordion, a slider or form fields.
The PRD (D0) requires pinning the version, listing components with the CLI and documenting in
`docs/astryx-componentes.md` which component or composition covers each piece, before F1, F2, F4 and F5.
The factory template `python-fastapi-next` already uses Astryx **0.7.16** (174 components) with
Next 16.4.4 through the «Plain CSS» route, without the StyleX compiler.

## Decision

- Pin `@astryxdesign/core`, `@astryxdesign/theme-neutral` and `@astryxdesign/cli` to exactly **0.7.16**.
- Import `reset.css`, `astryx.css` and the neutral theme in `globals.css`; self-hosted Figtree font
  (`@fontsource-variable/figtree`). No `babel.config` (it would break SWC/`next/font`) and no own StyleX.
- D0 is the **first task** of the plan: with the CLI (`npx astryx search`, `component`) it fills in
  `docs/astryx-componentes.md`. For whatever is missing, an own component in `web/src/ui/` composed with
  Astryx primitives and tokens, wrapping the minimal native control. If even that fails, stop and ask.
- A vitest test forbids hex, px, rem, `style=` and loose `<div>/<span>` in `web/src`.

## Discarded alternatives

- **StyleX compiler** (`@stylexswc/nextjs-plugin`): only needed when writing `stylex.create()`;
  adds build risk with no benefit for the MVP.
- **Another library for the slider or the accordion**: it would be a second DS; the vision forbids it.
- **Latest untested Astryx version**: 0.7.16 already works in the factory with the same Next
  version.

## Consequences

- The Astryx risk is resolved in the first task and not halfway through F1.
- Upgrading requires `npx astryx upgrade --from 0.7.16 --apply` and redoing the D0 table.
