# Architecture — Duchas 2

Operational summary of `docs/ARCHITECTURE.md` (source) and of the STACK.md of `node-hono-next`. ADRs in
`brain/decisions/` (copy of `docs/decisions/`).

## Shape
**Static** Next.js 16 site (`output: 'export'`, `trailingSlash: true`) with Astryx 0.7.16, editable JSON content,
served together with a small API by **a single Node process with Hono** (one port). In `pnpm dev`
there are two processes (next dev :3000 with rewrites of `/api` and `/health` to Hono :3001); in build/production, one.

```
Browser ──► Hono (PORT)
             ├── GET  /health          → { ok, app, commit }
             ├── POST /api/contacto    → validates, limits, stores (SQLite + photos), sends SMTP
             └── GET  /*               → web/out (static HTML); 404 → web/out/404.html
```

## Layers and modules
| Folder | What goes there |
|---|---|
| `src/server.ts` | startup: config, `openDb`, mailer, cleanup at startup and every 24 h, `serve()` |
| `src/app.ts` | `createApp(deps)`: `/health`, mounts `src/routes/*` on `/api/<recurso>`, JSON 404 on `/api/*`, and `mountWeb()` last |
| `src/routes/<recurso>.ts` | Hono router per resource `(deps) => Hono` (e.g. `contacto.ts`) |
| `src/domain/<x>.ts` | pure logic over `db`/`now` without Hono: `foto.ts` (magic bytes), `rate-limit.ts`, `limpieza.ts` (`borrarCaducadas`) |
| `src/db.ts` | `openDb` + `MIGRATIONS` (additive) |
| `src/mailer.ts` | `createMailer(config)`: `file` (.eml in `DATA_DIR/mail`) or `smtp` |
| `src/config.ts` | the only reader of `process.env` (zod) |
| `src/web.ts` | `mountWeb`: static files, trailing slash, immutable cache for `/_next/static/*`, 404.html |
| `web/content/*.json` | **editable data files**: negocio, config, servicios, plato-ducha, comparativa, faq, resenas, galeria, zonas, referencias, pasos |
| `web/src/lib/*.ts` | PURE logic shared web ↔ server: `content.ts`, `dato.ts`, `textos.ts`, `contacto.ts` (form zod schema), `whatsapp.ts`, `seo.ts`, `borrador.ts`, `rutas.ts`/`site.ts`, `config.ts` (retention and limits) |
| `web/src/app/<ruta>/page.tsx` | static pages (App Router) |
| `web/src/ui/*` | product components, all composed with Astryx (`Frame`, `Nav`, compositions from `brain/design.md`, `art.tsx`) |
| `scripts/postbuild.ts` | sitemap.xml, robots.txt and the draft mode warning in `web/out` |
| `tests/build/`, `tests/e2e/` | tests over `web/out` and Playwright |

## Boundaries
- `web/src/lib/*` is pure (no React, Next, Astryx, `window`; `fs` only in `content.ts`/`config.ts`); it is imported by
  the pages and by the server (through a relative path with `.js`). Form validation, retention and texts: **a single source**.
- `web/src/ui/*` only uses Astryx components and tokens. No `<div>`/`<span>`, hex, px or per-page CSS.
- `src/` never imports from `web/src/ui` or `web/src/app`.
- Pages do not read JSON directly: they ask `content.ts` for data and `dato.ts`/`textos.ts` for texts.
- API routes only under `/api` (plus `/health`) and mounted before `mountWeb()`.
- Everything external (db, mailer, now, clientIp, config) comes in through `Deps`; no singletons.

## Contracts
- `POST /api/contacto` (`multipart/form-data`). Order: 1) size (`bodyLimit`, photo > `foto_max_mb`) → **413**;
  2) per-IP limit in `envios_ip` (5 / 60 min) → **429**; 3) honeypot → **201** without storing or sending;
  4) shared zod schema → **400** `{ error: 'validacion', campos: { campo: mensaje } }`; 5) photo type by magic
  bytes (JPEG, PNG, WebP, HEIC) → **415**; 6) store photo + row; 7) email with attachment; if it fails, the row
  and photo are deleted and **503** `{ error: 'envio' }`; success **201** `{ ok: true }`.
- `GET /health` → `{ ok: true, app, commit }`. `commit` is the served commit: the factory staging injects it
  in the environment variable `GIT_SHA`, `src/config.ts` reads it (`Config.commit`, trimmed; `'desconocido'` if it is missing
  or empty) and it reaches `createApp` through `Deps.commit`. Unknown `/api/*` → `{ error: 'not_found' }` 404.
- Phone normalised to `+34XXXXXXXXX` (9 digits starting with 6-9; accepts `+34`/`0034`).
- Links only with `telLink`/`waLink` (`https://wa.me/<digitos>?text=<encodeURIComponent>`).

## Data
- Content: JSON in `web/content/` with type `Dato<T> = { valor: T | null; confirmado: boolean }`.
- SQLite (`DATA_DIR/app.db`), tables in `MIGRATIONS` of `src/db.ts`:
  - `meta (key PK, value)`.
  - `peticiones (id TEXT PK uuid, creada_en INTEGER ms, nombre, telefono, pieza CHECK IN ('plato_ducha','banera','azulejos','otro'), dano, zona, mensaje, pagina_origen, foto_fichero, foto_mime, foto_bytes, privacidad_aceptada_en, email_enviado_en)`; index `peticiones_creada_en`.
  - `envios_ip (id INTEGER PK AUTOINCREMENT, ip_hash TEXT HMAC-SHA256 with IP_SALT, creado_en INTEGER ms)`; index `envios_ip_hash_creado (ip_hash, creado_en)`.
- Photos in `DATA_DIR/fotos/<id>.<ext>`, outside `web/out`: never served over HTTP.
- Dates in ms epoch (`deps.now().getTime()`). Table and column names in Spanish, snake_case.
- Migrations: additive, at the end, never edited.

## Key business rules
- Confirmed data (`dato.ts` + `textos.ts`), `pendientes` mode in dev or with `MOSTRAR_PENDIENTES=1`.
- Reviews: average and count computed from `resenas.json`, the same figure in the block and in AggregateRating; without reviews, nothing.
- Retention: `retencion_dias` (90) in `web/content/config.json` + override `RETENCION_DIAS`; read by the privacy
  page and by `borrarCaducadas` (at startup, every 24 h and `pnpm limpieza`).
- Draft mode: if company name, tax ID (NIF), address, phone or guarantee period are missing → `noindex` everywhere and a warning in the build.
- Cookies: without `ga4_id` there is no banner and no script; with it, GA4 only after «Aceptar».

## Critical paths (risk: high)
Changes here ALWAYS require human approval (deterministic gate in `brain/risk-paths.txt`):
- `src/db.ts` (migrations and personal data schema).
- `src/routes/contacto.ts` and the form's `src/domain/`: `foto.ts`, `rate-limit.ts`, `limpieza.ts` (personal data, GDPR, abuse).
- `src/config.ts`, `.env*` (SMTP secrets, `IP_SALT`), `src/mailer.ts` (sending customer data).
- `src/web.ts` and `src/server.ts` (what is served over HTTP: never the photos).
- `web/src/lib/contacto.ts` (shared validation), `web/src/lib/config.ts` (retention), `web/src/lib/borrador.ts` (noindex), `web/src/lib/dato.ts` and `textos.ts` (commercial promises).
- `web/content/negocio.json` and `web/content/config.json` (single phone, legal data, retention).
- Legal pages `web/src/app/aviso-legal`, `privacidad`, `cookies`; cookie banner.
- `scripts/postbuild.ts` (robots/noindex), `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `brain/`.
