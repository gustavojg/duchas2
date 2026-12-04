# 0002 — Validated JSON content and the confirmed-data rule in a single module

Estado: aceptada · 2026-11-14

## Context

The owner must change prices, lead times, reviews, services and photos without touching components (story 10).
The PRD requires not publishing lead times, prices, years or reviews that are not confirmed, with a binding table
of alternative texts, and `{{PENDIENTE}}` visible only locally.

## Decision

- All content lives in `web/content/*.json`, validated with zod in `web/src/lib/content.ts`; an invalid JSON
  **breaks the build** with a message that names the file and the field.
- Every commercial data item is `Dato<T> = { valor, confirmado }`.
- A single module (`dato.ts` + `textos.ts`) decides which text is shown: confirmed, alternative or
  `{{PENDIENTE}}` (`pendientes` mode in `next dev` or with `MOSTRAR_PENDIENTES=1`).
- Components contain no literal figures, lead times, phone numbers or legal texts.

## Discarded alternatives

- **MDX/Markdown per page**: handy for long texts, but it mixes data with text and does not allow validating
  `confirmado` or reusing the same data item on several pages and in JSON-LD.
- **CMS** (headless or with a panel): postponed by the PRD («panel de administración» is post-MVP) and it may
  cost money.
- **YAML**: friendlier to edit but adds a dependency and type ambiguities; JSON + README is enough.

## Consequences

- Changing a lead time from «no confirmado» to «confirmado» and regenerating changes every page at once.
- Tests can inject fixture content (`CONTENT_DIR`) and check both columns of the table.
- The README must explain each file and the `confirmado` field.
