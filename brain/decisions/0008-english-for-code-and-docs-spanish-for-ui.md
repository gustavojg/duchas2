# 0008 — English for code and docs, Spanish for the UI

- Estado: aceptado el 2026-12-04 (entrega 19265f1eec, PR 34)
- Date: 2026-12-04

## Context

Until now everything in the repo was written in Spanish: the UI, but also `brain/`, `docs/`, the ADRs, code
comments, test names and identifiers. On 2026-12-04 the owner decided that the code and its documentation are
written in English, while the product's audience (private customers and hotels in Madrid) keeps a Spanish UI.
The repo is large enough that the change cannot land in one delivery without risking broken references.

## Decision

- Code and docs in English: `brain/`, `docs/`, `README.md`, ADRs, code comments, log and error messages
  for developers, test names and new identifiers.
- The UI stays in Spanish: every text shown to end users (pages, buttons, form errors, emails to the
  company), and the UI literals quoted in the docs (in «…»).
- Public contracts do not change without an ADR of their own: API routes (`/api/contacto`), page routes,
  JSON keys in `web/content/*.json`, `{ valor, confirmado }`, the SQLite schema (tables and columns in Spanish,
  migrations never edited) and the `Estado:` lines the factory parses.
- The migration goes in tranches of at most 25 files: 1) `brain/` and `README.md`; 2) `docs/` and the mirror
  ADRs in `docs/decisions/`; 3) comments, messages and test names; 4) identifiers that are not public contracts.
- ADR file names (`000N-<spanish-title>.md`) are not renamed for now, to avoid breaking references.
- `src/docs-idioma.test.ts` guards the translated files: no Spanish function words outside code and quotes.
  Each tranche adds its files to its list.

## Discarded alternatives

- **Everything at once**: one huge diff, hard to review, with broken references between docs and comments.
- **Translating the UI too**: the audience is Spanish-speaking; the UI language is part of the product.
- **Bilingual docs**: two copies that drift apart.

## Consequences

- Until tranche 2, `brain/decisions/` (English) and `docs/decisions/` (Spanish) coexist with different languages.
- Until tranche 3, code comments cite Spanish section names of `brain/design.md`; the heading map at the end of
  that file resolves them.
- The guard test is heuristic; a false positive is fixed in the regex, not by weakening the translation.
