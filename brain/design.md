# Design — Duchas 2

Visual direction of the product. It is set by `docs/DESIGN.md` (full source, with module-by-module tables) and
applied by the bootstrap in `web/src/app/globals.css` (stack `node-hono-next`: Astryx neutral theme + overrides, not
`src/ui/theme.ts`). Every delivery that touches screens follows it; the UI reviewer checks it with screenshots.

## Brief sheet
- **Type:** services website (winning customers for a trade) with an informational part that serves lead capture.
- **Industry and scope:** repair and re-enamelling of sanitary ware (shower trays first; bathtubs, tiles) for
  private customers and, later, hotels and residents' associations. Madrid city and metropolitan area.
- **Avatar and moment:** Marta, from Google on her phone, standing in her bathroom, with the chipped tray in front
  of her and the belief that it has to be replaced. Secondary: Javier (hotel), on the computer.
- **Measurable goal:** contacts — WhatsApp with photo (main), calls and forms. Every page and module is
  judged by whether it brings one of those three touches closer.
- **Secondary goals:** rank for the long tail of the shower tray; dismantle «hay que cambiarlo»; trust (one
  phone number, written guarantee, real photos); a page that Javier can forward.
- **Keywords:** «plato de ducha desconchado arreglar» · «reparar plato de ducha (resina / carga mineral) Madrid» ·
  «plato de ducha agrietado» · «esmaltar plato de ducha precio» · «renovar plato de ducha sin obra» · «cambiar
  plato de ducha o repararlo» · «esmaltar bañera Madrid / precio» · «esmaltado hoteles Madrid».

## Intent
- **For whom:** Marta in her bathroom with one hand on the phone. The answer to «¿se arregla?» and the button to
  send the photo lead. Hidden (further down): company history, technique, secondary services.
- **Verb:** *send the photo*. Indicative price, comparison, guarantee and before/after exist so she dares to do it.
- **How it should feel:** like a freshly enamelled tray — warm porcelain, clean gloss, craft on show. Neither a
  catalogue spa nor a hardware store.

## Competition (docs/COMPETENCIA.md)
- Where we are alike: «sin obras ni polvo», visible phone and before/after (what makes a trade website serious).
- **Difference 1:** the shower tray is the headline, the first image and the first card (nobody does it).
- **Difference 2:** «¿Reparar o cambiar?» on the home page (nobody compares with replacing it: 865-1,200 € / 1,700 €).
- **Difference 3:** a single number, the same everywhere (Repaban shows 4).
- **Difference 4:** guarantee with a period once confirmed, and «guardamos tu foto N días» next to the button.
- From Dúchate we adapt the mobile contact bar and the home page rhythm.
- Colour: the competition uses medium blue (Repaban #1B7CD4) and bright green (Mister Ducha #049B44); we use deep
  teal + warm porcelain.
- We do not do: kit shop, offer banners, counters without a figure, blog.

## Pages and modules
Notation: goal = rank · trust · results · convert · inform · orient. On every page: fixed header with
«Llamar» and a floating WhatsApp button.

| Page | Route | Goal |
|---|---|---|
| Home (`Portada`) | `/` | Capture: Marta sends the photo or calls in < 2 min |
| Shower trays (`Platos de ducha`) | `/platos-de-ducha/` | Rank for the tray long tail and convert (WhatsApp with «plato de ducha») |
| 8 services | `/servicios/[slug]/` | Rank each service and convert with its own message |
| Hotels and residents' associations | `/hoteles-y-comunidades/` | Give Javier something to take to his management + business WhatsApp |
| Prices (`Tarifas`) | `/tarifas/` | Answer «cuánto cuesta» without sending people to a portal |
| Before and after | `/antes-y-despues/` | Persuade with filterable results |
| FAQ | `/preguntas-frecuentes/` | Rank for questions and clear doubts |
| Areas (`Zonas`) | `/zonas/` | «¿Venís a mi barrio?» |
| About us | `/quienes-somos/` | Trust: way of working, guarantee, years if confirmed |
| Contact | `/contacto/` | Convert whoever has already decided |
| Legal | `/aviso-legal/`, `/privacidad/`, `/cookies/` | LSSI/GDPR; privacy states how long the photo is kept |
| 404 | — | «Esta página no existe, pero tu plato sí tiene arreglo» + WhatsApp |

**Home `/`** (`Portada`) — «Tu plato de ducha se repara. Sin obras.» (order; type · weight in 360 × 740 screens):
1. Hero (convert · visual + headline · 1): tape «MADRID · PLATOS DE DUCHA, BAÑERAS Y AZULEJOS»; H1; subtitle «Lo
   esmaltamos en tu baño, sin polvo y con garantía por escrito. Mándanos una foto y te decimos si tiene arreglo.»;
   image split by the tape (SVG «Plato partido» while there are no photos); «Tu foto solo la vemos nosotros y se borra a los
   {retencion_dias} días». Primary WhatsApp CTA + Llamar, without scrolling.
2. Trust strip (trust · 0.4): 4 commitments with their own icon; years only if confirmed.
3. Before and after (results · 1): tray slider + 3 thumbnails + «Ver todos los trabajos». CTA «Manda la foto del tuyo».
4. «¿Reparar o cambiar?» (persuade · table · 0.8): cost/time/building work; no figures, only time and work.
5. How we work (convert · list · 0.9): 4 steps, number on tape, step 1 = WhatsApp button.
6. Services (orient · cards · 1.5): large tray card, the rest compact, Hotels at the end.
7. Indicative prices (inform · figures · 0.6): «Desde X €» in mono; without prices, «Presupuesto gratuito…» + WhatsApp.
8. Reviews (trust · 0.8): without reviews, the block does not exist.
9. FAQ 4-6 (inform · accordion · 1) + «Todas las preguntas».
10. Areas (inform · list + ring SVG · 0.7) + «¿No ves tu zona? Pregúntanos por WhatsApp».
11. Form (convert · 2): piece (segmented with icon), photo, phone, name, area, damage, message, privacy.
12. Footer (orient · 0.8): brand, contact, opening hours, services, legal, «Guardamos tu foto {N} días».

**Shower trays** (`Platos de ducha`): breadcrumbs + hero (WhatsApp «Hola, vengo de la página de platos de ducha. Os
mando una foto del daño») → grid of 6 damage types → one H2 per damage (80-150 words, CTA every 2) → anti-slip and
colour change → materials (confirmed only) → tray gallery → compact «¿Reparar o cambiar?» → process (curing with
`plazos.uso_ducha` or «Te decimos cuándo puedes usar la ducha») → price → FAQ ≥ 5 → closing + related.

**Service (template)** (`Servicio (plantilla)`): breadcrumbs + hero (service H1 + Madrid) → problem → how (tape on the numbers) → price → before/after → 2-4 FAQ → related + closing.

**Hotels** (`Hoteles`): H1 «Renovamos bañeras de hotel sin cerrar habitaciones» → how we work with hotels → references
(empty ⇒ not shown) → guarantee → before/after → «Cuéntanos cuántas bañeras y cuándo».

**Support** (`Soporte`): Prices (work/from/includes table; WhatsApp in the table header and the closing) · Before and after
(Selector + grid; CTA every 6 pairs; empty state with the Astryx `EmptyState`: title «Aún no hemos subido fotos de este
trabajo.», description «Mándanos la tuya y te decimos qué podemos hacer.» and WhatsApp «Manda la foto del tuyo») · FAQ (topics as anchors + accordions) · Areas (ring SVG +
districts + municipalities) · About us · Contact (H1 «Mándanos una foto y te decimos si tiene arreglo», 3 channels,
form, what happens next and retention) · Legal (`--measure`).

## Design references (detail and URL in docs/COMPETENCIA.md)
| Ours | Based on | What is adapted |
|---|---|---|
| Home page rhythm | Dúchate (duchate.es) | benefits → before/after → process → reviews → guarantees → FAQ → form |
| Hero | Miracle Method + NuFinishPro | «reparar gana a cambiar», double CTA, damage split by the tape |
| Fixed header + floating button | Bath Fitter + Dúchate | clickable phone at the top, fixed WhatsApp at the bottom |
| Trust strip | Bath Fitter + NuFinishPro | 4 commitments with icon, no unconfirmed figures |
| Before and after | Swiper Studio + Miracle Method | service/damage label, «ANTES/DESPUÉS» on tape, tape handle |
| «¿Reparar o cambiar?» | Miracle Method «Why refinishing» | time/cost/building work |
| Steps | Dúchate + NuFinishPro | 4 steps, number on tape |
| Areas | Revamp Remodel | grouped list + diagram, no map |

Industry palettes reviewed: PaintDB bathroom 2026 (surfaces), Cube Creative plumbing/HVAC (teal), Thumbtack
(charcoal ink), Repaban and Mister Ducha (to avoid). Trends applied: mobile performance, large headlines,
microcopy, semantics, dark mode. Discarded: glass/neumorphism, 3D/video, gradients/bento.

## Product world
- **Domain:** enamel and gloss · masking tape · spray gun and mist · sanding and filler · primer · a chip
  that shows the dark body · rust that grows · drain and grate · silicone · 20 × 20 tile and grout ·
  curing · signed guarantee certificate.
- **Colours of the world:** warm porcelain #FBFAF6 · grout #F3F0E7/#E7E2D4 · tape #F1DA94 · deep teal
  #0A6E64 · rust #8C5A00 / #B3261E · chip background #13201E.
- **Signature — "the tape line"** (`Firma`): a strip of cream tape (`--color-tape`, text `--color-on-tape`, mono
  uppercase), flat, always with text, never a button. It appears ONLY in: the hero (split image with «ANTES · DESPUÉS»),
  the handle and labels of `DeslizadorAntesDespues`, the number of `PasosTrabajo` («PASO 1»), the «Reparar» header of
  `TablaRepararCambiar`, the `CintaEtiqueta` eyebrow of the hero, the eyebrow of the /contacto/ header.
- **Rejected defaults:** stock photo of a luxury bathroom → Marta's damage split by the tape · aqua blue on
  cold white → deep teal on warm porcelain · counters without a figure and «Pide presupuesto» → strip of
  verifiable commitments and «Manda la foto por WhatsApp» · #25D366 button with white text (2:1) → brand button
  #0A6E64 (6.1:1) with a white glyph.

## Direction
1. Warm porcelain and deep teal.
2. Marta's damage is the first image; the tape separates it from the result.
3. A single action, «Manda la foto por WhatsApp», in the only brand colour; «Llamar» next to it, secondary.
4. Headlines in heavy Archivo; body text Figtree 16 px; figures and labels in mono.
5. Visible honesty: nothing unconfirmed, one phone number, photo retention next to the button.

## Tokens (web/src/app/globals.css)
Block from `docs/DESIGN.md` copied as is after the theme import, with `light-dark()` (light and dark in the
same variables) in `[data-astryx-theme="neutral"], [data-astryx-theme="neutral"] [data-astryx-media]`.
| Palette | Astryx variable | Light / Dark |
|---|---|---|
| surface-0 / 1 / 2 | `--color-background-body` / `-muted` / `-gray` | #FBFAF6 #F3F0E7 #E7E2D4 / #0F1716 #162120 #1E2B29 |
| card | `--color-background-card` | #FFFFFF / #1E2B29 |
| ink-1..4 | `--color-text-primary` / `-secondary` / `--color-icon-secondary` / `--color-text-disabled` | #13201E #36443F #56635F #77827E |
| edge-1..3 | `--color-border` / `-gray` / `-emphasized` | #DDD8CA #C4BEAE #7F8A86 |
| brand | `--color-accent` (+ `--color-info`) | #0A6E64 / #4CC2B1 |
| brand-ink / soft / text | `--color-on-accent` / `--color-accent-muted` / `--color-text-accent` | #FFFFFF #D5ECE7 #08574F |
| brand-2 (tape) | `--color-tape`, `--color-on-tape` | #F1DA94 / #E3C877; text #13201E |
| ok / warn / bad | `--color-success` / `--color-warning`+`--color-text-warning` / `--color-error` | #3B7A12 · #F2B33D/#8C5A00 · #B3261E |
| shadow-1 | `--shadow-1` | only the floating button and the hero CTA |
| measure | `--measure` | 65ch in long text and legal pages |
Fonts: `--font-family-heading` «Archivo Variable» (`@fontsource-variable/archivo`, self-hosted), `--font-family-body` «Figtree Variable». Radii: inner 4, element 8, container 12, page 16 px (in rem).
Shadows: only `--shadow-1` where stated. No gradients. WCAG contrasts verified in `docs/DESIGN.md` § Paleta.

## Typography and shape
Archivo 700-800 in titles (hero with Astryx display, section H2 `Heading` 2); Figtree ≥ 16 px; system mono
only for the tape, «PASO N», prices and the reviews note. Comfortable density; buttons ≥ 48 px. Small, firm
radii, no pills except the floating button. Depth with borders and alternating `surface-0`/`surface-1`; white
cards on `surface-1`.

## Images and trust signals
Client photos (4:3, ≥ 1600 × 1200, same framing before/after; `pnpm fotos` → WebP 1200×900 / 600×450):
1 pair of the chipped tray (hero) · 3-6 tray pairs · 2-4 pairs per service · enameller at work · tape
in place · guarantee certificate · van · hotel bathrooms.
Until they arrive: **own SVG illustrations** in `web/src/ui/art.tsx` (`ink-1` 2 px stroke, `surface-1`/`card`
fills, damage `warn`/`bad`, tape `--color-tape`): «Plato partido» (hero), 6 damage types, 10 service icons
(incl. hotels), 4 for the trust strip, repair vs replace, area rings. Gallery gaps: illustration
with the «ILUSTRACIÓN» tape and «Pronto, fotos reales de este trabajo». No stock photos or generic icons.
Logo: `{{MARCA}}` in Archivo 800 preceded by the symbol (`brand` tray with a `card` drain and a strip of tape).

| Real data | Where | While it does not exist |
|---|---|---|
| Single phone and WhatsApp | header, hero, floating button, footer, contact | draft mode; `{{PENDIENTE}}` locally |
| Guarantee | trust strip, step 4, about us, hotels | «Garantía por escrito» without a period |
| Years | trust strip, about us | not shown |
| Before/after photos | hero, galleries, services | illustrations labelled «Ilustración» |
| Reviews | home, tray page | block hidden, no AggregateRating |
| Hotel references | hotels | block hidden |
| «Desde» prices | home, prices, services | «Pide presupuesto gratuito» + WhatsApp |
| Lead times | hero, steps, FAQ | alternative texts |
| Photo retention | under the hero CTA, form, contact, privacy | always (90 days by default) |

## Screen patterns
- **Fixed header:** symbol + brand; «Llamar» secondary `Button` with icon (number visible from 768 px); menu in a `Drawer` on mobile.
- **Floating WhatsApp button** (`BotonFlotanteWhatsApp`): pill at the bottom right, `brand`, ≥ 48 px, `--shadow-1`,
  message per route; hidden while the hero CTA is visible and it does not cover the form's submit button.
- **A single primary `Button` per screen, and it is WhatsApp.** «Llamar» is always secondary.
  Deliberate exception: the home page `/` has two primary buttons at the same time, the hero CTA (`#cta-hero`, WhatsApp)
  and the floating WhatsApp button (`BotonFlotanteWhatsApp`, primary). They are the same action (sending the photo by
  WhatsApp) and the floating one hides itself (`boton-flotante-oculto`, aria-hidden) while `#cta-hero` or `#enviar-peticion`
  are in view, so both are never seen at once (if the browser has no IntersectionObserver, the floating button
  stays always visible). On the other pages the one-primary rule applies; on /contacto/ the only primary of the
  page is «Enviar petición».
- Visual: full-width image on mobile, 55-60 % on desktop; CTA right below.
- Long text: `--measure`, H2 = the searched question, paragraphs of 2-4 lines, CTA every 2 sections.
- Figures (`Cifras`): large mono number, unit in `ink-3`; never invented and never «0».
- Table: Astryx `Table`, max. 3 columns on mobile, no horizontal scroll; «Reparar» header on tape.
- Form (`Formulario`): `Field` + `TextInput`/`Select`/`Checkbox`/`TextArea`, label above, help below, error next to the
  field; piece with `SegmentedControl`; photo as a «Añadir foto del daño» button; sending/error/confirmation states (`Banner` ok).
- Astryx components: `Layout`, `Stack`, `Heading`, `Text`, `Link`, `Button`, `Card`, `Badge`, `Banner`, `Table`,
  `Field`, `TextInput`, `TextArea`, `Select`, `Checkbox`, `SegmentedControl`, `Image`, `EmptyState`, accordion if D0 confirms it.
- New compositions (register in `docs/astryx-componentes.md`): `CintaEtiqueta`, `DeslizadorAntesDespues`,
  `PasosTrabajo`, `TablaRepararCambiar`, `FranjaConfianza`, `TarjetaServicio`, `BotonWhatsApp`,
  `BotonFlotanteWhatsApp`, `CabeceraContacto`, `PrecioDesde`, `BloqueResenas`, `ListaZonas`, `FormularioContacto`
  (+ `CampoFoto`), `GaleriaFiltrable`, `MigasDePan`, `AcordeonFaq`, `IlustracionSvg`, `HuecoFoto`. They are built by the
  features that use them, after D0.

## Texts
- Tone: informal «tú», < 15 words per sentence, trade verbs. Never «usted», «soluciones integrales» or promises without data.
- CTA: «Manda la foto por WhatsApp» · «Llamar» · «Manda la foto del tuyo» · «Enviar petición».
- Help texts: photo «Con una foto del daño te decimos si tiene arreglo. Máximo 10 MB.»; phone «Te llamamos o escribimos a este número».
- Empty gallery: «Aún no hemos subido fotos de este trabajo. Mándanos la tuya y te decimos qué podemos hacer.» + WhatsApp.
  On /antes-y-despues/ it goes in an `EmptyState`: the first sentence is the title and the second, the description.
- Errors (`Errores`): «Falta tu teléfono.» · «El teléfono tiene que tener 9 cifras.» · «Marca la casilla de privacidad para
  enviar.» · «La foto pesa más de 10 MB; prueba con otra o envíala por WhatsApp» · «Solo se admiten fotos (JPG, PNG,
  WebP o HEIC)» · «Has enviado varias peticiones; llámanos o escríbenos por WhatsApp» · «No hemos podido enviar tu
  petición. No has perdido nada: llámanos o mándanos la foto por WhatsApp.»
- Confirmation: «Recibido. Te respondemos lo antes posible.» (or a confirmed lead time) + «¿Quieres adelantar la foto? Mándala por WhatsApp».

## Visual checklist
1. At 360 × 740 the first screen of the home page shows the tape, an H1 with «plato de ducha», the image and «WhatsApp» + «Llamar» without scrolling.
2. A single primary button per screen, `brand` #0A6E64 with white text, and it is WhatsApp.
3. Floating WhatsApp button on every page on mobile, with a shadow, not covering the form's submit button.
4. No public text says «PENDIENTE», «{{», «0 años» or shows counters without a figure.
5. The cream tape only in the hero, the slider, step numbers, the «Reparar» header and the eyebrow of the /contacto/ header.
6. Trust strip with 4 commitments and own icons right below the hero.
7. «¿Reparar o cambiar?» before «Cómo trabajamos», no horizontal scroll at 320 px.
8. Warm porcelain background alternating #FBFAF6 / #F3F0E7; white cards on `surface-1`.
9. Headlines in heavy Archivo, body text Figtree ≥ 16 px; prices and «PASO N» in mono.
10. Next to the hero CTA and in the form it says how many days the photo is kept; the same number on `/privacidad/`.
11. No stock images: client photo or SVG with the palette (gallery labelled «Ilustración»).
12. Dark mode: background #0F1716, text #F3F1EA, button #4CC2B1 with dark text; the tape stays cream with dark text.

## Rules for deliveries
1. Views compose with Astryx and the compositions in `web/src/ui/`. No loose `<style>`, `style=`, `<div>`/`<span>`, colours, sizes or fonts.
2. If a component is missing, it is composed in `web/src/ui/` with Astryx primitives and `var(--…)`, and registered in `docs/astryx-componentes.md`.
3. UI text in Spanish, short sentences, no jargon.
4. Mobile first: no horizontal scroll between 320 and 1440 px.

## Heading map (Spanish → English)
Code comments still cite the Spanish names (e.g. `brain/design.md § Portada`). The comments tranche updates them
with this table. Labels marked "bold label" are not headings but the bold lead-in of a paragraph or list item.

| Spanish | English |
|---|---|
| `# Diseño — Duchas 2` | `# Design — Duchas 2` |
| `## Ficha del encargo` | `## Brief sheet` |
| `## Intención` | `## Intent` |
| `## Competencia (docs/COMPETENCIA.md)` | `## Competition (docs/COMPETENCIA.md)` |
| `## Páginas y módulos` | `## Pages and modules` |
| `Portada` (bold label) | `Home` |
| `Platos de ducha` (bold label) | `Shower trays` |
| `Servicio (plantilla)` (bold label) | `Service (template)` |
| `Hoteles` (bold label) | `Hotels` |
| `Soporte` (bold label) | `Support` |
| `Antes y después` (inside `Soporte`) | `Before and after` (inside `Support`) |
| `## Referencias de diseño (detalle y URL en docs/COMPETENCIA.md)` | `## Design references (detail and URL in docs/COMPETENCIA.md)` |
| `## Mundo del producto` | `## Product world` |
| `Firma — «la línea de cinta»` (bold label) | `Signature — "the tape line"` |
| `## Dirección` | `## Direction` |
| `## Tokens (web/src/app/globals.css)` | `## Tokens (web/src/app/globals.css)` |
| `## Tipografía y forma` | `## Typography and shape` |
| `## Imágenes y señales de confianza` | `## Images and trust signals` |
| `## Patrones de pantalla` | `## Screen patterns` |
| `Cifras` (list item) | `Figures` |
| `Formulario` (list item) | `Form` |
| `## Textos` | `## Texts` |
| `Errores` (list item) | `Errors` |
| `## Lista de comprobación visual` | `## Visual checklist` |
| `## Reglas para las entregas` | `## Rules for deliveries` |
