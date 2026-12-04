# CONTEXT — Duchas 2

> Persistent memory of the product. Every agent reads it BEFORE acting. Short and true: if something changes,
> it changes here first. Sources: `docs/CONTEXT.md`, `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/decisions/`.

## What it is
Commercial website of `{{MARCA}}`, a Madrid company that **repairs and re-enamels shower trays** (main
service), bathtubs, tiles and sanitary ware **at home, with no building work and no dust**. Its job: make whoever
thinks the tray has to be replaced (building work, 865-1,200 €) understand in two minutes that it can be repaired
with a written guarantee, and send a photo by **WhatsApp**, call or fill in the form.

Measurable MVP goal: contacts (WhatsApp with photo, calls and submitted forms).

## Who it is for
- **Marta** (main avatar, `brain/avatar.md`): private customer in Madrid, on her phone, with the damaged tray
  in front of her. She wants to know whether it can be fixed, roughly how much it costs, and to send a photo
  without calling during working hours.
- **Javier** (secondary): maintenance at a hotel/residents' association; wants to renovate many bathtubs without
  closing rooms, references and a written guarantee.
- **The owner**: edits content in `web/content/*.json` without touching components; receives requests by email.

## Current status
- Phase: MVP (bootstrap done: brain, theme, data model and provisional home page). None of F1-F5 built.
- First mandatory task: **D0** (validate Astryx and write `docs/astryx-componentes.md`); it blocks F1, F2, F4 and F5.
- Production / staging URL: none (deployment is outside the MVP). Local: http://127.0.0.1:3000.

## MVP scope (PRD §3)
- D0 · Astryx validation (gate).
- F1 · full home page · F2 · shower trays page · F3 · 8 services + Hotels and residents' associations
- F4 · support (FAQ, Prices, Before and after, About us, Areas, Contact, legal pages, sitemap, draft mode, cookies)
- F5 · contact and conversion (WhatsApp per page, `tel:`, form with photo → SQLite + email, per-IP limit, automatic deletion)

## Stack (summary; detail in `brain/architecture.md`)
- Web: Next.js 16 static export + React 19 + **Astryx 0.7.16** (precompiled CSS, neutral theme with overrides,
  self-hosted Figtree) in `web/`.
- Server: Hono in `src/` (one process, one port): `/health`, `/api/*` (`POST /api/contacto`) and `web/out`.
- Data: content in JSON (`web/content/`, validated with zod); requests in SQLite `node:sqlite`
  (`DATA_DIR/app.db`), photos in `DATA_DIR/fotos/`.
- Mail: nodemailer (`file` by default, `smtp` → Mailpit locally).
- Tests: vitest (`app.request()`, pure logic, `renderToStaticMarkup`), vitest over `web/out`, Playwright.

## Common rule: confirmed data (binding)
Every lead time, price, figure or promise comes from `web/content` as `{ valor, confirmado }` and is only published
if `confirmado: true`; otherwise, the fixed alternative text from the PRD table (in local/dev, `{{PENDIENTE}}`).

| Data | Confirmed | Alternative |
|---|---|---|
| Quote lead time | «Presupuesto gratuito en 24 h» | «Presupuesto gratuito y sin compromiso» |
| Repair duration | «Reparado en unas horas» / «en el día» | «Sin obras ni polvo» |
| Reply to the form | «Te respondemos en menos de 24 h» | «Te respondemos lo antes posible» |
| Years of experience | «{N} años reparando baños» | not shown |
| Guarantee | «Garantía por escrito de {N} años» | «Garantía por escrito» (+ `{{PENDIENTE}}` in dev) |
| «Desde» price | «Desde {X} €» | «Pide presupuesto gratuito» |

## Glossary
| Term | Meaning |
|---|---|
| «Plato de ducha» | shower tray; main service; always first in the catalogue; own page `/platos-de-ducha/` |
| «Esmaltado» | re-enamelling: coating the piece with new enamel; full (whole bathtub) or partial |
| «Daños» | damage types: crack, knock, chip, hole, stains/rust, loss of gloss |
| «Antideslizante» / «cambio de color» | anti-slip and colour change: tray treatments with their own section |
| Precio «desde» | minimum indicative price; only published if confirmed |
| «Dato confirmado» | confirmed data: `{ valor, confirmado: true }` in the JSON files; the only thing that may be published as a figure or lead time |
| «Texto alternativo» | alternative text: fixed text that promises nothing, used when a data item is not confirmed (table above) |
| `{{PENDIENTE}}` | marker visible only in local/dev so the client sees what is missing |
| `{{MARCA}}` | trade name still pending; meanwhile the working name is «Duchas 2» |
| «Modo borrador» | draft mode: while legal data, phone or guarantee are missing, `noindex` everywhere and a warning in the build |
| «¿Reparar o cambiar?» | comparison block of cost/time/building work: repair versus replacement |
| «Cómo trabajamos» | how we work: 4 steps, photo by WhatsApp → quote → repair → guarantee |
| «Petición» | request: a form submission (name, phone, piece, damage, photo, area, message); table `peticiones` |
| «Pieza» | piece: `plato_ducha`, `banera`, `azulejos`, `otro` |
| Honeypot | hidden trap field; if it arrives filled in, the reply is 201 without storing or sending anything |
| «Retención» | retention: days that requests and photos are kept (90 by default, `retencion_dias`); the same value appears on the Privacy page |
| «Envío por IP» | per-IP submission: a form attempt recorded with the IP as an HMAC (`envios_ip`); 5 per IP every 60 min |
| «Hoteles y comunidades» | page for professional customers (hotels and residents' associations) with references |
| «Zonas» | areas: Madrid city and the municipalities of the metropolitan area (list only, no per-neighbourhood pages) |
| «La cinta» | the tape: visual signature, a cream masking tape with mono text that separates before/after (`brain/design.md`) |
| D0 | prior validation of Astryx: which component covers each piece (`docs/astryx-componentes.md`) |

## Tone
The UI speaks Spanish in the informal «tú», with short sentences (under 15 words), honest, with trade verbs. Never
«usted», no long texts that say nothing, no «soluciones integrales».

## Things NOT to do
- (2026-11-15) Do not publish prices, lead times, years, guarantees, repairable materials or reviews without `confirmado: true`.
- (2026-11-15) Do not invent reviews or references; without data, the block does not appear (and there is no AggregateRating).
- (2026-11-15) Do not write figures, lead times, phone numbers or legal texts inside components: everything comes from `web/content`.
- (2026-11-15) Do not show more than one phone number or more than one WhatsApp; build links only with `telLink`/`waLink`.
- (2026-11-15) Do not use loose `<div>`/`<span>`, hex, px, rem or `style=`; only Astryx components and tokens
  (hex only in `web/src/app/globals.css` and in the SVG illustrations with `var(--…)`). No other design system or UI library.
- (2026-11-15) Do not use SSR, server actions, API routes or Next middleware (static export).
- (2026-11-15) Do not serve customer photos over HTTP or store IPs in clear text.
- (2026-11-15) Do not add paid services (Google Places, Maps, Formspree, Resend…) or analytics without a banner.
- (2026-11-15) Do not build what was postponed: per-neighbourhood pages, admin panel, login, blog, calculator, map, deployment.
- (2026-11-15) Do not copy texts, names or photos from Repaban or other competitors, or use their names in metadata.
- (2026-11-15) Do not hide the «Llamar»/«WhatsApp» buttons below the fold on a 360 px phone.
- (2026-11-15) Do not show «PENDIENTE», «{{», «0 años» or counters without a figure in the public build.
- (2026-11-15) Do not edit published migrations in `src/db.ts`: they are only appended at the end.
