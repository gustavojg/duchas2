# Astryx: what covers each piece (D0)

D0 gate of the PRD (ADR 0004). Exact pinned versions, in `web/package.json`:

- `@astryxdesign/core` **0.7.16**
- `@astryxdesign/theme-neutral` **0.7.16**
- `@astryxdesign/cli` **0.7.16**

How it was checked (from `web/`): `pnpm exec astryx search <piece>` to find the component and
`pnpm exec astryx component <Name>` to read its props. When bumping the version: `pnpm exec astryx upgrade
--from 0.7.16 --apply` and repeat this table.

## Pieces

Each row says «Astryx component: X» (used as is) or «composition with primitives: LocalName
(primitives used)» (own component in `web/src/ui/`, built only from Astryx primitives and `var(--…)`).

| Piece | Resolution | CLI notes |
|---|---|---|
| button | Astryx component: Button (`@astryxdesign/core/Button`) | `variant` primary/secondary/ghost, `size` sm/md/lg, `icon`, `href` (renders `<a>`). One primary per screen. |
| link | Astryx component: Link (`@astryxdesign/core/Link`) | |
| card | Astryx component: Card (`@astryxdesign/core/Card`) | `ClickableCard` for cards that link (services). |
| headline/text | Astryx component: Heading + Text (`@astryxdesign/core/Heading`, `@astryxdesign/core/Text`) | `Text type` body/large/label/supporting/code/display-1..3; `type="code"` gives the mono font of the tape and the prices. |
| layout/stack | Astryx component: Layout + Stack/VStack/HStack (`@astryxdesign/core/Layout`, `/Stack`, `/VStack`, `/HStack`) | Also `Grid`, `Section`, `Center`, `AspectRatio`. |
| accordion | Astryx component: Collapsible + CollapsibleGroup (`@astryxdesign/core/Collapsible`) | `search accordion` does not return an «Accordion»: the CLI points to Collapsible inside CollapsibleGroup for the accordion behavior. `AcordeonFaq` wraps it with the data of `faq.json`. |
| before/after slider | composition with primitives: DeslizadorAntesDespues (Slider, AspectRatio, Overlay, CintaEtiqueta) | Astryx has `Slider` (touch drag and keyboard arrows) but no image comparer. The clipping of the «after» image is done with SVG attributes (`clipPath`/`rect width`), not with `style=`, to respect the styles test. |
| text field | Astryx component: TextInput inside Field (`@astryxdesign/core/TextInput`, `/Field`) | |
| select | Astryx component: Selector (`@astryxdesign/core/Selector`) | There is no «Select»: `astryx component Select` answers «No component named "Select"» and suggests Selector. |
| checkbox | Astryx component: CheckboxInput (`@astryxdesign/core/CheckboxInput`) | `CheckboxList` for groups. |
| file attach | Astryx component: FileInput (`@astryxdesign/core/FileInput`) | Validates type, size and count. `CampoFoto` wraps it with the button «Añadir foto del daño». |
| textarea | Astryx component: TextArea (`@astryxdesign/core/TextArea`) | |
| field error | Astryx component: Field `status` + FieldStatus (`@astryxdesign/core/Field`, `/FieldStatus`) | `status={{type: 'error', message}}` next to the field; FieldStatus for custom controls. |
| banner | Astryx component: Banner (`@astryxdesign/core/Banner`) | Cookies and form confirmation. |
| image | composition with primitives: HuecoFoto (AspectRatio + native `<img>`, Thumbnail for thumbnails) | There is no «Image»: `astryx component Image` answers «No component named "Image"» and suggests Lightbox, Thumbnail, Overlay. The native `<img>` is wrapped in AspectRatio (4:3); while there are no photos, an illustration from `web/src/ui/art.tsx`. |
| breadcrumbs | Astryx component: Breadcrumbs + BreadcrumbItem (`@astryxdesign/core/Breadcrumbs`) | `MigasDePan` does not use it: the spec asked for an ordered list with HStack + Link + Text (see «Registered compositions»); the same breadcrumbs feed the BreadcrumbList JSON-LD. |
| segmented control | Astryx component: SegmentedControl (`@astryxdesign/core/SegmentedControl`) | Form piece and gallery filter. |

All pieces are resolved: open question 13 of the PRD is not needed.

## Registered compositions

Own components in `web/src/ui/`, built only from Astryx primitives and `var(--…)`. They are the only
files exempt from the «no `<div>`/`<span>`» rule of `web/src/estilos.test.ts` (which reads this table); the rest
of the rule (no hex, px, rem or `style=`) applies to them as well.

| Composition | File | Primitives | Status |
|---|---|---|---|
| CintaEtiqueta | `web/src/ui/CintaEtiqueta.tsx` | Text (`type="code"`, `as="p"`) + `cinta-etiqueta` class of globals.css (var(--color-tape), var(--color-on-tape), var(--spacing-*)). Eyebrow of the hero of `/` and of the header of `/contacto/` | created |
| BotonWhatsApp | `web/src/ui/BotonWhatsApp.tsx` | Button (`variante` primary by default or secondary, lg) + Icon with its own glyph; href with `waLink()` | created |
| BotonLlamar | `web/src/ui/BotonLlamar.tsx` | Button (secondary, lg) + Icon with its own glyph; href with `telLink()`. Used by the header (`Frame`) and the hero | created |
| `portada` container | `web/src/app/page.tsx` (+ `.portada` in globals.css) | VStack (`className="portada"`) wrapping hero and strip: padding-inline var(--spacing-4), max-inline-size var(--measure), margin-inline auto. Class only, no `<div>`/`<span>` of its own; it does not use `Section maxWidth` or `Layout contentWidth` because they render inline style | created |
| FranjaConfianza | `web/src/ui/FranjaConfianza.tsx` | Section (muted) + VStack/HStack (`ul`/`li`) + Text + IconoCompromiso from art.tsx; icon slot with the `franja-confianza-icono` class (var(--spacing-10)) | created |
| FormularioContacto | `web/src/ui/FormularioContacto.tsx` | Pure component (no fetch): VStack `as="form"` + Field + SegmentedControl (icon from art.tsx in `campo-pieza-icono`) + TextInput + Selector + TextArea + CheckboxInput + Link + Banner (`collapsible={false}`, no `endContent`, which renders inline style) + primary Button «Enviar petición» (`#enviar-peticion`) + secondary BotonLlamar/BotonWhatsApp. Honeypot `web` as a native `<input>` with the `campo-trampa` class, and hidden `pagina_origen` | created |
| EnviarContacto | `web/src/ui/EnviarContacto.tsx` | Client container with no UI of its own: state, validation with `contactoSchema` and multipart `fetch` to `/api/contacto`; renders FormularioContacto. Used by `/contacto/` and the home page | created |
| BotonFlotanteWhatsApp | `web/src/ui/BotonFlotanteWhatsApp.tsx` | Button (primary, lg) + Icon with the glyph of BotonWhatsApp; href with `waLink(numero, mensajePorRuta(usePathname()))`. `boton-flotante` class (fixed bottom right, `--radius-full`, `--shadow-1`, `--z-flotante`) and `boton-flotante-oculto` (aria-hidden, without unmounting) while IntersectionObserver sees `#cta-hero` or `#enviar-peticion`. Mounted once in `layout.tsx` | created |
| CampoFoto | `web/src/ui/CampoFoto.tsx` | Field (`detached` help and error) + Button «Añadir foto del daño» / «Quitar foto» + Text over a native `<input type="file">` with the `campo-foto-input` class. It does not use FileInput: it silently drops types outside `accept` and the warning has to be the one from lib/contacto.ts | created |
| TarjetaServicio | `web/src/ui/TarjetaServicio.tsx` | ClickableCard (`href` = `servicio.ruta`) only when the route has a generated page (`rutaGenerada` of `web/src/lib/paginas.ts`, which derives it from the `page.tsx` files of `web/src/app`; `enlazar` prop to force it); otherwise a Card with no `href` and no `<a>` with the same content. Padding 6 large / 4 compact. + HStack (the large one with `wrap="wrap"`: text next to the icon on desktop, below on mobile) + VStack + Heading 3 (`type="display-3"` in the large one) + Text + IconoServicio from art.tsx (`imagen_tarjeta`); icon width with the `tarjeta-servicio-icono` class (var(--spacing-12), double with `data-tamano="grande"`) and minimum width of the large text with `tarjeta-servicio-textos` (5 × var(--spacing-12)). No price | created |
| PrecioDesde | `web/src/ui/PrecioDesde.tsx` | Text: `type="code"` (mono, `size="xl"`) with the confirmed figure of `precioDesde()`; plain Text with «Pide presupuesto gratuito». Never «0» | created |
| PasosTrabajo | `web/src/ui/PasosTrabajo.tsx` | VStack (`as="ol"`/`"li"`) + Text (`type="code"`, «PASO N», `paso-numero` class: var(--color-tape), var(--color-on-tape), var(--spacing-*)) + Heading 3 + Text + secondary BotonWhatsApp in the step with `accion: 'whatsapp'` (no number, no button). Texts already resolved by `resolverPasos()` | created |
| TablaRepararCambiar | `web/src/ui/TablaRepararCambiar.tsx` | Table in children mode (TableHeader/TableBody/TableRow/TableHeaderCell/TableCell), 3 columns (concept, Reparar, Cambiar), wrapping text; «Reparar» header with the `tabla-cabecera-reparar` class (tape); cost figures in Text `type="code"`; source in Text supporting only with the cost row. Rows from `filasComparativa()`. Watch out: Table renders its own overflow `style` on its scroll container (`--x-overflowX:clip…`), which the tests tolerate only on that element | created |
| ListaZonas | `web/src/ui/ListaZonas.tsx` | VStack + AnillosZonas from art.tsx (width with the `lista-zonas-anillos` class) + two groups with Heading 3 and HStack (`as="ul"`, `wrap`) of VStack `as="li"` with Text. No Badge or CTA (the parent adds it) | created |
| AcordeonFaq | `web/src/ui/AcordeonFaq.tsx` | Collapsible + CollapsibleGroup (`type="single"`, `hasDividers`) + Text (`as="p"`); all closed at first, native `<button>` trigger with `aria-expanded`. `'use client'` (Collapsible keeps the state) | created |
| BloqueResenas | `web/src/ui/BloqueResenas.tsx` | VStack (`section`/`ul`/`li`) + Heading (level 2) + Text (`type="code"` for the rating); rating and count from `resumenResenas()`/`notaVisible()` of seo.ts. Without reviews it returns null | created |
| HuecoFoto | `web/src/ui/HuecoFoto.tsx` | AspectRatio + native `<img>` + art.tsx + CintaEtiqueta; `compacta` (thumbnails): only the illustration, no tapes, warning or `hueco`; the caller puts a single «ILUSTRACIONES» tape on top | created |
| DeslizadorAntesDespues | `web/src/ui/DeslizadorAntesDespues.tsx` | Slider (`isLabelHidden`, «Comparar antes y después», 0-100, initial 50) + AspectRatio 4:3 + Overlay (`scrim={false}`, tapes) + CintaEtiqueta «ANTES»/«DESPUÉS»; clipping of the «after» image with `<clipPath><rect width={position}>` and handle (`<line>`/`<circle>` with var(--…)). Without photos, the art.tsx illustration (PlatoPartido) on the same SVG canvas (bottom layer veiled, top one clipped) and the handle following the Slider; «ILUSTRACIÓN» tape on top and the warning + `hueco` once below. `'use client'` (position state) | created |
| MigasDePan | `web/src/ui/MigasDePan.tsx` | `<nav aria-label="Migas de pan">` + HStack (`as="ol"`/`"li"`, `wrap`) + Link in each crumb except the last, which is Text (`supporting`) with `aria-current="page"` on its `li`; «›» separator in Text with `aria-hidden`. Server. The page passes the same list to `jsonLdBreadcrumbList()` of seo.ts | created |
| PlantillaServicio | `web/src/ui/PlantillaServicio.tsx` | Pure server component (props `servicio`, `servicios`, `negocio`, `modo`, `galeria`): VStack `portada` + MigasDePan + CintaEtiqueta + Heading 1 «<servicio> en Madrid» + HStack `#cta-hero` (primary BotonWhatsApp with `whatsapp_mensaje`, BotonLlamar) + VStack `as="section"` sections with Heading 2: problem, steps (`ol` with «PASO N» in Text `type="code"` + `paso-numero`), PrecioDesde, DeslizadorAntesDespues (pairs of the service or `parHueco()`), AcordeonFaq, closing and 2-3 TarjetaServicio. Service and BreadcrumbList JSON-LD. Used by `/servicios/[slug]/` | created |
| PasosServicio | `web/src/ui/PlantillaServicio.tsx` | Exported next to PlantillaServicio (props `pasos`, `etiqueta`): VStack `as="ol"` with `aria-label` + one VStack `as="li"` per step with Text (`as="p"`, `type="code"`, `weight="bold"`, `paso-numero` class of globals.css: the tape) «PASO N» and Text (`as="p"`) with the step. Server. It does not reuse PasosTrabajo because that one expects `PasoResuelto` (H3 title, deadline and WhatsApp action from pasos.json) and here each step is a string of `servicio.como` (servicios.json). Used by PlantillaServicio (`/servicios/[slug]/`) and `/hoteles-y-comunidades/` | created |
| GaleriaFiltrable | `web/src/ui/GaleriaFiltrable.tsx` | `'use client'` (filter state, initially «todos»): SegmentedControl + SegmentedControlItem with `opcionesFiltro()` inside VStack `filtro-galeria` (globals.css, only `var(--…)`): `hug` layout with the options on several rows (`flex-wrap`) that share the width, and a label that does not fit on its own row breaks into lines; all are read in full at 360 px and the page has no horizontal scroll (tests/e2e/galeria.spec.ts) + VStack `as="ul"` of pairs (`li` with Card, Text with the service name and two HuecoFoto: `<img alt>` or the placeholder) + secondary BotonWhatsApp after each block of 6 (`grupos()`) except the last; without pairs, `GALERIA_VACIA` + BotonWhatsApp. Used by `/antes-y-despues/` | created |
| BannerCookies | `web/src/ui/BannerCookies.tsx` | `'use client'`. `BannerCookiesVista` (pure): VStack `banner-cookies` (globals.css: fixed bottom left above the WhatsApp pill, `--spacing-*`, `--size-element-lg`, `--measure`, `--z-flotante`) + Banner (`info`, `container="card"` with no elevation or shadow of its own: the border separates it from the content, `collapsible={false}`, no `endContent`, which renders inline style) + Text with Link to `/cookies/` + HStack `banner-cookies-acciones` (two equal columns) with Button «Aceptar» and «Rechazar» (both secondary, lg: the primary is WhatsApp). `BannerCookies({ ga4Id })`: without a valid id (`ga4IdValido` of lib/analitica.ts) it returns null; with an id it reads the choice from localStorage in the effect (the static HTML carries nothing), renders the view with no choice and injects gtag.js into `document.head` only with 'aceptadas' (idempotent). Mounted once in `layout.tsx` | created |
| PieSitio | `web/src/ui/PieSitio.tsx` | Server. VStack `pie-sitio` (globals.css: the column of `.texto-largo`, only `var(--…)`) + HStack (`wrap`) of VStack columns: brand in Heading 2 + `tel:` Link (`telLink`) + WhatsApp Link (`waLink`) + confirmed opening hours in Text supporting; `nav` «Servicios» (Heading 2 + Link per service with a page) and `nav` «Legales» (Link to each page of `LEGALES`); photo retention in Text supporting. Mounted in `layout.tsx` as the `footer` of Frame | created |
| PaginaTexto | `web/src/ui/PaginaTexto.tsx` | Server. VStack (`gap` 5) with the `.texto-largo` class of globals.css (reading column with `--measure`, `margin-inline: auto` and `--spacing-*` padding) + the only Heading 1 + the sections it receives (Heading 2 + Text). Used by the legal pages (`/aviso-legal/`, `/privacidad/`, `/cookies/`) and `/quienes-somos/` | created |

Implementation notes:

- Without the StyleX compiler `xstyle` cannot be used. Compositions that need a token that no prop
  exposes (the cream of the tape, the icon width) use a class from `web/src/app/globals.css` declared with no
  layer, which wins over `@layer astryx-base` and contains only `var(--…)`.
- `Button size="lg"` takes its height from `--size-element-lg` (36 px in Astryx). globals.css sets it to
  `var(--spacing-12)` (48 px) so that «Manda la foto por WhatsApp» and «Llamar» measure ≥ 44 px.
- Astryx `Icon` is a client component: a glyph passed as a function only works from a
  `'use client'` file (that is why BotonWhatsApp and BotonLlamar are client components, and Frame stays a server one).
- AspectRatio and Slider render `style="--x-aspectRatio…"` / `style="--_slider-…"` (internal Astryx
  variables, numbers only): the HTML tests ignore them and still forbid any other `style=`.
- `Grid` with `columns` renders `style="--x-gridTemplateColumns…"`: lists use VStack/HStack instead.

Planned by `brain/design.md` (built by the feature that uses them): CabeceraContacto,
IlustracionSvg.
