# 0001 — Stack: `node-hono-next` (static Next.js + Astryx + Hono + SQLite, one process)

Estado: propuesto · outside the catalogue, requires human approval · 2026-11-14

## Context

The PRD sets decisions that are not reopened: a **React** site with **static HTML per page**, the **Astryx**
design system (no own DS and no loose HTML), and accepted proposal no. 2: **Next.js with static export + a
small Node service** for the form (SMTP, photo, per-IP limit), all local and with no paid services. Astryx is
in beta and only documents Next.js and Vite.

Current catalogue:
- `node-hono-sqlite`: server-rendered with Hono templates (Hono strings/JSX), **without React** ⇒ it cannot
  use Astryx (a React + StyleX package) and contradicts «React, HTML estático, Astryx».
- `python-fastapi-next`: static Next + Astryx 0.7.16 already integrated, but the backend is **Python**, its
  `not_when` expressly excludes SEO and «CRUD sencillo sin lógica en Python (para eso node-hono-sqlite es más
  pequeño)», and the PRD asks for a **Node** service.

Neither works as is; together they contain all the pieces, already tested.

## Decision

New stack `node-hono-next`, which is the union of the two existing templates:
- **Server**: what `node-hono-sqlite` has (Node ≥ 22/24, Hono 4, `@hono/node-server`, `node:sqlite`,
  zod, tsx, vitest over `app.request()`), plus `nodemailer` for SMTP. It serves `web/out` with
  `serveStatic` and exposes `/health` and `/api/contacto`. **One process, one port** (`PORT`, 3000).
- **Web**: what `python-fastapi-next/web` has (Next 16.4.4 with `output: 'export'`, `trailingSlash`,
  React 19.3.1, Astryx 0.7.16 through precompiled CSS, no StyleX compiler, tests with
  `renderToStaticMarkup`), as the `web/` member of a pnpm workspace.
- `pnpm dev` starts `next dev` (:3000, rewrites to :3001) and Hono (:3001) with `concurrently`;
  `pnpm build` = `next build` + `scripts/seo-build.ts`; `pnpm start` = Hono serving `web/out`.
- Tests: vitest (server + logic + components), vitest over `web/out` (`test:build`) and Playwright
  (E2E). All free.

## Discarded alternatives

- **`node-hono-sqlite` with Hono JSX**: incompatible with Astryx and with «React»; it would force an own DS.
- **`python-fastapi-next`**: adds Python without any Python logic, contradicts «servicio Node» and its `not_when`.
- **Next with a server (`next start`, route handlers)**: breaks «HTML estático por página» and the accepted
  decision; it also puts the form logic in the Next runtime.
- **Astro + React islands**: Astryx does not document Astro (risk flagged in the research).
- **Two processes in production too** (static site on one host + separate API): the PRD accepts it, but a
  single process works the same in local/staging and fits the factory format (one port,
  `/health`). Deploying the front end to a CDN is still possible later (it is `web/out`).

## Consequences

- A person must approve the new stack; the Stack machine builds it by combining the two templates.
- The server imports pure logic from `web/src/lib` (validation, config, texts): a single source.
- `setup`/`verify` include `pnpm build`, because the `web/out` tests need it; the build takes longer
  than in `node-hono-sqlite`.
- Lighthouse and Mailpit remain manual checks (they need Chrome/Mailpit).
