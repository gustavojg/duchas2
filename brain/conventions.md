# Conventions — Duchas 2 (stack `node-hono-next`)

## Code
- Strict TypeScript everywhere. Node ≥ 22 (24 in CI), pnpm 11 with a workspace (`.` and `web`), a single `pnpm-lock.yaml`.
- Server: Hono + zod, run with `tsx`. Relative imports with `.js`.
- API routes: one module per resource in `src/routes/<recurso>.ts` exporting `(deps: Deps) => Hono`, mounted in
  `createApp` of `src/app.ts` with `app.route('/api/<recurso>', ...)` BEFORE `mountWeb()`. Inputs with
  `z.object(...).safeParse(...)`; responses `c.json(...)` with the contract status codes (`brain/architecture.md`).
- Domain in `src/domain/<x>.ts`: pure functions over `db` and `now`, without Hono.
- Everything external through `Deps` (`db`, `mailer`, `now`, `clientIp`, `config`). `process.env` only in `src/config.ts`.
- **Migrations only in `MIGRATIONS` of `src/db.ts`**: additive (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT
  EXISTS`, `ALTER TABLE ... ADD COLUMN`), at the end of the list, never edited or reordered. No ORM.
- Code shared web ↔ server in `web/src/lib/*.ts`, pure (no React/Next/Astryx/`node:*`/`window`).
- Editable content in `web/content/*.json`, validated with zod in `web/src/lib/content.ts`. No component
  contains literal figures, lead times, phone numbers or legal texts.
- Errors: the API returns `{ error: '<codigo>', ... }` with its HTTP status; the client translates them to the texts in `brain/design.md`.
- New dependencies only if the spec asks for them: server `pnpm add`, web `pnpm --filter web add --save-exact`.

## Tests (TDD: red first, then green)
- Server: `src/**/*.test.ts`, root vitest over **`app.request()`** with `testApp()` from `src/testing.ts`
  (`:memory:` DB, mailer that accumulates in `sent`, fixed clock, fixed IP, temporary `WEB_DIR`).
- Domain: `src/domain/<x>.test.ts`. Pure web logic: `web/src/lib/**/*.test.ts` (root vitest).
- Components/pages: `web/src/**/*.test.tsx`, vitest of `web/` with `renderToStaticMarkup`; the pure component
  separated from the one that does `fetch`; loading, empty and error states.
- Build: `tests/build/*.test.ts` over `web/out` (`pnpm test:build`). E2E: `tests/e2e/*.spec.ts` (Playwright).
- Commands: `pnpm typecheck && pnpm test` (fast); `pnpm build && pnpm test:build`; `pnpm e2e`.
- A task is done with `pnpm typecheck && pnpm test && pnpm build && pnpm test:build` green.

## Git
- Branches: `sf/<job-id>` for the factory; `feature/<x>` for humans.
- Conventional commits (`feat:`, `fix:`, `chore:`, `test:`, `docs:`). One commit per task.
- PR: title, description with «Qué / Por qué / Cómo probar».

## UI
- **Astryx** design system (`@astryxdesign/core`, one component per import). Frame in `web/src/ui/Frame.tsx`,
  applied once in `web/src/app/layout.tsx`; pages only provide the body with a single `Heading level={1}`.
- Tokens: theme overrides in `web/src/app/globals.css` (selector `[data-astryx-theme="neutral"], … [data-astryx-media]`),
  a copy of the block in `docs/DESIGN.md`. It is the only place with hex. Visual direction and rules in `brain/design.md`.
- Own compositions (tape, slider, steps…) in `web/src/ui/`, only with Astryx primitives and `var(--…)`;
  they are registered in `docs/astryx-componentes.md` (D0). SVG illustrations in `web/src/ui/art.tsx`.
- No view writes loose `<div>`, `<span>`, `<style>`, `style={{}}`, colours, sizes or fonts.
- Navigation in `NAV` (`web/src/config.ts`); public pages in `PAGES` (`web/src/lib/site.ts`).
- UI text in Spanish, informal «tú», short sentences, no technical jargon.
