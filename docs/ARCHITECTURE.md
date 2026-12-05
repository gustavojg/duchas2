# Architecture — Duchas 2

Date: 2026-11-14 · Based on `docs/PRD.md` (revision 1) and `docs/research.md`.
Stack: **`node-hono-next`** (proposed, outside the catalogue; see `docs/decisions/0001-stack.md`).

## 1. The shape of the app in one sentence

A **static** commercial site generated with Next.js 16 (`output: 'export'`) and React 19 with the
**Astryx 0.7.16** design system, whose content comes from editable JSON files, served together with a small
form API by **a single Node process with Hono** (one port), which stores the requests in
**SQLite** and the photos on disk, sends the email over **SMTP** (Mailpit locally) and deletes what has expired.

```
Browser ──► Hono (PORT=3000)
             ├── GET  /health                 → { ok, app, commit }
             ├── POST /api/contacto           → validates, rate-limits, stores (SQLite + photos), sends SMTP
             └── GET  /*                      → files from web/out (static HTML from Next)
```

In development there are two processes (`next dev` on :3000 with rewrites of `/api/*` and `/health` to Hono on
:3001); in build/staging/production there is **one**.

## 2. Repository structure and layers

```
/                         pnpm root (workspace: ".", "web")
├── src/                  SERVER (Hono). TypeScript only, no React.
│   ├── server.ts         startup: openDb, mailer, cleanup at startup + every 24 h, serve()
│   ├── app.ts            createApp(deps) → Hono: /health ({ ok, app, commit }), /api/contacto, static files and 404
│   ├── db.ts             openDb + MIGRATIONS (additive, like the template)
│   ├── contacto.ts       POST /api/contacto handler (orchestrates the modules below)
│   ├── foto.ts           type detection by magic bytes, saving to DATA_DIR/fotos
│   ├── rate-limit.ts     sliding window per IP (hash) in SQLite
│   ├── mailer.ts         Mailer interface + nodemailer impl. (smtp | file) + fake for tests
│   ├── limpieza.ts       borrarCaducadas(db, dataDir, dias, ahora)
│   └── config.ts         reads env + web/content/config.json (through web/src/lib/config.ts)
├── web/                  SITE (Next 16 static export + Astryx)
│   ├── content/          *** EDITABLE DATA FILES *** (JSON, see §4)
│   ├── public/fotos/     already optimised WebP photos (output of `pnpm fotos`)
│   ├── src/lib/          SHARED PURE LOGIC (no React, no browser APIs):
│   │   ├── content.ts    loads + validates with zod all the JSON files in content/ (the build fails if it does not validate)
│   │   ├── dato.ts       confirmed data rule: texto(dato, modo) → confirmado | alternativo | {{PENDIENTE}}
│   │   ├── textos.ts     binding table of fallback texts from the PRD
│   │   ├── contacto.ts   zod schema of the form, normalizarTelefono, limits (used by web and server)
│   │   ├── whatsapp.ts   waLink(numero, mensaje), telLink(numero), mensajePorRuta(ruta)
│   │   ├── seo.ts        metadata per page + JSON-LD (LocalBusiness, Service, FAQPage, BreadcrumbList, AggregateRating)
│   │   ├── borrador.ts   datosFaltantes(negocio) → list; esBorrador()
│   │   ├── rutas.ts      canonical list of all the site routes (sitemap, tests, E2E)
│   │   └── config.ts     form config (retention, limits) = config.json + env override
│   ├── src/app/          pages (App Router), one folder per route in §5
│   ├── src/ui/           product components, all composed with Astryx (see docs/astryx-componentes.md)
│   └── next.config.ts    static export at build, rewrites to :3001 in dev (like the python-fastapi-next template)
├── scripts/
│   ├── seo-build.ts      postbuild: sitemap.xml and robots.txt in web/out, draft-mode warning on the console
│   ├── fotos.ts          originals → WebP 1200×900 and 600×450 (sharp) in web/public/fotos
│   └── limpieza.ts       runs the cleanup by hand (`pnpm limpieza`)
├── tests/build/          tests over the already generated web/out (single phone, noindex, sitemap…)
├── e2e/                  Playwright against the already built single process
└── docs/                 PRD, architecture, ADRs, astryx-componentes.md
```

Dependency rules between layers:
- `web/src/lib/*` is pure (no React, no `window`, no `fs` except `content.ts`/`config.ts`) and is
  imported by **both** parts: the Next pages and the server (`src/` imports it by relative path;
  `tsx` resolves it). This way the form validation, the retention period and the texts are a
  **single source**.
- `web/src/ui/*` only uses Astryx components and tokens. No loose `<div>`/`<span>`, hex, px or
  per-page CSS (rule of the Astryx template and D0 criterion).
- `src/` (server) never imports from `web/src/ui` or `web/src/app`.
- Pages do not read JSON directly: they ask `content.ts` for data and `dato.ts`/`textos.ts` for texts.

## 3. D0 — Astryx gate (first task, blocks F1, F2, F4, F5)

- Exact pinned version: `@astryxdesign/core`, `@astryxdesign/theme-neutral`, `@astryxdesign/cli`
  **0.7.16** (the same as the `python-fastapi-next` template, which already works with Next 16.4.4).
- Styles through the precompiled «Plain CSS» route (`globals.css` imports `reset.css`, `astryx.css` and the
  theme), **without the StyleX compiler**. Self-hosted Figtree font with `@fontsource-variable/figtree`.
- The builder runs `npx astryx search <piece>` / `npx astryx component <Name>` for each piece of the
  PRD (button, link, card, headline/text, layout/stack, accordion, before/after slider, text
  field, select, checkbox, file, textarea, field error, banner, image, breadcrumbs) and writes
  `docs/astryx-componentes.md` with the version and one row per piece: «Astryx component: X» or «composition
  with primitives: LocalName (primitives used)».
- Fallback approved by the PRD: an own component in `web/src/ui/` composed with Astryx primitives and
  tokens, wrapping the minimal native element (`input type=range|file`, `select`). If even that fails, work stops and
  the person is asked (open question 13).
- Guard test (vitest): no file in `web/src/**/*.{ts,tsx,css}` contains `#[0-9a-f]{3,8}`,
  `\d+px`, `\d+rem`, `style=` or `<div`/`<span` (except the composition files listed in
  `astryx-componentes.md`, which may only use `var(--…)`).

## 4. Data model

### 4.1 Content (JSON files in `web/content/`, validated with zod in the build)

Base type of the confirmed data rule:

```ts
type Dato<T> = { valor: T | null; confirmado: boolean };
```

| File | Content |
|---|---|
| `negocio.json` | `marca: Dato<string>`, `telefono: Dato<string>` (E.164, only one), `whatsapp: Dato<string>`, `email: Dato<string>`, `email_destino` (who receives the requests), `horario: Dato<string>`, `legal: { razon_social, nif, domicilio: Dato<string> }`, `anios: Dato<number>`, `garantia: { anios: Dato<number>, condiciones: Dato<string> }`, `plazos: { presupuesto, respuesta, reparacion, uso_ducha: Dato<string> }`, `url_base` (the only base of canonical, sitemap and robots; today `http://localhost:3000`, put the production domain before publishing), `url_base_nota` (optional, reminder for whoever edits), `analitica: { ga4_id: string \| null }` |
| `config.json` | `formulario: { retencion_dias: 90, foto_max_mb: 10, limite_envios: 5, ventana_min: 60 }` |
| `servicios.json` | ordered list: `slug, nombre, ruta, tipo: 'principal'\|'servicio'\|'empresas', orden, resumen, problema, como (steps), precio_desde: Dato<number>, faqs: [{p, r}], relacionados: [slug], whatsapp_mensaje, seo: {title, description}, imagen_tarjeta` |
| `plato-ducha.json` | extra content for F2: `h1, danos: [{id, titulo, texto}]` (crack, knock, chip, perforation, stains, loss of gloss), `antideslizante, cambio_color, materiales: [{nombre, reparable: Dato<boolean>}], proceso, faqs` (≥5) |
| `comparativa.json` | «¿Reparar o cambiar?»: rows `coste, tiempo, obra` with `reparar: Dato<string>` and `cambiar: Dato<string>` (+ source) |
| `faq.json` | `temas: [{tema, preguntas: [{p, r, en_portada: bool}]}]` |
| `resenas.json` | `[{autor, nota 1-5, texto, fecha, fuente}]` (empty ⇒ no block and no AggregateRating) |
| `galeria.json` | `[{servicio: slug, antes, despues, alt_antes, alt_despues, hueco?: 'which photo goes there'}]` |
| `zonas.json` | `{ madrid_capital: [districts], municipios: [..] }` |
| `referencias.json` | references from hotels/communities (empty ⇒ no block) |
| `pasos.json` | the 4 steps of «cómo trabajamos» with the deadline key each one uses |

Texts with a deadline are written as templates with the data key (e.g. `{plazos.presupuesto}`);
`dato.ts` decides which text comes out. Adding a service = adding an object to `servicios.json` (+ photos).

### 4.2 SQLite database (`DATA_DIR/app.db`, `node:sqlite` module)

| Table | Columns |
|---|---|
| `meta` | `key TEXT PRIMARY KEY`, `value TEXT NOT NULL` (from the template) |
| `peticiones` | `id TEXT PRIMARY KEY` (uuid), `creada_en INTEGER NOT NULL` (ms epoch), `nombre TEXT NOT NULL`, `telefono TEXT NOT NULL` (normalised `+34XXXXXXXXX`), `pieza TEXT NOT NULL CHECK (pieza IN ('plato_ducha','banera','azulejos','otro'))`, `dano TEXT`, `zona TEXT`, `mensaje TEXT`, `pagina_origen TEXT`, `foto_fichero TEXT` (name in `DATA_DIR/fotos/`, NULL if there is none), `foto_mime TEXT`, `foto_bytes INTEGER`, `privacidad_aceptada_en INTEGER NOT NULL`, `email_enviado_en INTEGER` |
| `envios_ip` | `id INTEGER PRIMARY KEY AUTOINCREMENT`, `ip_hash TEXT NOT NULL` (HMAC-SHA256 of the IP with `IP_SALT`), `creado_en INTEGER NOT NULL`; index `(ip_hash, creado_en)` |

Index `peticiones(creada_en)` for the cleanup. Photos in `DATA_DIR/fotos/<id>.<ext>` (outside
`web/out`; never served over HTTP).

## 5. HTTP routes

All are public (there are no users or panel in the MVP). Pages are static HTML generated in the
build; trailing slash enabled (`/tarifas/` → `web/out/tarifas/index.html`).

### 5.1 Server (Hono)

| Method | Route | What it does |
|---|---|---|
| GET | `/health` | `{ ok: true, app, commit }` (staging). `commit` comes from the environment variable `GIT_SHA` (injected by the factory staging; `src/config.ts` reads it trimmed as `Config.commit` and it reaches `createApp` through `Deps.commit`); it is «desconocido» if missing or empty |
| POST | `/api/contacto` | `multipart/form-data`; see §6.3. Responses 201 / 400 / 413 / 415 / 429 / 503 |
| GET | `/_next/static/*` | static files with `Cache-Control: public, max-age=31536000, immutable` |
| GET | `/*` | file from `web/out`; if it does not exist, `web/out/404.html` with **404** |

### 5.2 Pages (Next, static)

| Route | Shows | PRD |
|---|---|---|
| `/` | hero (headline + Llamar + WhatsApp), trust strip, catalogue (tray first), 4 steps, before/after with slider, "from" prices, reviews, ¿reparar o cambiar?, short FAQ (4-6), areas, form; LocalBusiness JSON-LD (+AggregateRating if there are reviews) | F1 |
| `/platos-de-ducha/` | long SEO page: H1 with «plato de ducha» and «Madrid», breadcrumbs, damage, anti-slip, colour change, materials, process, indicative price, summarised ¿reparar o cambiar?, service gallery, FAQ (≥5), CTA; Service + FAQPage + BreadcrumbList JSON-LD | F2 |
| `/servicios/[slug]/` | 8 pages generated with `generateStaticParams` from `servicios.json` (type `servicio`): problem, how, price/fallback, before/after, 2-4 FAQ, CTAs, 2-3 related; Service + BreadcrumbList | F3 |
| `/hoteles-y-comunidades/` | same service template (type `empresas`) + references block (if any) + WhatsApp for businesses | F3 |
| `/preguntas-frecuentes/` | all the FAQ by topic, collapsible; FAQPage | F4 |
| `/tarifas/` | "from" table per job + note «precio orientativo…»; fallback if not confirmed | F4 |
| `/antes-y-despues/` | gallery with a filter by service (client state); placeholders with «which photo goes there» | F4 |
| `/quienes-somos/` | way of working, years (if confirmed), warranty according to the table | F4 |
| `/zonas/` | Madrid city + municipalities | F4 |
| `/contacto/` | phone, WhatsApp, email, opening hours and form | F4/F5 |
| `/aviso-legal/`, `/privacidad/`, `/cookies/` | legal data from `negocio.json`; privacy with retention read from `config.ts` | F4 |
| `/404` | not-found page with CTAs | — |
| `/sitemap.xml`, `/robots.txt` | files generated by `scripts/seo-build.ts` from `rutas.ts` | F4 |

Common to all: header with menu, footer with legal links, **floating WhatsApp button** (client,
`usePathname()` → `mensajePorRuta`), unique title/description/canonical/Open Graph (`seo.ts`), `noindex`
in draft mode, cookie banner only if `ga4_id`.

## 6. Key business rules

### 6.1 Confirmed data (binding, PRD «Common rule»)
- `texto(dato, modo)`: if `confirmado && valor` → confirmed text; otherwise → fallback text from
  `textos.ts` (PRD table). `modo = 'pendientes'` shows `{{PENDIENTE}}` instead of the fallback
  where the table provides for it. `modo` is `pendientes` in `next dev` or if `MOSTRAR_PENDIENTES=1` in the build;
  `publico` in the normal build.
- Unconfirmed years ⇒ nothing is rendered. Warranty without a term ⇒ «Garantía por escrito» (+`{{PENDIENTE}}`
  in pendientes mode). Unconfirmed price ⇒ «Pide presupuesto gratuito» (+ WhatsApp button in the prices
  block). Materials with an unconfirmed `reparable` do not appear as repairable.
- Reviews: average rating and count computed from `resenas.json`; the same value feeds the visible block and
  `AggregateRating`. Without reviews, neither block nor AggregateRating.
- No component contains literal figures, deadlines or phone numbers: everything goes through `content.ts`.

### 6.2 Single contact
- One phone and one WhatsApp in `negocio.json`; `telLink`/`waLink` are the only way to build
  links. `waLink` uses `https://wa.me/<digits>?text=<encodeURIComponent(message)>`.
- `waLink` and `telLink` **throw** an `Error` on an invalid number: before rendering a contact
  button `esNumeroValido(numero)` is checked and, if it returns `false`, the button is not rendered (see §10 «Contracts»).
- Preloaded messages: per service page (`whatsapp_mensaje`), shower tray (mentions the page and
  asks for the photo), businesses, form confirmation, and a default one.

### 6.3 Form (`POST /api/contacto`)
Processing order (each step cuts the request short):
1. **Size**: Hono's `bodyLimit` at `foto_max_mb` + 1 MB of margin for fields ⇒ **413**. In addition, if
   the photo exceeds `foto_max_mb` ⇒ **413**.
2. **Per-IP limit**: the attempt is recorded in `envios_ip`; if there are already `limite_envios` (5) attempts from that
   IP in the last `ventana_min` (60) minutes ⇒ **429**, without storing or sending. IP from
   `getConnInfo`; `X-Forwarded-For` only if `TRUST_PROXY=1`.
3. **Honeypot** (`web` field, hidden with Astryx/`aria-hidden`, `tabindex=-1`): filled in ⇒ **201**
   identical to the success one, without storing or sending.
4. **Validation** with the shared zod schema (`web/src/lib/contacto.ts`): `nombre` 1-100 required;
   `telefono` required, spaces/dots/dashes are removed, `+34`/`0034` is accepted and 9 digits must remain
   starting with 6, 7, 8 or 9; `pieza` ∈ enum; `dano` optional (enum of damages or «otro»);
   `zona` ≤100; `mensaje` ≤2000; `privacidad` = `on` required; `pagina_origen` optional. Error ⇒
   **400** `{ error: 'validacion', campos: { <campo>: '<message in Spanish>' } }`.
5. **Photo** (optional, one): type by **magic bytes**, not by the `Content-Type` (JPEG `FF D8 FF`, PNG
   `89 50 4E 47`, WebP `RIFF….WEBP`, HEIC/HEIF `ftyp` with brand `heic|heix|hevc|mif1|msf1`). Anything else ⇒ **415**.
6. **Store** the photo in `DATA_DIR/fotos/<id>.<ext>` and a row in `peticiones`.
7. **Email** to `email_destino` with all the fields and the photo attached. If the SMTP send fails: the row
   and the photo are deleted (no request is left that the company has not seen) and **503**
   `{ error: 'envio' }` is returned. Success ⇒ `email_enviado_en` and **201** `{ ok: true }`.

Client side (`FormularioContacto` component, `'use client'`): same zod validation before sending,
10 MB and type warning before sending, `accept="image/jpeg,image/png,image/webp,image/heic,.heic"`
(camera or gallery), errors next to the field; response mapping: 400 → errors per field, 413/415 →
exact PRD messages, 429 → «Has enviado varias peticiones; llámanos o escríbenos por WhatsApp» with
both buttons, 5xx or network down → error with phone and WhatsApp **without emptying the form**, 201 →
confirmation with response deadline (table) and WhatsApp button.

### 6.4 Retention and deletion (GDPR)
- `retencion_dias` (90 by default) lives in `web/content/config.json`, with an override through the variable
  `RETENCION_DIAS`; `web/src/lib/config.ts` is the only function that reads it and it is used by **the
  privacy page (in the build) and the server**. Changing the value and regenerating changes the text.
- `borrarCaducadas` deletes rows of `peticiones` with `creada_en < ahora - dias` and their photo files,
  and rows of `envios_ip` older than the window. It runs at startup and every 24 h (`setInterval`
  with `unref`), and by hand with `pnpm limpieza`. With `dias = 0` it deletes everything older than `ahora`.
- The IP is never stored in clear (HMAC with `IP_SALT`).

### 6.5 Draft mode and SEO
- `datosFaltantes(negocio)` lists what is unconfirmed among: company name, tax ID, address, phone,
  warranty (term). If the list is not empty, the root layout emits `robots: noindex, nofollow` on all
  pages and `scripts/seo-build.ts` prints `⚠ MODO BORRADOR: faltan …`. With everything complete, neither
  `noindex` nor warning.
- `url_base` in `negocio.json` is the **only** base of the absolute SEO URLs: canonical, `sitemap.xml` and
  `robots.txt`. The server's `BASE_URL` no longer plays a part. Today it is `http://localhost:3000`; before publishing
  the production domain must be set (`https://…`).
- `sitemap.xml` (all the routes of `PAGES`, with `url_base`) and `robots.txt` (`Allow: /` + `Sitemap:`)
  are generated in postbuild (`scripts/postbuild.ts`); Next's dynamic `sitemap.ts` route is not used.
- One H1 per page; absolute canonical with `url_base` (`canonicalUrl` of `web/src/lib/site.ts`; the root layout
  emits it with `metadataBase` + `alternates.canonical: './'`, with a trailing slash); Open Graph per page.
- `tests/build/out.test.ts` checks that the canonical of each page, the `<loc>` of the sitemap and the `Sitemap:`
  line of robots share the `url_base` base, and that each `<loc>` is the canonical of its page.

### 6.6 Cookies
- Without `ga4_id` ⇒ no banner or script. With `ga4_id` ⇒ `BannerCookies` with «Aceptar» and «Rechazar» from the
  same component and variant; GA4 is injected only after «Aceptar»; the choice is stored in
  `localStorage` (technical, no consent needed).

## 7. Configuration (environment variables)

| Variable | Default | Use |
|---|---|---|
| `PORT` / `HOST` | `3000` / `127.0.0.1` | server |
| `DATA_DIR` | `./data` | `app.db` and `fotos/` |
| `WEB_DIR` | `./web/out` | static files served |
| `RETENCION_DIAS`, `FOTO_MAX_MB`, `LIMITE_ENVIOS`, `VENTANA_MIN` | `config.json` | F5 limits |
| `MAIL_TRANSPORT` | `smtp` | `smtp` or `file` (writes `.eml` into `DATA_DIR/outbox`, for E2E) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | `127.0.0.1`, `1025` (Mailpit) | email |
| `IP_SALT` | random per startup if missing (console warning) | IP hash |
| `TRUST_PROXY` | `0` | read `X-Forwarded-For` |
| `MOSTRAR_PENDIENTES` | `0` | build with `{{PENDIENTE}}` visible |
| `CONTENT_DIR` | `./web/content` | JSON folder read by `content.ts` (build tests with fixtures) |
| `GIT_SHA` | «desconocido» if missing | commit served at `/health` |

## 8. Test strategy

`pnpm test` (vitest) — server and logic, no network or browser:
- **Server over `app.request()`** with `createApp({ db: openDb(':memory:'), mailer: fakeMailer,
  dataDir: tmp, config, ahora: () => t, ipDe: () => '1.2.3.4' })`:
  - `/health` 200, also with `commit` (it is «desconocido» without `GIT_SHA`); non-existent route → 404 with HTML; `/tarifas/` serves the `index.html` of a fixture
    `WEB_DIR`.
  - `/api/contacto`: valid 201 (row in the DB, photo on disk, 1 email with attachment and all the fields);
    400 for empty name, invalid phone (`12345`, `5xxxxxxxx`), no privacy — with the field in
    `campos`; valid phones `612345678`, `+34 612 34 56 78`, `0034912345678`; 413 with a 10 MB+1 photo;
    415 with a PDF renamed to `.jpg`; HEIC accepted; honeypot → 201 with no row or email; 5 submissions → 201 and
    the 6th → 429 with no row or email; advancing the clock 61 min → 201 again; throwing mailer → 503 with no
    row or photo.
  - `borrarCaducadas`: with days 0 / old request the row and photo disappear; the recent one stays.
- **Pure logic of `web/src/lib`**: `texto()` in both columns of each row of the PRD table and in
  pendientes mode; `normalizarTelefono`; `waLink` (encoding); `datosFaltantes`; JSON-LD (FAQPage with
  the same questions as the page, AggregateRating absent without reviews and with the right average);
  `content.ts` validates the real JSON files of the repo; `rutas.ts` includes one route per service.
- **Components and pages** with `renderToStaticMarkup` (like the `python-fastapi-next` template):
  first card = shower tray; 4 steps in order and texts according to confirmed/unconfirmed (changing
  the injected content, without touching components); a service added in a fixture generates a card;
  reviews/references block absent with an empty list; a single H1; no loose styles.
- **Style guard** of D0 (§3).

`pnpm test:build` (vitest over `web/out` after `pnpm build`):
- All the routes of `rutas.ts` exist as HTML; `sitemap.xml` contains them; `robots.txt` exists.
- In all the HTML, any number shaped like a Spanish phone is the one from `negocio.json`.
- With the sample content (unconfirmed legal data) all pages carry `noindex`; with a complete fixture
  `negocio.json` (build with a fixture `CONTENT_DIR`), none.
- Unique title, description and canonical per page; parseable JSON-LD on each page that declares it.
- Without `ga4_id` there is no GA script or banner.

`pnpm e2e:staging` runs the same smoke test against an already running server (`E2E_BASE_URL`, by default
`http://127.0.0.1:8804`), without its own `webServer`; the target is decided by `src/e2e-target.ts`.

`pnpm e2e` (Playwright, Chromium, against `pnpm start` with `MAIL_TRANSPORT=file`):
- Mobile 360×740: headline, «Llamar» and «WhatsApp» visible without scrolling and ≥ 44×44 px; `href` `tel:` and
  `https://wa.me/`.
- No horizontal scroll at 320, 360, 768, 1024 and 1440 px on all routes.
- Before/after slider: touch drag and keyboard arrows change its value.
- FAQ: open/close with click and with Enter/Space.
- Gallery: filtering by service shows only its photos.
- Form: errors next to the field without sending; submission with a photo → confirmation and `.eml` in outbox with
  attachment; photo > 10 MB → warning before sending; server stopped → error with phone and WhatsApp and
  fields kept.
- Floating WhatsApp button present on all routes with a different message on a service vs the home page.
- Cookie banner: with a build with `ga4_id`, GA4 is not requested until «Aceptar».

Manual / outside `verify`: mobile Lighthouse ≥ 90 (`pnpm lighthouse` with the `lighthouse` package against
the local server, home page, shower trays and FAQ); schema.org validator; reception in Mailpit with
`MAIL_TRANSPORT=smtp`.

## 9. Limits (what is NOT built in the MVP)

- No per-district/municipality pages, no admin panel, no login, no blog, no
  calculator, no map, no Google reviews or paid APIs, no self-hosted analytics, no
  production deployment or domain (all of that is in «After the MVP»).
- No SSR, server actions or Next API routes (the static export does not support them).
- HEIC photos only travel as an attachment; the web only shows WebP from `web/public/fotos`.
- Requests are not queried from the web: they are received by email; the DB is only a local backup.
- No texts, names or photos from competitors are copied.

## 10. Contracts

### 10.1 `GET /health`
- `{ ok: true, app, commit }`; `commit` is `GIT_SHA` trimmed, or «desconocido» if missing or empty
  (details in §5.1).

### 10.2 Contact links (`web/src/lib/whatsapp.ts`)
- Valid number: 9-digit Spanish phone starting with 6-9; spaces and the prefixes
  `+34` and `0034` are accepted.
- `waLink(numero, mensaje)` returns `https://wa.me/<digits only>?text=<encodeURIComponent(mensaje)>` and
  **throws an `Error`** if the number is not valid.
- `telLink(numero)` returns `tel:+34XXXXXXXXX` and throws likewise, with the same error as `waLink`.
- `esNumeroValido(numero)` returns `boolean` with the same validation as `waLink` and `telLink`. Whoever renders
  a contact button calls it **first** and does not render the button if it returns `false`:

```ts
const href = esNumeroValido(n) ? waLink(n, mensaje) : null; // null → the button is not rendered
```
