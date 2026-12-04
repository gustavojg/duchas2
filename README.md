# Duchas 2

Commercial website of a Madrid company that **repairs and re-enamels shower trays** (main service), bathtubs,
tiles and sanitary ware at home, with no building work and no dust. Its goal: make whoever thinks the tray has to be
replaced understand in two minutes that it can be repaired with a written guarantee, and send a photo by WhatsApp,
call or fill in the form. «Duchas 2» is the working name until the client confirms their brand.

Stack `node-hono-next`: a Hono server (Node, TypeScript) serves the API (`/health`, `/api/contacto`) and the
statically exported Next.js website with the Astryx design system, in a single process and port. Form
requests are stored in SQLite (`DATA_DIR/app.db`) and photos on disk; mail goes out through SMTP (Mailpit
locally) or to `.eml` files. Product documents in `docs/` (PRD, architecture, design, ADRs), project memory
in `brain/`.

## Getting started

```bash
corepack enable                 # pnpm 11 (packageManager in package.json)
pnpm install                    # root and web/ (pnpm-lock.yaml)
pnpm build                      # exports the website to web/out + sitemap.xml and robots.txt
pnpm start                      # http://127.0.0.1:3000 (API + web)
```

It runs at http://127.0.0.1:3000.

To develop with hot reload: `pnpm dev` (http://127.0.0.1:3000; Next forwards `/api` and `/health`
to the Hono server on :3001).

Tests: `pnpm typecheck && pnpm test`; after `pnpm build`, `pnpm test:build`. E2E with Chromium:
`pnpm exec playwright install chromium` (once) and `pnpm e2e`. Environment variables in `.env.example`
(by default mail is saved as `.eml` in `DATA_DIR/mail/`, with no network).

Smoke test against staging: `pnpm e2e:staging` runs the same e2e tests against a server that is already up, without
starting its own, and exits with a non-zero code on any failure. By default it targets
`http://127.0.0.1:8804`; another URL with `E2E_BASE_URL=https://… pnpm e2e:staging`. Staging must be up
with the current build (`pnpm build && PORT=8804 HOST=127.0.0.1 DATA_DIR=data/staging pnpm start`).
Chromium: `pnpm exec playwright install chromium` (with `--with-deps` if system libraries are missing), one
from the image with `E2E_CHROMIUM_PATH=/ruta/al/chromium`, or the `mcr.microsoft.com/playwright` container with
`--network host`.
The spec `tests/e2e/staging-smoke.spec.ts` walks every route in `web/src/lib/rutas.ts` (with the services from
`servicios.json`), `/sitemap.xml` and `/robots.txt`, and checks that a non-existent route returns 404. The variable
`E2E_EMAIL_DESTINO=con|sin` (default `con`) declares whether staging started with a destination email: with `con` the
POST `/api/contacto` must return 2xx and with `sin` it must return 503. Staging must use `MAIL_TRANSPORT=file` so that no
real email is sent (as in `pnpm smoke:contacto`). The spec makes 1 POST that counts against the per-IP limit
(5 per 60 min).

Smoke test of the form against a running server (staging): `pnpm smoke:contacto`. It checks that
POST `/api/contacto` replies 201 and leaves an `.eml` with the photo attached, that the honeypot replies 201 without mail,
that a 3-digit phone returns 400 and that GET does not reply 2xx. Variables: `BASE_URL` (default
`http://127.0.0.1:3000`) and `DATA_DIR` (default `./data`). It makes 3 submissions that count against the per-IP limit
(5 per 60 min), so at most one run per hour from the same IP; otherwise it gets 429 and explains why. It reads the
`.eml` files from `DATA_DIR/mail` on disk: run it on the staging machine or with access to its `DATA_DIR/mail`, with
`MAIL_TRANSPORT=file`. Staging needs `EMAIL_DESTINO` (a local test address, see `.env.example`);
without it the first step returns 503.

## Where things are

- `web/src/app/` pages; `web/src/ui/` frame, Astryx compositions and SVG illustrations (`art.tsx`).
- `web/src/app/globals.css` theme tokens (warm porcelain, teal and the tape), following `docs/DESIGN.md`.
- `src/` Hono server; `src/db.ts` tables (`peticiones`, `envios_ip`).
- `web/content/*.json` (will arrive with the features): texts, prices, lead times, services and photos, editable
  without touching components. Whatever the client has not confirmed is not published.
