# Design — Duchas 2

Date: 2026-11-14 · Design direction · Sources: `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/research.md`,
`docs/COMPETENCIA.md`. Stack `node-hono-next` with **Astryx 0.7.16**: point 9b applies (Astryx theme +
overrides), not the `--surface-*`/`--ink-*` block of `node-hono-sqlite`. The names `surface/ink/edge/brand`
in this document are **palette names**; the «Tokens» section says which Astryx variable each one maps to.

## Brief sheet

- **Type of website:** services (winning customers for a trade). It has an informative part (FAQ, rates,
  long shower tray page) that **serves lead capture**: capture rules.
- **Industry and scope:** repair and enamelling of sanitary ware (shower trays first; bathtubs, tiles)
  for private individuals and, second, hotels and communities. Local: Madrid city and metropolitan area.
- **Avatar and moment:** Marta, 47, arrives **from Google on her phone, standing in her bathroom**, with the chipped
  tray in front of her and the belief that it must be replaced. Secondary: Javier (hotel), on a computer,
  comparing and looking for references and warranty.
- **Measurable goal:** contacts — WhatsApp with a photo (main), calls and submitted forms. Each
  page and module is judged by whether it brings someone closer to one of those three touches.
- **Secondary goals:** rank for the long tail of the shower tray (nobody occupies it); dismantle «hay
  que cambiarlo» with «¿Reparar o cambiar?»; convey trust with a single phone, written warranty and
  real photos; give Javier a page he can forward to his management.
- **Keywords:** plato de ducha desconchado arreglar · reparar plato de ducha (resina / carga mineral)
  Madrid · plato de ducha agrietado · esmaltar plato de ducha precio · renovar plato de ducha sin obra ·
  cambiar plato de ducha o repararlo · esmaltar bañera Madrid / precio · esmaltado hoteles Madrid.

## Intent

- **Who for:** Marta in her bathroom with one hand on the phone. What rules each screen is the answer
  to «¿se arregla?» and the button to send the photo. What is hidden: company history, technique,
  secondary services — they are there, but lower down.
- **Verb:** *send the photo*. Everything else (indicative price, comparison, warranty, before/after)
  exists so that she dares to send it.
- **How it should feel:** like the freshly enamelled tray — **warm porcelain, clean gloss, craft on
  display**. Neither a catalogue spa nor a hardware shop: the assurance of someone who has prepared the surface well,
  put the tape on and leaves no stains.

## Competition

(Summary of `docs/COMPETENCIA.md`: 6 direct competitors and 2 of the substitute, read on 2026-11-14.)
- They all say «sin obras ni polvo» and show a phone and before/after: **we look alike** there, because it is
  what makes a serious trade website recognisable.
- Nobody has the shower tray as the protagonist; Google returns no company for «plato de ducha
  desconchado arreglar». **Difference 1:** the tray is the headline, the first image and the first card.
- Only Redesban publishes prices; nobody compares with the cost of replacing it (Mister Ducha: 1,700 €; Cronoshare
  865-1,200 €). **Difference 2:** «¿Reparar o cambiar?» on the home page.
- Repaban shows 4 phone numbers and Mister Ducha 2. **Difference 3:** a single number, the same everywhere.
- Only Dúchate (the substitute) gives a warranty with a term; nobody says what happens to the photo you send.
  **Difference 4:** warranty with a term when confirmed and «guardamos tu foto N días» next to the button.
- Dúchate has the best mobile contact bar and the best home page rhythm: we adapt it.
- Colour: the verified competition uses medium blue (Repaban #1B7CD4) and vivid green (Mister Ducha #049B44);
  the sector uses «water» blue. **We stay in the water family but in a deep teal** and warm porcelain
  whites: it looks like the bathroom and is not confused with anyone.
- What we do not do even if others have it: kit shop, offer banners, counters without a figure, blog
  (postponed by the PRD).

## Pages and modules

### Site map

| Page | Route | Goal with respect to the brief sheet |
|---|---|---|
| Home | `/` | Capture: that Marta sends the photo or calls in < 2 min |
| Shower trays | `/platos-de-ducha/` | Rank for the long tail of the tray and convert that visit (WhatsApp preloaded with «plato de ducha») |
| 8 services | `/servicios/[slug]/` | Rank each service and convert with its own message |
| Hotels and communities | `/hoteles-y-comunidades/` | Give Javier something to take to his management and a business WhatsApp |
| Rates | `/tarifas/` | Answer «cuánto cuesta» (search «esmaltar bañera precio») without sending to a portal |
| Before and after | `/antes-y-despues/` | Convince with results filterable by service |
| FAQ | `/preguntas-frecuentes/` | Rank questions and remove doubts before contact |
| Areas | `/zonas/` | Answer «¿venís a mi barrio?» and rank «Madrid + municipality» |
| About us | `/quienes-somos/` | Trust: way of working, warranty, years if confirmed |
| Contact | `/contacto/` | Convert whoever has already decided: phone, WhatsApp, opening hours, form |
| Legal | `/aviso-legal/`, `/privacidad/`, `/cookies/` | Comply with LSSI/GDPR; privacy says how long the photo is kept |
| 404 | — | Recover the visit: CTAs and links to tray and services |

- **We would be missing** with respect to the competition a «Tarifas» (only Redesban) and a page of our own for the tray
  (nobody): we have them. **We do not do** a shop (Redesban), promotions (Mister Ducha) or blog (postponed): they do not
  serve the MVP goal.

Notation of the tables: **Obj.** rank · trust · results · convert · inform · guide.
**Weight** = number of mobile screens (360 × 740) it takes up. **CTA** = which action is seen on that screen. On all
screens there is also a fixed header with «Llamar» and the floating WhatsApp button (see patterns).

### Home (Portada) `/` — «Tu plato de ducha se repara. Sin obras.»

Order: what leads to contact goes first; the text that ranks goes after, but it exists. With respect to the
list in `ARCHITECTURE.md` §5.2, before/after and «¿Reparar o cambiar?» are **moved forward** (the PRD does not fix the
order of the home page except that of the 4 steps): first the result and the comparison that dismantles Marta's
belief, then the process.

| # | Module | Obj. | Type · weight | Content (and what is seen without the datum) | CTA |
|---|---|---|---|---|---|
| 1 | Hero | convert | visual + headline · 1 | Tape label «MADRID · PLATOS DE DUCHA, BAÑERAS Y AZULEJOS»; H1 «Tu plato de ducha se repara. Sin obras.»; subtitle «Lo esmaltamos en tu baño, sin polvo y con garantía por escrito. Mándanos una foto y te decimos si tiene arreglo.» (deadlines only if confirmed: «Reparado en unas horas»). Image: real before/after pair of the tray split by the tape; without photos: SVG illustration «Plato partido» (see Images). Privacy line under the buttons: «Tu foto solo la vemos nosotros y se borra a los {retencion_dias} días». | WhatsApp «Manda la foto por WhatsApp» (primary) + «Llamar» (secondary), both without scrolling at 360 px |
| 2 | Trust strip | trust | figures/list · 0.4 | 4 commitments with an SVG icon: «Garantía por escrito» (+ «de N años» if confirmed), «Sin obras ni polvo», «Un solo teléfono, siempre el mismo», «Trabajamos para hoteles y comunidades». «N años reparando baños» is added only if `anios` is confirmed; never an empty counter. | — (hero CTA still visible at the end of screen 1) |
| 3 | Before and after | results | visual · 1 | Slider with a pair of the tray (main service), label «Plato de resina · desconchón». Below, 3 thumbnails of other services and the link «Ver todos los trabajos». Without photos: SVG before/after illustration labelled «Ilustración» (never somebody else's photo). | «Manda la foto del tuyo» (WhatsApp, button under the slider) |
| 4 | ¿Reparar o cambiar? | convince/inform | short table · 0.8 | 3 rows (cost, time, building work) × 2 columns («Reparar» with tape header, «Cambiar»). Figures from `comparativa.json`, confirmed only; without figures, only time and building work («Sin obras ni polvo» vs «Obra, escombro y alicatado»). Source of the replacement cost in small print. | «¿Se puede reparar el tuyo? Mándanos la foto» |
| 5 | Cómo trabajamos | convert | numbered list · 0.9 | 4 steps in PRD order: photo via WhatsApp → quote → repair → warranty. Number on tape «PASO 1». Texts according to the confirmed data table. | Step 1 is itself a WhatsApp button |
| 6 | Services | guide/rank | cards · 1.5 | Large card 1: «Reparación y esmaltado de platos de ducha» with illustration and the 3 damages it repairs. The rest: compact cards (SVG icon, name, a line of `resumen`, «desde» price or «Pide presupuesto gratuito»). Hoteles y comunidades at the end with its own tone. | Each card links to its page |
| 7 | Indicative prices | inform | list of figures · 0.6 | 3-4 jobs with «Desde X €» in large mono and the note «precio orientativo; el presupuesto final depende del daño». Without confirmed prices: a single block «Presupuesto gratuito y sin compromiso a partir de una foto». Link to Rates. | WhatsApp (mandatory by PRD if there are no prices) |
| 8 | Reviews | trust | quote + figures · 0.8 | Large average rating (mono), number of reviews, 3 reviews with name, neighbourhood and date; link «Escribir una reseña». **Without reviews, the block does not exist** (PRD). | — |
| 9 | FAQ (4-6) | inform/rank | accordion · 1 | Questions with `en_portada`: «¿se puede reparar o hay que cambiarlo?», «¿cuánto cuesta?», «¿cuánto tiempo estoy sin ducha?», «¿qué garantía?», «¿qué materiales?», «¿qué hacéis con mi foto?» | Link «Todas las preguntas» |
| 10 | Areas | inform/rank | list + graphic · 0.7 | «Trabajamos en Madrid capital y estos municipios», districts and municipalities from `zonas.json` in two groups with the SVG ring diagram. | «¿No ves tu zona? Pregúntanos por WhatsApp» |
| 11 | Form | convert | form · 2 | Title «¿Prefieres escribirnos?»; PRD fields in this order: piece (segmented buttons with icon), photo, phone, name, area, damage, message, privacy. Response according to the table («Te respondemos lo antes posible»). | Send (secondary button: the primary is still WhatsApp) |
| 12 | Footer | guide | links · 0.8 | Brand, phone, WhatsApp, email, opening hours, services, legal links, «Guardamos tu foto {N} días». | — |

### Shower trays `/platos-de-ducha/` — «Reparación y esmaltado de platos de ducha en Madrid»

A ranking page that converts: the first block converts, the long blocks rank and every
two screens there is an inline CTA.

| # | Module | Obj. | Type · weight | Content | CTA |
|---|---|---|---|---|---|
| 1 | Breadcrumbs + hero | convert | headline + visual · 1 | Breadcrumbs «Inicio › Platos de ducha»; H1 «Reparación y esmaltado de platos de ducha en Madrid»; subtitle «Grietas, golpes, desconchones y óxido: lo reparamos en tu baño, sin cambiar el plato.»; image of the most searched damage (chip) with the tape. | WhatsApp with message «Hola, vengo de la página de platos de ducha. Os mando una foto del daño» + Llamar |
| 2 | ¿Qué le pasa a tu plato? | rank/guide | grid of 6 damages · 1 | Crack, knock, chip, perforation, stains/rust, loss of gloss; each with a mini SVG illustration and a link to its section. Marta recognises her damage at a glance. | — |
| 3 | Sections per damage | rank | long text · 3-4 | One H2 per damage that answers the search («¿Se puede arreglar un plato de ducha agrietado?»), 80-150 words, mini illustration, «what we do» in 3 lines. Every 2 sections, a CTA line. | Inline CTA every 2 sections |
| 4 | Anti-slip and colour change | rank/inform | text + swatches · 0.8 | Two H2; colour swatches as chips (only if the client confirms colours; otherwise text without swatches). | — |
| 5 | Materials we repair | inform | list · 0.5 | Resin, mineral filler, acrylic, ceramic, stone… only the confirmed `reparable` ones; the rest do not appear. | — |
| 6 | Tray before and after | results | visual · 1.2 | Gallery only of `servicio: plato-ducha` (slider + 3-6 pairs). | «Manda la foto del tuyo» |
| 7 | ¿Reparar o cambiar? (summary) | convince | table · 0.6 | Same component as the home page, compact version. | — |
| 8 | Process | inform | numbered list · 0.7 | The 4 steps (same component as the home page) with brief technical detail: prepare, prime, enamel, cure («{plazos.uso_ducha}» or «Te decimos cuándo puedes usar la ducha»). | Step 1 = WhatsApp |
| 9 | Indicative price | inform | figure · 0.4 | «Desde X €» if confirmed; otherwise «Pide presupuesto gratuito». | WhatsApp |
| 10 | Tray FAQ (≥ 5) | rank | accordion · 1 | How long it lasts, when to use the shower, materials, anti-slip, knock/chip and rust. | — |
| 11 | Closing | convert | contact block · 0.6 | «¿Tu plato tiene arreglo? Te lo decimos con una foto.» + WhatsApp + Llamar + link to form. Related: bathtubs, partial enamelling, perforated and rust. | WhatsApp + Llamar |

### Service `/servicios/[slug]/` (template, 8 pages)

| # | Module | Obj. | Type · weight | Content | CTA |
|---|---|---|---|---|---|
| 1 | Breadcrumbs + hero | convert | headline + visual · 1 | H1 with the service and «Madrid»; `problema` in one sentence; large icon/illustration of the service or real photo. | WhatsApp with `whatsapp_mensaje` + Llamar |
| 2 | What problem it solves | rank | long text · 1 | `problema` developed, H2 with the search. | — |
| 3 | How we do it | inform | numbered list · 0.7 | `como` (steps) with the tape on the numbers. | — |
| 4 | Price | inform | figure · 0.3 | «Desde X €» or fallback text. | WhatsApp |
| 5 | Before and after | results | visual · 1 | Pairs of the service or labelled illustration. | «Manda la foto» |
| 6 | Questions (2-4) | rank | accordion · 0.7 | `faqs` of the service. | — |
| 7 | Related + closing | guide/convert | cards · 0.8 | 2-3 related services and contact block. | WhatsApp + Llamar |

### Hotels and communities `/hoteles-y-comunidades/`

| # | Module | Obj. | Type · weight | Content | CTA |
|---|---|---|---|---|---|
| 1 | Hero | convert | headline · 1 | H1 «Renovamos bañeras de hotel sin cerrar habitaciones»; subtitle with the promise (room ready the same day only if confirmed). | Business WhatsApp + Llamar |
| 2 | How we work with hotels | inform | list · 1 | Planning by floors, agreed schedule, no rubble, certificate per piece. | — |
| 3 | References | trust | logos/quotes · 0.8 | `referencias.json`; empty ⇒ the block does not appear. | — |
| 4 | Written warranty | trust | text + document · 0.5 | Warranty with term/conditions according to the table; photo of the certificate if it exists. | — |
| 5 | Before and after | results | visual · 1 | Pairs of bathtubs. | — |
| 6 | Closing | convert | contact · 0.6 | «Cuéntanos cuántas bañeras y cuándo». | Business WhatsApp + Llamar + form |

### Support pages

| Page | Modules in order (obj. · type · content) | CTA |
|---|---|---|
| Rates | 1 H1 «Precios orientativos de reparación y esmaltado» + note (inform · text); 2 table job / «desde» / what is included (inform · table; unconfirmed ⇒ «Pide presupuesto gratuito»); 3 what raises or lowers the price (rank · list); 4 «¿Reparar o cambiar?» (convince · table); 5 closing | WhatsApp in the table header and in the closing |
| Before and after | 1 H1; 2 filter by service (guide · Selector); 3 grid of pairs (results · visual; placeholder ⇒ labelled illustration; empty ⇒ Astryx `EmptyState` with title «Aún no hemos subido fotos de este trabajo.», description «Mándanos la tuya y te decimos qué podemos hacer.» and WhatsApp); 4 closing | «Manda la foto del tuyo» |
| FAQ | 1 H1; 2 topics as anchors; 3 accordions per topic (rank); 4 «¿No está tu pregunta?» | WhatsApp |
| Areas | 1 H1 «Zonas donde trabajamos en Madrid»; 2 SVG ring diagram; 3 districts; 4 municipalities; 5 closing | «¿No ves tu zona? Pregúntanos» |
| About us | 1 H1; 2 way of working (trust · text + photo of the team or tool illustration); 3 warranty (trust); 4 years (only if confirmed); 5 closing | WhatsApp + Llamar |
| Contact | 1 H1 «Mándanos una foto y te decimos si tiene arreglo»; 2 three channels in cards (large WhatsApp, phone + opening hours, email); 3 form; 4 what happens next (3 steps) and retention | Primary WhatsApp |
| Legal | H1 + long text with reading measure; privacy with `{retencion_dias}` | — |
| 404 | «Esta página no existe, pero tu plato sí tiene arreglo» + WhatsApp + links to tray, services, contact | WhatsApp |

**Questions we answer and the competition does not:** is the tray repaired (not just the bathtub)? · how much does it cost compared with
replacing it? · how long without a shower? · what happens to my photo? · which is the right number? · what warranty,
how long and what does it cover? **Trust signals from day one** (without client data): written
warranty, a single phone, photo retention with its term, «sin obras ni polvo», complete legal pages.

## Design references

(Detail and URL in `docs/COMPETENCIA.md` › «Design references».)

| Our page / module | Starts from | What is adapted |
|---|---|---|
| Home page: general rhythm | R3 Dúchate (https://duchate.es/) | Benefits → before/after → process → reviews → warranties → FAQ → form; we add «¿Reparar o cambiar?» and prices |
| Hero (home and tray) | R2 Miracle Method (https://www.miraclemethod.com/) + R1 NuFinishPro (https://nufinishpro.com/services/bathtub-refinishing/) | «Repair beats replace» as the headline; double CTA; our image is Marta's damage split by the tape |
| Fixed header + floating button | R4 Bath Fitter (https://www.bathfitter.com/us-en/) + R3 Dúchate | Phone as clickable text in the header; fixed action at the bottom, which in our case is WhatsApp |
| Trust strip | R4 Bath Fitter (4 icons) + R1 (logos + warranty) | 4 commitments with an icon of our own, no unconfirmed figures |
| Before and after | R5 Swiper Studio (https://studio.swiperjs.com/templates/before-after-home-renovation) + R2 | Service and damage label, «ANTES/DESPUÉS» on tape, slider with a tape handle |
| ¿Reparar o cambiar? | R2 «Why refinishing» | Three rows time/cost/building work |
| Cómo trabajamos / Process | R3 (4 steps) + R1 (detailed process) | 4 PRD steps, number on tape, step 1 = button |
| FAQ | R1 (FAQ with price and curing) + R3 (8 questions) | Accordion with the avatar's questions |
| Areas | R6 Revamp Remodel (sheet) | Grouped list + diagram; no interactive map (postponed) |
| Tray page | R1 NuFinishPro | Long service page with process, price and FAQ |
| Hotels | R4 (consultation block) | Closing with business contact |

Palettes seen: PaintDB bathroom 2026 (surfaces), Cube Creative plumbing/HVAC (water and teal convention),
Thumbtack (charcoal ink), logos of Repaban and Mister Ducha (to avoid). Trends applied: mobile performance,
large headlines, microcopy in forms, semantic structure, system dark mode. Discarded:
glass/neumorphism, 3D/video, gradients/bento.

## Product world

**Domain:** enamel and its gloss · masking tape (the cream paper tape with which the enameller
protects joints and fittings before spraying) · enamel gun and mist · sanding and filler · anticorrosion
primer · chip that reveals the dark body of the tray · rust stain that grows from the knock ·
drain and grille · silicone joint · 20 × 20 tile and its grout · curing («no uses la ducha hasta…») ·
signed warranty certificate.

**Colour world:**
- Porcelain / new enamel — warm white, never bluish (#FBFAF6, #FFFFFF on freshly enamelled pieces).
- Grout and light tile — greyish cream (#F3F0E7, #E7E2D4).
- Masking tape — yellowish cream (#F1DA94).
- Teal of the stagnant water in the tray and of the «verde agua» tiles of 1980s bathrooms — taken
  to deep (#0A6E64).
- Rust of the stain — toasted amber (#8C5A00) and iron red (#B3261E).
- Background of the chip (iron, raw ceramic) — black green (#13201E).

**Signature — «la línea de cinta»:** a strip of cream masking tape with uppercase mono text, which in
the trade separates what will be enamelled from what will not; on the web it separates **before** from **after** and marks what
matters. It appears in:
1. **Hero:** the image (photo or SVG) of the tray split vertically by the tape, with «ANTES» and «DESPUÉS» lettered on it.
2. **Before/after slider** (`DeslizadorAntesDespues`): the handle is a vertical strip of tape; the labels, tape.
3. **Cómo trabajamos / Process** (`PasosTrabajo`): the number of each step goes on a piece of tape («PASO 1»).
4. **¿Reparar o cambiar?** (`TablaRepararCambiar`): the header of the «Reparar» column is tape.
5. **Hero eyebrow** (`CintaEtiqueta`): «MADRID · PLATOS DE DUCHA, BAÑERAS Y AZULEJOS».
The tape is flat (no rotation or texture) so that it comes out with Astryx tokens and composition; its only colour is
`--color-tape` and its text `--color-on-tape`. It is never used as a button or as decoration without text.

**Rejected defaults:**
1. *Stock photo of a luxury bathroom with the headline on top* → **Marta's damage split by the tape** (real
   photo or own illustration): it shows the problem she has and the result at the same time, and takes up the same space.
2. *Plumbing «water» blue on cold white* → **deep teal on warm porcelain** with the cream
   tape: it still says «water and cleanliness», but is not confused with Repaban or with the generic plumber.
3. *Counters «Years / Customers / Jobs» and «Pide presupuesto» as the action* (Redesban and Duchaybañera
   show them without a figure) → **strip of verifiable commitments** (written warranty, one phone, the photo is
   deleted after N days, no building work) and **«Manda la foto por WhatsApp»** as the single action: just as visible,
   and they do not depend on data that does not exist yet.
4. *Green WhatsApp button #25D366 with white text* (contrast 1.98:1) → brand button (#0A6E64, 6.1:1)
   with the WhatsApp glyph in white: recognised by the icon and readable in the sun.

## Direction

1. Warm porcelain and deep teal: it looks like a clean bathroom and a serious trade, not a franchise or a spa.
2. Marta's damage is the first image; the masking tape separates it from the result and becomes the signature.
3. A single action across the whole site, «Manda la foto por WhatsApp», in the only brand colour; «Llamar» always next to it, secondary.
4. Headlines in heavy Archivo, like a van's lettering; text in Figtree at 16 px; figures and labels in mono.
5. Visible honesty: no unconfirmed figures or gaps, one phone and the photo retention written next to the button.

## Palette

WCAG 2.x contrasts calculated by hand with the relative luminance formula (sRGB); rounded values.

| Token (palette) | Light | Dark | Where it comes from | Competition |
|---|---|---|---|---|
| `surface-0` | #FBFAF6 | #0F1716 | Freshly enamelled porcelain; PaintDB «Chantilly Lace» #F4F6F1 warmed | Nobody verified uses warm white (Repaban background #F1F0F3, cold) |
| `surface-1` | #F3F0E7 | #162120 | Light grout / «Pure White» #EDECE6 | — |
| `surface-2` | #E7E2D4 | #1E2B29 | Cream tile of the 80s | — |
| `card` | #FFFFFF | #1E2B29 | Freshly enamelled piece, on `surface-1` sections | — |
| `ink-1` | #13201E | #F3F1EA | Green-black background of the chip; Thumbtack #2F3033 as an ink reference | — |
| `ink-2` | #36443F | #CDD3CF | Aged joint | — |
| `ink-3` | #56635F | #A5AEAA | Dirty grout (captions, help) | — |
| `ink-4` | #77827E | #808A86 | Only disabled and placeholders | — |
| `edge-1` | #DDD8CA | #26332F | Grout line (separators, card borders) | — |
| `edge-2` | #C4BEAE | #34433F | Marked border (table, strong dividers) | — |
| `edge-3` | #7F8A86 | #7A8783 | Control borders (input, select, checkbox) | — |
| `brand` | #0A6E64 | #4CC2B1 | «Verde agua» of the 80s tiles taken to deep; HVAC teal #469EA6 from Cube Creative as origin | Repaban blue #1B7CD4, Mister Ducha green #049B44: none deep teal |
| `brand-ink` | #FFFFFF | #062421 | Text on `brand` | — |
| `brand-soft` | #D5ECE7 | #173A35 | Background of informative notices and selected state | — |
| `brand-text` | #08574F | #7FD6C9 | Links and accent text | — |
| `brand-2` (`tape`) | #F1DA94 | #E3C877 | Masking tape. **Only use: the signature** | Nobody |
| `on-tape` | #13201E | #13201E | Text on the tape (in both modes) | — |
| `ok` | #3B7A12 | #8BC86A | Leaf green (different from the brand teal: hue ~95° versus ~174°) | — |
| `warn` | #8C5A00 (text) · fill #F2B33D | #E7B54A | Amber rust | — |
| `bad` | #B3261E | #FF8A7A | Iron red of the rust | — |
| `shadow-1` | `0 6px 16px #0A6E6433` | `0 6px 16px #00000066` | Only floating WhatsApp button and primary hero CTA | — |

**Calculated contrasts**

| Pair | Light | Dark | Minimum | ✓ |
|---|---|---|---|---|
| `ink-1` / `surface-0` | 16.0 | 16.1 | 7 | ✓ |
| `ink-1` / `surface-1` | 14.7 | 14.6 | 7 | ✓ |
| `ink-1` / `surface-2` | 13.0 | 12.9 | 7 | ✓ |
| `ink-2` / `surface-0` · `surface-1` · `surface-2` | 9.8 · 9.0 · 7.9 | 12.0 · — · 9.6 | 4.5 (secondary) | ✓ |
| `ink-3` / `surface-0` · `surface-1` · `surface-2` | 6.0 · 5.5 · 4.9 | 8.0 · — · 6.4 | 4.5 | ✓ |
| `ink-4` / `surface-0` | 3.8 | 5.1 | 3 (disabled/placeholder only, not informative text) | ✓ |
| `brand-ink` / `brand` | 6.1 | 7.5 | 4.5 | ✓ |
| `brand` / `surface-0` (button as a shape, link) | 5.9 | 8.4 | 3 (shape) / 4.5 (text) | ✓ |
| `brand-text` / `surface-0` | 8.1 | 10.7 | 4.5 | ✓ |
| `brand-text` / `brand-soft` | 6.8 | 7.3 | 4.5 | ✓ |
| `ink-1` / `brand-soft` | 13.6 | 11.0 | 7 | ✓ |
| `on-tape` / `tape` | 12.1 | 10.3 | 4.5 | ✓ |
| `edge-3` (controls) / `surface-0` · `surface-1` | 3.4 · 3.1 | 4.9 · 4.4 | 3 | ✓ |
| `ok` / `surface-0`; white / `ok` | 5.1; 5.3 | 8.4 | 4.5 | ✓ |
| `warn` / `surface-0` | 5.6 | 9.6 | 4.5 | ✓ |
| `bad` / `surface-0`; white / `bad` | 6.3; 6.5 | 7.9 | 4.5 | ✓ |
| Rejected reference: white / #25D366 (WhatsApp) | 2.0 | — | 4.5 | ✗ (that is why it is not used) |

`edge-1` and `edge-2` are decorative separators (they do not delimit controls): 3:1 is not required of them.

## Typography and shape

- **Headings: Archivo** (variable, OFL) self-hosted with `@fontsource-variable/archivo`, weight 700-800. Sturdy
  lettering grotesque: it reads like the vinyl of a trade van and holds up at 360 px without breaking badly.
  Zero cost, no third-party services. Only the Latin subset is served (`latin` + `latin-ext` for the ñ).
- **Text: Figtree** self-hosted (`@fontsource-variable/figtree`), already decided in ARCHITECTURE/ADR 0004 and
  native to the neutral theme. 16 px minimum on mobile and desktop.
- **Mono:** Astryx system stack (`ui-monospace, "SF Mono", Monaco, Consolas…`), zero cost. Only for
  lettered things: tape text, «PASO 1», «desde» prices, average review rating.
- **Scale:** the theme's, except `--font-size-base` and `--font-size-lg` on desktop, which are raised to the
  touch values (1rem / 1.1875rem): Marta and Javier read better at 16 px. Hero H1 with the Astryx display
  style (`--text-display-1-*`); section H2 with `Heading` level 2.
- **Density:** comfortable. Action buttons in large size (≥ 48 px tall; PRD minimum 44 × 44). Sections
  with enough air so that each reads as «one screen, one idea».
- **Radii:** small and firm, like the blunt edge of a tray and the bevel of a tile: `inner` 4 px,
  `element` 8 px, `container` 12 px, `page` 16 px. No pills except the floating button.
- **Depth:** borders (`edge-1`) and alternation of `surface-0`/`surface-1` between sections; white cards
  on `surface-1`. **`shadow-1` only** on the floating WhatsApp button and on the primary hero CTA.
  No gradients.
- **Reading measure:** `--measure: 65ch` for long text modules and legal pages.

## Tokens

**Base theme: `@astryxdesign/theme-neutral` 0.7.16.** Why: it is the only theme tested in the factory with
Next 16 and the «Plain CSS» route (ADR 0004), it is neutral (accent #1B1B1B) and therefore carries no colour that
has to be fought; it brings `light-dark()` for dark mode and Figtree as the text font, which was already
the chosen one. Variables read from the published file
(https://unpkg.com/@astryxdesign/theme-neutral@0.7.16/theme.css).

**Where the overrides go** (the factory's STACK.md): in `web/src/app/globals.css`, **after** the theme import,
outside layers, with selector `[data-astryx-theme="neutral"]`. The theme redefines `--color-text-primary`,
`--color-icon-primary` and `--color-accent` on elements with `[data-astryx-media]`; since a declaration on the
element itself beats an inherited one, the block's selector must be
`[data-astryx-theme="neutral"], [data-astryx-theme="neutral"] [data-astryx-media]`.
`--spacing-*` is not declared by the theme (it comes from the core) and is not touched.

| Theme variable | Light | Dark | Palette token |
|---|---|---|---|
| `--color-background-body` | #FBFAF6 | #0F1716 | surface-0 |
| `--color-background-surface` | #FBFAF6 | #162120 | surface-0 / surface-1 |
| `--color-background-muted` | #F3F0E7 | #162120 | surface-1 (alternate sections) |
| `--color-background-card` | #FFFFFF | #1E2B29 | card |
| `--color-background-popover` | #FFFFFF | #1E2B29 | card |
| `--color-skeleton` | #E7E2D4 | #1E2B29 | surface-2 |
| `--color-background-gray` | #E7E2D4 | #1E2B29 | surface-2 |
| `--color-text-primary` | #13201E | #F3F1EA | ink-1 |
| `--color-text-secondary` | #36443F | #CDD3CF | ink-2 |
| `--color-text-disabled` | #77827E | #808A86 | ink-4 |
| `--color-text-accent` | #08574F | #7FD6C9 | brand-text |
| `--color-icon-primary` | #13201E | #F3F1EA | ink-1 |
| `--color-icon-secondary` | #56635F | #A5AEAA | ink-3 |
| `--color-icon-disabled` | #77827E | #808A86 | ink-4 |
| `--color-border` | #DDD8CA | #26332F | edge-1 |
| `--color-border-emphasized` | #7F8A86 | #7A8783 | edge-3 (controls) |
| `--color-border-gray` | #C4BEAE | #34433F | edge-2 |
| `--color-accent` | #0A6E64 | #4CC2B1 | brand |
| `--color-accent-muted` | #D5ECE7 | #173A35 | brand-soft |
| `--color-on-accent` | #FFFFFF | #062421 | brand-ink |
| `--color-icon-accent` | #0A6E64 | #4CC2B1 | brand |
| `--color-info` | #0A6E64 | #4CC2B1 | brand (no foreign blue) |
| `--color-info-muted` | #D5ECE7 | #173A35 | brand-soft |
| `--color-on-info` | #FFFFFF | #062421 | brand-ink |
| `--color-on-info-muted` / `--color-text-info` | #08574F | #7FD6C9 | brand-text |
| `--color-success` / `--color-text-success` | #3B7A12 | #8BC86A | ok |
| `--color-success-muted` | #DCEBCF | #8BC86A3D | ok-soft |
| `--color-warning` | #F2B33D | #E7B54A | warn (fill) |
| `--color-text-warning` / `--color-on-warning-muted` | #8C5A00 | #E7B54A | warn |
| `--color-warning-muted` | #F7E3B5 | #E7B54A3D | warn-soft |
| `--color-error` / `--color-text-error` | #B3261E | #FF8A7A | bad |
| `--color-error-muted` | #F6D3CF | #FF8A7A3D | bad-soft |
| `--shadow-inset-hover` | `inset 0 0 0 2px #0A6E644D` | `inset 0 0 0 2px #4CC2B14D` | focus (hover ring) |
| `--shadow-inset-selected` | `inset 0 0 0 2px #0A6E64` | `inset 0 0 0 2px #4CC2B1` | focus (selected ring, opaque for ≥ 3:1) |
| `--font-family-heading` | `"Archivo Variable", Figtree, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` | = | display |
| `--font-family-body` | `"Figtree Variable", Figtree, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif` | = | text |
| `--font-family-code` | (unchanged) system mono stack | = | mono |
| `--font-size-base` | 1rem | = | 16 px text |
| `--font-size-lg` | 1.1875rem | = | large text |
| `--radius-inner` | 0.25rem | = | radius-sm |
| `--radius-element` | 0.5rem | = | radius-md |
| `--radius-container` | 0.75rem | = | radius-lg |
| `--radius-page` | 1rem | = | — |

Variables of the product itself (read only by the composition components of `web/src/ui/` listed in
`docs/astryx-componentes.md`):

| Variable | Light | Dark | Use |
|---|---|---|---|
| `--color-tape` | #F1DA94 | #E3C877 | brand-2: tape (signature) |
| `--color-on-tape` | #13201E | #13201E | tape text |
| `--shadow-1` | `0 6px 16px #0A6E6433` | `0 6px 16px #00000066` | floating button and hero CTA |
| `--measure` | 65ch | = | long text modules |

Block for `globals.css` (the adapter copies it as is after the theme import):

```css
[data-astryx-theme="neutral"],
[data-astryx-theme="neutral"] [data-astryx-media] {
  --color-background-body: light-dark(#FBFAF6, #0F1716);
  --color-background-surface: light-dark(#FBFAF6, #162120);
  --color-background-muted: light-dark(#F3F0E7, #162120);
  --color-background-card: light-dark(#FFFFFF, #1E2B29);
  --color-background-popover: light-dark(#FFFFFF, #1E2B29);
  --color-skeleton: light-dark(#E7E2D4, #1E2B29);
  --color-background-gray: light-dark(#E7E2D4, #1E2B29);
  --color-text-primary: light-dark(#13201E, #F3F1EA);
  --color-text-secondary: light-dark(#36443F, #CDD3CF);
  --color-text-disabled: light-dark(#77827E, #808A86);
  --color-text-accent: light-dark(#08574F, #7FD6C9);
  --color-icon-primary: light-dark(#13201E, #F3F1EA);
  --color-icon-secondary: light-dark(#56635F, #A5AEAA);
  --color-icon-disabled: light-dark(#77827E, #808A86);
  --color-border: light-dark(#DDD8CA, #26332F);
  --color-border-emphasized: light-dark(#7F8A86, #7A8783);
  --color-border-gray: light-dark(#C4BEAE, #34433F);
  --color-accent: light-dark(#0A6E64, #4CC2B1);
  --color-accent-muted: light-dark(#D5ECE7, #173A35);
  --color-on-accent: light-dark(#FFFFFF, #062421);
  --color-icon-accent: light-dark(#0A6E64, #4CC2B1);
  --color-info: light-dark(#0A6E64, #4CC2B1);
  --color-info-muted: light-dark(#D5ECE7, #173A35);
  --color-on-info: light-dark(#FFFFFF, #062421);
  --color-on-info-muted: light-dark(#08574F, #7FD6C9);
  --color-text-info: light-dark(#08574F, #7FD6C9);
  --color-success: light-dark(#3B7A12, #8BC86A);
  --color-text-success: light-dark(#3B7A12, #8BC86A);
  --color-success-muted: light-dark(#DCEBCF, #8BC86A3D);
  --color-warning: light-dark(#F2B33D, #E7B54A);
  --color-text-warning: light-dark(#8C5A00, #E7B54A);
  --color-on-warning-muted: light-dark(#8C5A00, #E7B54A);
  --color-warning-muted: light-dark(#F7E3B5, #E7B54A3D);
  --color-error: light-dark(#B3261E, #FF8A7A);
  --color-text-error: light-dark(#B3261E, #FF8A7A);
  --color-error-muted: light-dark(#F6D3CF, #FF8A7A3D);
  --shadow-inset-hover: inset 0 0 0 2px light-dark(#0A6E644D, #4CC2B14D);
  --shadow-inset-selected: inset 0 0 0 2px light-dark(#0A6E64, #4CC2B1);
  --font-family-heading: "Archivo Variable", Figtree, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-body: "Figtree Variable", Figtree, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-size-base: 1rem;
  --font-size-lg: 1.1875rem;
  --radius-inner: 0.25rem;
  --radius-element: 0.5rem;
  --radius-container: 0.75rem;
  --radius-page: 1rem;
  /* propias del producto */
  --color-tape: light-dark(#F1DA94, #E3C877);
  --color-on-tape: #13201E;
  --shadow-1: 0 6px 16px light-dark(#0A6E6433, #00000066);
  --measure: 65ch;
}
```

The fonts are imported in `globals.css` before the block: `@import "@fontsource-variable/archivo";` and
`@import "@fontsource-variable/figtree";` (OFL npm dependencies, served from `web/out`, no external network).
Note for the D0 guard: this block lives in `globals.css`, which is the only place authorised for hex.

## Images

Real client photos (ask for them in this order; horizontal 4:3, minimum 1600 × 1200, natural light or bathroom light
without flash, same framing in the before and the after; the `pnpm fotos` pipeline takes them to WebP 1200 × 900 / 600 × 450):

| # | Photo | Framing | Where it goes |
|---|---|---|---|
| 1 | Before/after pair of a chipped tray | Overhead, whole tray, drain visible, same point of view | Hero of the home page and of `/platos-de-ducha/` |
| 2 | 3-6 pairs of trays (crack, knock, rust, loss of gloss, anti-slip, colour change) | Overhead + a detail at 30 cm from the damage | Tray gallery and sections per damage |
| 3 | 2-4 pairs for each other service (bathtub, partial, perforated, tiles, clawfoot, joints, shower screen, marble) | Whole piece from the front | Service cards, service pages, `/antes-y-despues/` |
| 4 | The enameller at work (mask, gun, tape on) | Medium shot, without a face if they prefer | About us, Hotels hero |
| 5 | The tape on around a tray before enamelling | Overhead | Cómo trabajamos (step 3) — reinforces the signature with a real photo |
| 6 | Warranty certificate (without personal data) | Document on the countertop | Trust strip (link), About us, Hotels |
| 7 | Van or lettered material (if it exists) | Side | About us, footer |
| 8 | 1-3 renovated hotel bathrooms | Room with bathtub | Hotels and communities |

While they do not arrive (never an empty placeholder or a visible «pendiente» in public):
- **Own SVG illustrations** with the palette, drawn by the builder: `ink-1` 2 px stroke, fills
  `surface-1`/`card`, damage in `warn`/`bad`, gloss in `card`, the tape in `--color-tape`.
  - **«Plato partido»** (hero): tray seen from above (blunt-cornered rectangle with a circular drain and
    grille), left half with a chip (irregular `ink-1` stain with a `warn` rust halo) and right half with two gloss reflections; in the middle, the vertical tape with «ANTES · DESPUÉS».
  - **6 damages** (tray page): crack (broken line), knock (small star), chip (irregular
    stain), perforation (circle with a broken edge), stains/rust (amber halo), loss of gloss (surface
    with matte texture versus reflection).
  - **Service icons** (9): overhead tray, bathtub, clawfoot bathtub, partial enamelling (bathtub with an area
    marked with tape), perforated/rust, tiles (3 × 3 grid), joints (silicone line in a corner),
    shower screen (frame with glass), marble (vein); hotels (door with a room number).
  - **Trust strip** (4): document with signature (warranty), tray without rubble (no building work), handset with
    «1» (a single phone), building with windows (hotels).
  - **¿Reparar o cambiar?**: enamel gun + short clock versus sledgehammer + rubble sack.
  - **Areas**: diagram of two concentric rings (capital / metropolitan area) with names; it is not a map.
- **Gallery placeholders:** in public, the illustration of the service with the tape label «ILUSTRACIÓN» and the
  caption «Pronto, fotos reales de este trabajo»; in pendientes mode, in addition the text of which photo goes there (PRD F4).
- **No stock photos or generic library icons.**

**Logo:** wordmark `{{MARCA}}` in Archivo 800, `ink-1`, preceded by a symbol: a tray seen from
above (blunt-cornered square in `brand` with the drain as a `card` circle) crossed by a diagonal
strip of tape. In the header, 32 px tall; as favicon, the symbol only.

## Screen patterns

**Common to all pages**
- **Fixed header** (Astryx `Layout`/`Stack` + `Link` + `Button`): symbol + brand on the left; on the
  right «Llamar» as a secondary `Button` with a phone icon and the number visible from 768 px (on mobile,
  icon + «Llamar» only). Menu in `Drawer`/system menu on mobile.
- **Floating WhatsApp button** (`BotonFlotanteWhatsApp`, composition over `Button`): pill at the bottom
  right, `brand` with white glyph and text «WhatsApp» (≥ 48 px), `--shadow-1`; message according to route. It is hidden
  while the hero WhatsApp CTA is on screen (to avoid duplicating) and never covers the form's send button (it
  leaves a bottom margin).
- **A single primary `Button` per screen**, and it is WhatsApp. «Llamar» always secondary. Form submit:
  primary only inside the form block when the WhatsApp CTA is not on screen.
- Footer with grouped `Link`s.

**By module type**
- **Visual** (hero, before/after): full-width image or SVG on mobile, 55-60 % on desktop with text
  beside it; CTA right below the image and within the same screen.
- **Long text** (sections per damage, legal): `--measure`, H2 that is the question being searched, paragraphs of
  2-4 lines, mini illustration on the left on desktop and above on mobile; inline CTA every 2 sections.
- **Figures** (prices, review rating): large number in mono, unit and note in `ink-3`; never an
  invented figure or a «0».
- **List/process**: steps with number on tape, title in Archivo, one sentence.
- **Table** («¿Reparar o cambiar?», rates): Astryx `Table`; on mobile, 3 columns at most (concept,
  repair, replace) and no horizontal scroll; «Reparar» header on tape.
- **Form**: `Field` + `TextInput`/`Select`/`Checkbox`/`TextArea` with label above, help below and
  error next to the field in `bad`; piece selector as `SegmentedControl` with icons; attach photo as a
  large button «Añadir foto del daño» that opens camera or gallery; states for sending, error (with phone and
  WhatsApp) and confirmation (`Banner` in `ok`).

**By page**
- **Home:** the hero rules (headline + split image + WhatsApp). Next: trust, result, comparison,
  process. Hidden: technique, history, secondary services (in cards further down).
- **Shower trays:** recognition of the damage rules (grid of 6) after the hero. Next: SEO sections.
  Hidden: other services (only related ones at the end).
- **Service:** problem + CTA rule; next how and price; the generic is hidden.
- **Hotels:** the promise of not closing rooms and the warranty rule; business WhatsApp; individual
  prices are hidden.
- **Rates:** the table rules; commercial text is hidden.
- **Before and after:** filter + grid rule; CTA after every 6 pairs.
- **Contact:** WhatsApp rules; form after; what happens to the photo, visible.

**Astryx components used:** `Layout`, `Stack`, `Heading`, `Text`, `Link`, `Button`, `Card`, `Badge`,
`Banner`, `Table`, `Field`, `TextInput`, `TextArea`, `Select`, `Checkbox`, `SegmentedControl`, `Image`,
`EmptyState` (404), and accordion/`Disclosure` if D0 confirms it.
**New compositions** (with Astryx primitives and tokens; registered in `docs/astryx-componentes.md`):
`CintaEtiqueta`, `DeslizadorAntesDespues`, `PasosTrabajo`, `TablaRepararCambiar`, `FranjaConfianza`,
`TarjetaServicio`, `BotonWhatsApp`, `BotonFlotanteWhatsApp`, `CabeceraContacto`, `PrecioDesde`,
`BloqueResenas`, `ListaZonas`, `FormularioContacto` (+ `CampoFoto`), `GaleriaFiltrable`, `MigasDePan`,
`AcordeonFaq` (if D0 brings no accordion), `IlustracionSvg` (SVG family of the Images section), `HuecoFoto`.

## Trust signals

| Real client datum | Where | While it does not exist |
|---|---|---|
| Single phone and WhatsApp | Header, hero, floating, footer, contact | Draft mode (`noindex`); locally `{{PENDIENTE}}` |
| Warranty (years and conditions) | Strip, step 4, About us, Hotels | «Garantía por escrito» without a term |
| Years of experience | Strip (5th element), About us | Does not appear |
| Real before/after photos | Hero, galleries, services | SVG illustrations labelled «Ilustración» |
| Reviews (rating, count, texts) | Home, tray (2 quotes) | Block hidden, no AggregateRating |
| Hotel references | Hoteles y comunidades | Block hidden |
| «Desde» prices | Home, Rates, services | «Pide presupuesto gratuito» + WhatsApp |
| Deadlines (quote, repair, shower use) | Hero, steps, FAQ | PRD fallback texts |
| Photo retention | Under the hero CTA, form, contact, privacy | Always exists (90 days by default) |
| Warranty certificate (photo) | About us, Hotels | Illustration of a signed document |

## Texts

- **Tone:** «tú», sentences under 15 words, trade verbs («reparamos», «esmaltamos», «te decimos»).
  Never «usted», never «soluciones integrales», never promises without data.
- **How the user is addressed:** «tú»; in Hotels, «tu hotel», «tu comunidad».
- **CTA:** «Manda la foto por WhatsApp» · «Llamar» · «Manda la foto del tuyo» · «Enviar petición».
- **Field help:** photo «Con una foto del daño te decimos si tiene arreglo. Máximo 10 MB.»; phone
  «Te llamamos o escribimos a este número».
- **Empty states:** no reviews → the block does not appear; filtered gallery without photos → Astryx `EmptyState` with title
  «Aún no hemos subido fotos de este trabajo.», description «Mándanos la tuya y te decimos qué podemos hacer.» and
  WhatsApp in actions.
- **Errors:** «Falta tu teléfono.» · «El teléfono tiene que tener 9 cifras.» · «Marca la casilla de
  privacidad para enviar.» · «La foto pesa más de 10 MB; prueba con otra o envíala por WhatsApp» · «Solo se
  admiten fotos (JPG, PNG, WebP o HEIC)» · «Has enviado varias peticiones; llámanos o escríbenos por
  WhatsApp» · outage: «No hemos podido enviar tu petición. No has perdido nada: llámanos o mándanos la foto por
  WhatsApp.» (exact PRD texts where they exist).
- **Confirmation:** «Recibido. Te respondemos lo antes posible.» (or the confirmed deadline) + «¿Quieres
  adelantar la foto? Mándala por WhatsApp».

## Visual checklist

1. At 360 × 740, the first screen of the home page shows tape label, H1 with «plato de ducha», the
   image (photo or SVG «plato partido») and the «WhatsApp» and «Llamar» buttons without scrolling.
2. Each screen has a single primary button, in `brand` #0A6E64 with white text, and it is the WhatsApp one.
3. The floating WhatsApp button appears on all pages on mobile, with a shadow, and does not cover the form's
   send button.
4. No visible text in the public build says «PENDIENTE», «{{», «0 años» or shows a counter without a figure.
5. The cream tape appears in the hero, in the handle and labels of the before/after, in the numbers of «Cómo
   trabajamos» and in the «Reparar» header of the table; nowhere else.
6. The home page has the trust strip with 4 commitments and icons of its own right below the hero.
7. The home page shows «¿Reparar o cambiar?» before «Cómo trabajamos», with no horizontal scroll at 320 px.
8. The background is warm porcelain (#FBFAF6 / #F3F0E7 alternating by sections), not pure white or cold grey; the
   cards are white on `surface-1`.
9. Headlines are in heavy Archivo and text in Figtree at 16 px or more; prices and «PASO N» in mono.
10. Next to the hero CTA and in the form it says how many days the photo is kept; the same number appears in
    `/privacidad/`.
11. No image is stock: it is either a client photo or an SVG illustration with the palette (the gallery ones
    labelled «Ilustración»).
12. In dark mode (system), background #0F1716, text #F3F1EA and button #4CC2B1 with dark text; the tape stays
    cream with dark text.
