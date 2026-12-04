# CONTEXT — Duchas 2 (draft of the product brain)

## What it is

Commercial website of `{{MARCA}}`, a Madrid company that **repairs and enamels shower trays** (main
service), bathtubs, tiles and sanitary ware **at home, with no building work or dust**. Its job: to make someone who believes
they must replace the tray (building work, 865-1,200 €) understand in two minutes that it can be repaired with a written
warranty, and send a photo through **WhatsApp**, call or fill in the form.

## Who it is for

- **Marta** (main avatar): private individual in Madrid, on a phone, with the damaged tray in front of her.
  She wants to know whether it can be fixed, roughly how much it costs and to send a photo without calling during working hours.
- **Javier** (secondary): hotel/community maintenance; wants to renovate many bathtubs without closing
  rooms, references and a written warranty.
- **The owner**: edits content in `web/content/*.json` without touching components; receives requests by email.

## Glossary

| Term | Meaning |
|---|---|
| Shower tray | main service; always first in the catalogue; own page `/platos-de-ducha/` |
| Enamelling | coating the piece with new enamel; full (whole bathtub) or partial |
| Damage | crack, knock, chip, perforation, stains/rust, loss of gloss |
| Anti-slip / colour change | tray treatments that have a section of their own |
| «Desde» price | indicative minimum amount; only published if confirmed |
| Confirmed data | `{ valor, confirmado: true }` in the JSON files; the only thing that can be published as a figure or deadline |
| Fallback text | fixed text that promises nothing, used when a datum is not confirmed (PRD table) |
| `{{PENDIENTE}}` | marker visible only locally/in dev so the client sees what is missing |
| `{{MARCA}}` | pending trade name |
| Draft mode | while legal data, phone or warranty are missing: `noindex` everywhere and a build warning |
| ¿Reparar o cambiar? | comparison block cost/time/building work: repair versus replacement |
| Cómo trabajamos | 4 steps: photo via WhatsApp → quote → repair → warranty |
| Request | form submission (name, phone, piece, damage, photo, area, message) |
| Honeypot | hidden trap field; if it arrives filled in, success is returned without storing or sending |
| Retention | days that requests and photos are kept (90 by default); the same value appears in Privacy |
| Hoteles y comunidades | page for professional clients with references |
| Zones | Madrid city and municipalities of the metropolitan area (list only, no per-neighbourhood pages) |
| D0 | prior Astryx validation: which component covers each piece (`docs/astryx-componentes.md`) |

## Stack

`node-hono-next` (proposed, see `docs/decisions/0001-stack.md`): Next.js 16 with static export +
React 19 + Astryx 0.7.16 (precompiled CSS, neutral theme, self-hosted Figtree) in `web/`; Hono
server in `src/` that serves `web/out`, `/health` and `POST /api/contacto`; SQLite (`node:sqlite`) and photos in
`DATA_DIR`; email with nodemailer (Mailpit locally). Tests: vitest (`app.request()`, logic and
`renderToStaticMarkup`), vitest over `web/out` and Playwright. Details in `docs/ARCHITECTURE.md`.

## Tone

The informal «tú», short sentences, honest. No «usted», no long texts that say nothing.

## Things NOT to do

- Do not publish prices, deadlines, years, warranties, repairable materials or reviews without `confirmado: true`.
- Do not invent reviews or references; without data, the block does not appear (and there is no AggregateRating).
- Do not write figures, deadlines, phone numbers or legal texts inside components: everything comes from `web/content`.
- Do not put more than one phone or more than one WhatsApp; build links only with `telLink`/`waLink`.
- Do not use loose `<div>`/`<span>`, hex, px, rem or `style=`; only Astryx components and tokens.
  Do not add another design system or UI libraries.
- Do not use SSR, server actions, API routes or middleware of Next (static export).
- Do not serve customer photos over HTTP or store IPs in clear.
- Do not add paid services (Google Places, Maps, Formspree, Resend…) or analytics without a banner.
- Do not build what is postponed: per-neighbourhood pages, admin panel, blog, calculator, map, deployment.
- Do not copy texts, names or photos from Repaban or other competitors, or use their names in metadata.
- Do not hide the «Llamar»/«WhatsApp» buttons below the fold on a 360 px phone.
