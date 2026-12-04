# Design brief — Duchas 2
Estado: aprobado

Approvable summary of the visual direction. The module-by-module detail and the full token block are in
`docs/DESIGN.md`; the competition that was read, in `docs/COMPETENCIA.md`. There are no staging screenshots of this
product in `runs/` or in `docs/ux-audit/`: the brief starts from the documents and from the websites opened on 2026-11-16.

## Goals and audience
- **Marta Gil, 47, Carabanchel.** She arrives from Google or Google Maps on her phone (360 px), standing in her
  bathroom, with the chipped shower tray in front of her and the idea that it has to be replaced (building work,
  dust, more than 1,000 €). She distrusts botched jobs and the portals that call her five times. **Verb: send the
  photo of the damage by WhatsApp.** Before that she needs to see three things: that it is repaired without building
  work, a believable before/after and an indicative price (or, without a confirmed price, «presupuesto gratuito a
  partir de una foto»).
- **Javier, maintenance at a 60-room hotel.** On the computer, comparing. He wants references,
  speed without closing rooms, a written guarantee and an invoice. Verb: ask for a business quote.
- **Measurable goal:** contacts (WhatsApp with photo as the main one, call, form). At 360 × 740 the
  home page shows the headline, the image and «Manda la foto por WhatsApp» + «Llamar» without scrolling.
- **What leads on each screen:** home → the answer «tu plato se repara» and the WhatsApp button;
  shower trays → recognising your own damage in the grid of 6 damage types; service → problem + CTA; hotels →
  «sin cerrar habitaciones» and guarantee; prices → the table; before and after → the filtered grid; contact →
  WhatsApp, then the form.

## Competition and references
Actually opened on 2026-11-16 (the full profiles of 8 Madrid competitors are in `docs/COMPETENCIA.md`):
- https://duchate.es/ — structure: the home page rhythm (benefits → sliding before/after → 4 steps →
  testimonials → guarantees → FAQ → form) and the fixed bottom «Llamar» bar on mobile. It is the substitute (replacing
  a bathtub with a shower): we beat it with the argument «no hace falta cambiarlo» and without recycling photos across jobs.
- https://www.redesban.es/tarifas/ — tone and information: the only Madrid competitor that publishes «desde»
  prices and accepts up to 3 photos in the form. We take the clear price table and the photo as an input;
  we leave out its areas by postcode, the «usted» in the footer and the typos.
- https://www.miraclemethod.com/ — hierarchy and tone: «Refinishing beats replacement» as the headline and the
  before/after right below the hero, plus the time/savings/result comparison that becomes our
  «¿Reparar o cambiar?». We do not take its franchise figures or its two phone numbers.
- https://www.mendabath.co.uk/ — use of imagery and trust: a European enamel repair specialist that
  separates shower trays as a service of its own, shows a photo of its real team and a before/after matched to the
  same framing. We take «equipo real + par con el mismo encuadre» and the guarantee with a period next to the service.
- https://www.bathfitter.com/us-en/ — header structure: phone as clickable text at the top and a row of
  4 advantages with icons below the hero. We reject its offer banners (one already expired when we opened it) and the
  lifestyle photos.

How we stand apart: nobody in Madrid makes the shower tray the protagonist, nobody compares with the cost
of replacing it, Repaban shows 4 phone numbers and none says what happens to the photo you send. Us: the tray is the
headline, a single number across the whole site and «guardamos tu foto N días» next to the button.

## Screen structure and hierarchy
1. **Home `/`** — leads: hero with the tape «MADRID · PLATOS DE DUCHA, BAÑERAS Y AZULEJOS», H1 «Tu plato de ducha
   se repara. Sin obras.», image of the tray split by the tape, and WhatsApp + Llamar. Then: strip of 4
   commitments → before/after → «¿Reparar o cambiar?» → how we work (4 steps) → services (tray first, large) →
   indicative prices → reviews (only if they exist) → FAQ 4-6 → areas → form → footer. Hidden:
   history and technique.
2. **Shower trays** — the grid of 6 damage types after the hero leads; then the SEO sections per damage with a CTA every
   two, confirmed materials, tray gallery, compact comparison, process, price, FAQ ≥ 5 and closing.
3. **Service (template for 8)** — problem + CTA at the top; how, price, before/after, 2-4 FAQ and related.
4. **Hotels and residents' associations** — the promise «sin cerrar habitaciones», how we work floor by floor,
   references (if there are none, not shown), guarantee, before/after and «Cuéntanos cuántas bañeras y cuándo».
   Private-customer prices are hidden.
5. **Prices, Before and after, FAQ, Areas, About us, Contact, legal pages and 404** — one idea per page; the
   table, the filter or the form leads and the commercial text goes below.

On every page: fixed header with brand and «Llamar», and a floating WhatsApp button at the bottom right that leaves a
bottom margin so it covers neither text nor «Enviar petición», and hides while the hero CTA is in view.

## UI/UX templates and adaptation
(URLs of the gallery templates in `docs/COMPETENCIA.md` › Referencias de diseño.)
- **Local service landing page with a fixed contact bar** (Dúchate pattern): adapted to a single floating
  WhatsApp button instead of two fixed buttons, because the full bar covers text at 360 px.
- **Hero «reparar gana a cambiar»** (Miracle Method and the NuFinishPro service page): instead of a catalogue
  bathroom photo, Marta's damage split vertically by the masking tape («ANTES · DESPUÉS»).
- **Before/after module** («Before / After – Home Renovation» template by Swiper Studio): service
  and damage label over the image; the slider handle is a strip of tape; the template's dark background → light
  porcelain. With keyboard (arrows) and with the finger.
- **Row of advantages with icons** (Bath Fitter): 4 verifiable commitments without unconfirmed figures (written
  guarantee, no building work or dust, a single phone number, hotels and residents' associations).
- **Astryx components** (`@astryxdesign/core` 0.7.16, `theme-neutral` theme with overrides): `Layout`, `Stack`,
  `Heading`, `Text`, `Link`, `Button` (a single primary per screen, and it is WhatsApp), `Card`, `Badge`, `Banner`,
  `Table`, `Field`, `TextInput`, `TextArea`, `Select`, `Checkbox`, `SegmentedControl` (piece type),
  `Selector` (gallery filter), `Image`, `EmptyState` (empty gallery and 404), `Drawer` (mobile menu).
  Own compositions with those primitives and tokens only: `CintaEtiqueta`, `DeslizadorAntesDespues`,
  `PasosTrabajo`, `TablaRepararCambiar`, `FranjaConfianza`, `TarjetaServicio`, `BotonFlotanteWhatsApp`,
  `FormularioContacto` + `CampoFoto`, `IlustracionSvg`.

## Palette
Light theme of warm porcelain with deep teal; it is not the generic dark website. Values set on the
Astryx variables (full table and the system dark mode in `docs/DESIGN.md` › Tokens). Contrasts
computed with the WCAG 2.x relative luminance (sRGB).

| Token | Hex | Contrast |
| --- | --- | --- |
| surface-0 (`--color-background-body`) | #FBFAF6 | — (freshly enamelled porcelain) |
| surface-1 (`--color-background-muted`) | #F3F0E7 | — (grout, alternating sections) |
| card (`--color-background-card`) | #FFFFFF | — (cards on surface-1) |
| ink-1 (`--color-text-primary`) | #13201E | 16.0:1 on surface-0 · 14.7:1 on surface-1 |
| ink-2 (`--color-text-secondary`) | #36443F | 9.8:1 on surface-0 · 9.0:1 on surface-1 |
| ink-3 (`--color-icon-secondary`, help texts) | #56635F | 6.0:1 on surface-0 · 5.5:1 on surface-1 |
| brand (`--color-accent`) | #0A6E64 | 5.9:1 on surface-0 · white text on top 6.1:1 |
| brand-text (`--color-text-accent`, links) | #08574F | 8.1:1 on surface-0 · 6.8:1 on brand-soft |
| brand-soft (`--color-accent-muted`) | #D5ECE7 | ink-1 on top 13.6:1 |
| tape (`--color-tape`, signature only) | #F1DA94 | text #13201E on top 12.1:1 |
| edge-3 (`--color-border-emphasized`, controls) | #7F8A86 | 3.4:1 on surface-0 (≥ 3:1 for controls) |
| ok (`--color-success`) | #3B7A12 | 5.1:1 on surface-0 |
| warn (`--color-text-warning`) | #8C5A00 | 5.6:1 on surface-0 |
| bad (`--color-error`) | #B3261E | 6.3:1 on surface-0 |

- Rejected: WhatsApp green #25D366 with white text (2.0:1). The WhatsApp button is `brand` with the glyph.
- The competition holds medium blue (Repaban #1B7CD4) and bright green (Mister Ducha #049B44); deep teal
  stays in the «agua» family that conveys trust in the bathroom without being mistaken for anyone.
- No gradients; a single soft shadow (`--shadow-1`) on the floating button and the hero CTA.

## Typography
- **Headlines: Archivo** (variable, SIL OFL licence, self-hosted with `@fontsource-variable/archivo`), weights
  700-800: a sturdy grotesque that reads like the lettering on a tradesman's van.
- **Body: Figtree** (variable, SIL OFL, `@fontsource-variable/figtree`), 400 and 600; native to the Astryx
  neutral theme.
- **System mono** (`ui-monospace, "SF Mono", Consolas`) only on the tape, «PASO N» and the «Desde X €».
- **Mobile / desktop scale (px, line height):** body 16/16 (1.55) · large text 19/19 (1.5) · H3 20/24
  (1.3) · H2 26/34 (1.2) · hero H1 34/52 (1.1) · footer and help texts 14/14 (1.45), never for the main
  informational text. Reading measure 65ch in long text and legal pages. Buttons ≥ 48 px tall.

## Images and iconography
- **Real client photos** (own, with a signed usage release; 4:3, ≥ 1600 × 1200, bathroom light without flash,
  same framing before and after; `pnpm fotos` converts them to WebP 1200 × 900 / 600 × 450):
  - Home and shower trays: overhead pair of a chipped tray, with the drain visible.
  - Shower trays: 3-6 pairs per damage type (crack, knock, rust, loss of gloss, anti-slip, colour).
  - Services and Before and after: 2-4 pairs per service.
  - How we work: the tape in place around the tray before enamelling.
  - About us and Hotels: the enameller at work (without showing their face if they prefer), the guarantee certificate without
    personal data and 1-3 renovated hotel bathrooms.
- **Until they arrive:** own SVG illustrations (licence: the project's) with the palette — «Plato partido» in
  the hero, 6 damage types, service icons, 4 for the strip, repair versus replace, area rings. Those that
  take the place of a job carry the «ILUSTRACIÓN» tape and the caption «Pronto, fotos reales de este trabajo»:
  they are never presented as real jobs. Gallery without pairs: `EmptyState` with WhatsApp. No grey gaps.
- **Forbidden:** stock photos (Unsplash included) of luxury bathrooms and photos from other companies.
- **Interface icons:** Astryx's own (phone, menu, arrow); trade icons, own SVGs with a 2 px `ink-1`
  stroke. The WhatsApp glyph is used according to Meta's brand guidelines.
- **Logo:** `{{MARCA}}` in Archivo 800 preceded by a tray seen from above in `brand`, with the drain in
  white and a strip of tape.

## Tone of the texts and what it must not look like
- **How it speaks:** Spanish in the informal «tú», sentences under 15 words, trade verbs («reparamos», «esmaltamos», «te
  decimos»). Honest: no lead time, price, year or guarantee period that the client has not confirmed; without
  data, the PRD alternative text is used («Presupuesto gratuito y sin compromiso», «Te respondemos lo antes
  posible»).
- **Buttons:** «Manda la foto por WhatsApp» · «Llamar» · «Manda la foto del tuyo» · «Enviar petición» ·
  «Ver todos los trabajos».
- **Messages:** photo help «Con una foto del daño te decimos si tiene arreglo. Máximo 10 MB.» · error «El
  teléfono tiene que tener 9 cifras.» · failure «No hemos podido enviar tu petición. No has perdido nada: llámanos o
  mándanos la foto por WhatsApp.» · confirmation «Recibido. Te respondemos lo antes posible.» · privacy next to
  the button «Tu foto solo la vemos nosotros y se borra a los 90 días».
- **It must not look like:** the generic dark website of identical cards and neon accent; an agency template with
  «soluciones integrales»; a catalogue spa with stock photos; a hardware store with offer banners and
  empty counters; a quotes portal that asks for data before showing anything. It must look like a well-run
  neighbourhood trade: light, clean porcelain, the tape in place and the work on show.
