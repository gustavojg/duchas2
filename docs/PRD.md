# PRD: Duchas 2 — shower tray repair and enamelling website in Madrid

Date: 2026-11-14 · Revision 1 · Sources: `docs/vision.md` (main source) and `docs/research.md`.

## Introduction: the person's vision

This PRD respects the initial vision as it was given. The key ideas, in the words of the vision:

> «Web comercial en React para una empresa de Madrid que repara y esmalta platos de ducha, bañeras y
> sanitarios sin obras ni polvo, con catálogo de servicios, preguntas frecuentes, galería antes/después y
> contacto por teléfono y WhatsApp; toma como referencia de contenido y estructura la web de Repaban
> (repaban.es) y la supera en claridad, SEO y conversión.»

> «Quien tiene el plato roto cree que hay que cambiarlo (obra, polvo, 900-1.500 €). La web tiene que
> explicar en dos minutos que se repara y esmalta en el sitio, en pocas horas, con garantía por escrito,
> y convertir esa visita en una llamada o un WhatsApp con foto del daño.»

> «Honesto: no prometer plazos ni precios que el cliente no confirme; donde falte el dato, texto
> provisional marcado como {{PENDIENTE}}.»

Decisions of the vision that this PRD does not change:
- Shower trays are the **main service** and the first in the catalogue.
- React, static HTML per page, **Astryx** design system (no design system of our own, no loose HTML).
- A single phone number and a single WhatsApp across the whole site; `{{MARCA}}` and `{{PENDIENTE}}` where data is missing.
- Tone in the informal «tú», short sentences, honest: no prices, deadlines, years or reviews are published unconfirmed.
- Content in data files that can be edited without touching components.
- Everything works and is tested locally, with no paid services.
- The MVP scope is the 5 features suggested in the vision.

The improvements that came out of discovery were proposals and the person accepted all of them (decision:
«todas»). They are incorporated as decisions in the section **Accepted change proposals** and in the
criteria of F1, F2 and F4 that cover them.

### Common rule: confirmed data and fallback texts

Every deadline, price, figure or commercial promise comes from the contact/business file and is only shown if
it is marked as confirmed by the client. If it is not, a fixed fallback text that promises nothing is shown.
This table is binding for F1-F5:

| Data | Text if confirmed (example) | Fallback text if NOT confirmed |
|---|---|---|
| Quote deadline | «Presupuesto gratuito en 24 h» | «Presupuesto gratuito y sin compromiso» |
| Repair duration | «Reparado en unas horas» / «en el día» | «Sin obras ni polvo» |
| Form response deadline | «Te respondemos en menos de 24 h» | «Te respondemos lo antes posible» |
| Years of experience | «{N} años reparando baños» | The figure is hidden (no number is shown) |
| Warranty | «Garantía por escrito de {N} años» | «Garantía por escrito» + `{{PENDIENTE}}` for the term |
| "From" price | «Desde {X} €» | «Pide presupuesto gratuito» |

In the local development environment the gaps may show as `{{PENDIENTE}}` so that the client
spots them; the fallback text is what the visitor sees in the production build. An acceptance criterion
that mentions a deadline is met with either column depending on the state of the data.

## 1. Goal and value proposition

**MVP goal:** that a private individual in Madrid who arrives from a phone with a damaged shower tray
understands in under two minutes that it can be repaired without building work and with a warranty, and
writes on WhatsApp with a photo, calls or fills in the form.

**Value proposition:** repair and enamel the shower tray (and the bathtub or the tiles) at home, with no
building work or dust, for far less than replacing it, with a free quote from a photo and a written
warranty.

**Why now and why it wins** (evidence from `docs/research.md`):
- No competitor in Madrid (Repaban, Redesban, Vilasmalt, Caldisban) has the shower tray as its main
  service; they all mention it in passing.
- None publishes prices or reviews of their own, and almost none gives a warranty term. Repaban has two
  different phone numbers and a 2019 copyright.
- The substitute (replacing a bathtub with a shower tray) costs 865-1,200 € in Madrid; enamelling a bathtub costs
  150-400 € according to portals. That difference is the selling point.

**MVP success metrics** (checkable locally):
- From the home page on a phone (360 px), the «Llamar» and «WhatsApp» buttons are visible without scrolling.
- Mobile Lighthouse ≥ 90 on all four metrics on the home page, the shower tray page and the FAQ.
- A submitted form arrives by email (Mailpit locally) and is stored locally.

## 2. Avatar

**Marta Gil, 47, Carabanchel (Madrid).** Office worker; lives with her partner and two teenage
children in a 1980s flat with a porcelain shower tray on which a glass jar was dropped:
it has a chip with a growing rust stain. She searches from her phone, in the bathroom, with the damage
in front of her: «plato de ducha desconchado arreglar».

- **What she wants:** to know whether it can be fixed without replacing the tray, roughly how much it will cost, and to
  send a photo so someone tells her something quickly, without having to explain it by phone during
  working hours.
- **What frustrates her:** thinking she has to lift tiles and pay more than 1,000 €; websites with long texts
  in the formal «usted» that give no price; not knowing whether the number she calls is the right one; asking for a
  quote on a portal and receiving five calls from strangers; not knowing how long she will be without a
  shower.

**Secondary visitor:** Javier, maintenance manager of a 60-room hotel in central
Madrid, who needs to renovate 15 bathtubs without closing rooms for more than a day. He is interested in the
«Hoteles y comunidades» page, the references and the written warranty.

## 3. MVP scope

Five features, the ones from the vision. All content comes from data files; where client data is
missing, the common rule on confirmed data (above) applies.

### D0. Mandatory prior dependency: Astryx validation (blocks F1, F2, F4 and F5)

It is not a user feature, it is a gate. Before building components for F1, F2, F4 and F5:

- The architect pins the exact version of `@astryxdesign/core` in `package.json` and lists its components
  with its CLI (`npx @astryxdesign/cli component --list` or a documented equivalent).
- Leaves in `docs/astryx-componentes.md` a table with these pieces and, for each one, which Astryx
  component is used: button, link, card, headline/text, layout/stack, **accordion/collapsible** (FAQ),
  **before/after slider**, **text field, selection dropdown, checkbox, file attachment,
  text area, field error message** (form), banner (cookies) and image.
- **Approved alternative** if a piece is missing: compose it from Astryx primitive components
  (Stack, Box/Layout, Button, Text…) and only their tokens (`--color-*`, `--font-*`, `--spacing-*`), in a
  component of the project's own documented in that table. This meets the vision (it is composed with Astryx,
  it is not a design system of our own). For the slider and the fields, the minimum essential native element
  (`input type="range"`, `input`, `select`, `input type="file"`) is wrapped in that composition and
  styled only with Astryx tokens.
- If a piece cannot be resolved even that way, the work stops and the person is asked (open
  question 13) before continuing with the affected feature.

Acceptance criteria:
- `docs/astryx-componentes.md` exists with the pinned version and one row for each listed piece, with
  «Astryx component» or «composition with primitives» and its name.
- A code search for hand-written colors, font sizes or spacings (outside Astryx
  tokens) returns no results.

### F1. Complete home page

Hero with a benefit headline and «Llamar» and «WhatsApp» buttons; trust strip; service catalogue
in cards (shower tray first); «how we work» in 4 steps; before/after with a slider; "from" prices;
reviews; short FAQ; areas; form.

Acceptance criteria:
- On a 360 px phone, without scrolling, the user sees the headline, «Llamar» and «WhatsApp».
- The headline talks about repairing without building work and with a warranty; it only says «en el día» or «en unas horas» if the
  duration is confirmed in the data; otherwise it uses the fallback text from the table.
- The «Llamar» and «WhatsApp» buttons measure at least 44 × 44 px and open `tel:` and `wa.me` with the number from the
  contact file.
- The trust strip shows written warranty, «sin obras» and «hoteles»; the years only appear
  if confirmed and the warranty term follows the fallback texts table.
- The first catalogue card is «Reparación y esmaltado de platos de ducha»; there is one card per
  service in the data file and each one leads to its page.
- The «how we work» block shows 4 steps in this order: photo via WhatsApp → quote → repair
  → warranty. Step 2 says «en 24 h» and step 3 «en unas horas» only if those deadlines are
  confirmed; otherwise «Presupuesto gratuito y sin compromiso» and «Reparación sin obras ni polvo» are shown.
- When a deadline is changed in the data file from "not confirmed" to "confirmed" and the site is regenerated, the
  home page text changes without touching components.
- The user can drag the before/after slider with a finger and move it with the keyboard arrow keys;
  there is a link to the full gallery.
- The prices block shows the confirmed "from" amounts; if there are none, it shows the fallback
  quote text and a WhatsApp button.
- The reviews from the file are shown with the average rating and the number of reviews; the rating shown matches the one in
  the structured data. If the file has no reviews, the block does not appear and no
  AggregateRating is emitted.
- The short FAQ shows between 4 and 6 questions that open and close when tapped (and with the keyboard) and
  links to the full FAQ.
- There is a «¿Reparar o cambiar?» block with a short table of cost, time and building work (repair versus
  replacement); the figures come from the data file and follow the confirmed data rule; without
  confirmed figures, the table compares only time and building work («sin obras ni polvo» versus building work).
- There is no horizontal scroll between 320 and 1440 px.

### F2. Shower tray repair and enamelling page

A long page worked for SEO: damage (crack, knock, chip, perforation, stains, loss of
gloss), colour change, anti-slip, materials that are repaired, process, indicative price,
before/after of the service, its own FAQ and a call to action.

Acceptance criteria:
- The page has a single H1 that includes «plato de ducha» and «Madrid», and a unique title and description.
- The user finds one section for each damage in the list and one for anti-slip and colour change.
- The same «¿Reparar o cambiar?» block from the home page is shown, summarised and without per-district pages.
- The list of materials that are repaired is shown; a material not confirmed by the client does not appear as
  repairable (locally `{{PENDIENTE}}` is shown).
- There are at least 5 collapsible shower tray frequently asked questions (how long it lasts, when the shower can be used,
  which materials, anti-slip, knock/chip and rust); answers with deadlines
  follow the fallback texts table.
- The WhatsApp button on this page opens a preloaded message that mentions the shower tray
  page and asks for a photo of the damage.
- There is a before/after gallery with only photos of the «platos de ducha» service (or placeholders marked with the
  final size and which photo goes there).
- Viewing the page source reveals valid Service, FAQPage and BreadcrumbList structured data
  (they pass the schema.org validator), and the breadcrumbs are visible on screen.
- Mobile Lighthouse ≥ 90 on all four metrics.

### F3. Pages for the remaining services and «Hoteles y comunidades»

Eight service pages (full bathtubs, partial enamelling, perforated and rust, tiles, clawfoot
bathtubs, joints and sealing, shower screens, marble and stone) plus «Hoteles y comunidades», all with the same
template and generated from the services file.

Acceptance criteria:
- There is one page for each service in the file; when a new service is added to the file and the
  site is regenerated, its page and its card appear without touching components.
- Each page shows: which problem it solves, how it is done, confirmed "from" price or the fallback
  text, before/after of the service, 2-4 questions of its own and call and WhatsApp buttons.
- The WhatsApp of each page carries a preloaded message that names that service.
- Each page has a unique title, description and canonical, and Service and BreadcrumbList data.
- «Hoteles y comunidades» explains how bathrooms are renovated without closing rooms, shows the
  references from the file (if there are none, the block does not appear) and a WhatsApp with a message for businesses.
- At the end of each page there are links to 2-3 related services.

### F4. Support pages: FAQ, Rates, Before and after, About us, Areas, Contact and legal

Acceptance criteria:
- **FAQ:** shows all the questions in the file grouped by topic, collapsible, with FAQPage
  data; it includes the 7 from the reference adapted to the shower tray and the ones of its own from the vision.
- **Rates:** table of "from" prices per job with the note «precio orientativo; el presupuesto final
  depende del daño»; jobs without a confirmed price show the fallback quote text.
- **Before and after:** the user filters the gallery by service and only sees the photos of that service;
  each photo has a descriptive alt; the placeholders without a photo show which photo goes there.
- **About us:** way of working, years (only if confirmed) and warranty with term and conditions
  according to the fallback texts table.
- **Areas where we work:** list of Madrid city and municipalities of the metropolitan area from the file.
- **Contact:** a single phone, a single WhatsApp, email, opening hours and form.
- **Legal notice, privacy and cookies:** they exist, linked from the footer; they show company name, tax ID and
  address from the file (or `{{PENDIENTE}}`).
- **Privacy and retention:** the privacy page states the controller, purpose, legal basis and the
  retention period of requests and photos, which is read from the same configuration value used by the
  automatic deletion of F5 (90 days by default). When that value is changed and the site regenerated, the text changes.
- Across the whole site the phone number shown is the same: searching for the number on any page only
  finds the one from the contact file.
- The build generates `sitemap.xml` with all the pages, `robots.txt`, Open Graph per page and
  LocalBusiness on the home page.
- **Draft mode:** while `{{PENDIENTE}}` remains in the legal notice, phone or warranty, the build
  adds `noindex` to every page and prints a console warning listing the missing data; with
  everything complete, the build adds no `noindex` and does not warn.
- Without analytics configured there is no cookie banner; when a GA4 ID is pasted into the configuration
  a banner appears with «Aceptar» and «Rechazar» equally visible, and GA4 does not load until accepted.

### F5. Contact and conversion

Preloaded WhatsApp per page, phone with `tel:` and opening hours, and a form with a photo that sends an email and
stores the request locally.

Environment: the site is Next.js with static export (accepted decision) and in the MVP submission is
handled by a small Node service of our own that runs **only locally**, and the
email goes out to **Mailpit** locally (normal SMTP configurable through environment variables for when it is
deployed). No external service is contracted or configured.

Fixed values (configurable through environment variables; these are the defaults):
- Photo: **one** optional photo, JPEG, PNG, WebP or HEIC formats, **maximum 10 MB**.
- Limit: **5 submissions per IP in a 60-minute window**.
- Retention: **90 days** (pending confirmation by the client, open question 8).

Acceptance criteria:
- The form asks for name, phone, type of piece (shower tray, bathtub, tiles, other), damage,
  optional photo, area and message, plus a mandatory privacy acceptance checkbox with a link.
- If the user leaves name or phone empty, does not tick the checkbox, or the phone has no valid format
  (9 Spanish digits, with or without +34), they see a message next to the field and the form is not sent. If the
  validation reaches the server and fails, it responds **HTTP 400** with the wrong field and the user sees the
  message next to that field.
- The user can attach a photo from the phone camera or gallery. If the photo exceeds 10 MB they see
  «La foto pesa más de 10 MB; prueba con otra o envíala por WhatsApp» before sending; if the server
  receives a larger file it responds **HTTP 413** and the same notice is shown. If it is not JPEG, PNG, WebP or HEIC
  they see «Solo se admiten fotos (JPG, PNG, WebP o HEIC)» and the server responds **HTTP 415**.
- On successful submission (**HTTP 201**), the user sees a confirmation with the response deadline according to the
  fallback texts table and a WhatsApp button in case they want to send the photo ahead.
- The company receives an email with all the fields and the photo attached (checkable in Mailpit locally), and
  the request is stored locally with its photo.
- A submission with the honeypot field filled in gets the same success response (HTTP 201) so as not to
  give clues, but it generates no email and is not stored.
- The sixth submission from the same IP within 60 minutes responds **HTTP 429** without sending email or storing,
  and the user sees «Has enviado varias peticiones; llámanos o escríbenos por WhatsApp» with both buttons.
  After the window, they can submit again.
- If submission fails (server down or **HTTP 5xx**), the user sees an error message with the phone and
  the WhatsApp, and does not lose what they typed.
- **Automatic deletion:** requests and their photos older than the configured period are deleted
  automatically (at service start and once a day). Test: with the period at 0 days or with a request with an
  old date, after running the cleanup neither the request nor its photo exists in local storage;
  a recent request is still there.
- The floating WhatsApp button on mobile is on every page and its message changes according to the page.

## 4. After the MVP

- Pages per district and municipality of Madrid (reusing the area data of the `duchas` product).
- Password-protected admin panel to view requests and edit services, prices, reviews and
  gallery.
- Automatic Google reviews (Places API, has a per-use cost) with cache and fallback file.
- Blog with an SEO template and 10 articles.
- Indicative quote calculator that ends in a preloaded WhatsApp.
- Areas map (OpenStreetMap/Leaflet).
- Production deployment: domain (paid, ~10-15 €/year), static front hosting and hosting
  of the form service with real SMTP.
- Self-hosted analytics (Plausible/Umami) if GA4 is not used.

## 5. User stories

1. As Marta, with the chipped tray in front of me, I want to see on the first phone screen that it
   is repaired without building work and a WhatsApp button, so I can send the photo in a minute.
2. As Marta, I want to know a "from" price before writing, to check that repairing is much
   cheaper than replacing the tray.
3. As Marta, I want to see before and after photos of trays like mine, to believe it turns out well.
4. As Marta, I want to know how long I will be without a shower and what written warranty they give me, to
   make up my mind.
5. As Marta, I want to fill in a form with a photo outside office hours, so they call me the next
   day without me having to explain everything.
6. As Marta, I want to know whether they work in Carabanchel, so I do not waste time.
7. As Marta, I want to know how long they keep the photo of my bathroom, so I can trust sending it.
8. As Javier (hotel), I want a page that explains how they renovate bathrooms without closing rooms and with
   references, to ask for a quote for 15 bathtubs.
9. As a visitor searching for «esmaltar bañera precio», I want to reach a clear rates page, so I
   do not have to ask for a quote on a portal.
10. As the owner of {{MARCA}}, I want to change prices, deadlines, reviews, services and photos by editing data
    files following the README, without touching components.
11. As the owner of {{MARCA}}, I want to receive each request by email with the photo, to quote without
    travelling.

## 6. Risks and dependencies

**Blocking technical dependency:**
- D0 (Astryx validation) must be closed before building F1, F2, F4 and F5. Astryx is beta, its
  current version is unclear and it only documents Next.js and Vite; the research does not confirm accordion,
  slider or form fields.

**Client dependencies (they block publishing, not building):**
- Trade name, logo, company name, tax ID and address (legal notice, LSSI art. 10).
- A phone, a WhatsApp, an email and opening hours.
- Years of experience and duration and conditions of the warranty.
- Real deadlines: quote, response, repair duration and time before using the shower.
- Materials it really repairs (repairing cracks in resin is debatable and is not promised without
  confirmation).
- "From" prices it agrees to publish.
- Real areas.
- 10-20 horizontal before/after photos per service; real reviews and a «write a review» link.
- References from hotels or communities.

**Legal:**
- GDPR for the form with photos of homes: privacy text, legal basis and retention period with
  automatic deletion (in the MVP, 90 days configurable until the client confirms).
- Cookies: without analytics there is no banner; with GA4, prior consent.
- Reviews, years and prices must be real; structured data must match what is visible.
- Do not copy texts, names or photos from Repaban or other competitors.

**Technical:**
- Next.js with static export (accepted decision): the form (SMTP, photo, per-IP limit) needs a separate Node
  service, which in the MVP runs only locally with Mailpit.
- Sitemap and robots: generate them in a build script instead of with the dynamic Next route.
- Lighthouse ≥ 90 depends on the client's photos being compressed to WebP with a fixed size.
- iPhone HEIC photos are accepted as an email attachment; they are not shown on the web.

**Adoption:**
- Habitissimo and Cronoshare dominate price searches; a new website will take months to rank.
- Without real photos and reviews, the home page loses its main argument.
- If the client does not confirm deadlines or prices, the fallback texts leave the website as cautious as
  the competition on those points; the differentiator remains the shower tray, mobile conversion and the
  single phone number.

## 7. Accepted change proposals

The person decided «todas»: the three discovery proposals are now PRD decisions.

1. **«¿Reparar o cambiar?» block on the shower tray page and on the home page (accepted).** A short table
   of cost, time and building work: repair versus replacement (865-1,200 € in Madrid according to
   Cronoshare). Rationale: the research marks it as a complementary differentiator and it dismantles Marta's
   belief. Impact: one more section in data and template, low cost; stepping on the
   `duchas` product is avoided with a summarised block without per-district pages. Covered in F1 and F2.
2. **Next.js with static export plus a small Node service for the form (accepted).**
   Rationale: it is the only combination with an official Astryx guide; with Astro it is not documented. The
   service handles SMTP, photo and per-IP limit, and the sitemap is generated in the build. Impact: two processes locally
   instead of one; less risk than Astro with untested StyleX. Covered in F5 and in Risks.
3. **Draft mode until the legal data is available (accepted).** While `{{PENDIENTE}}` remains in the legal
   notice, phone or warranty, the site goes out with `noindex` and the build warns about what is missing. Rationale: without
   company name and tax ID it cannot be published (LSSI art. 10) and unconfirmed figures are a legal risk.
   Impact: low cost; avoids indexing a website with gaps or invented data. Covered in F4.

## 8. Proposals rejected by the person

None: the person accepted all the proposals.

## 9. Open questions

1. Trade name, logo, company name, tax ID and address for the legal notice?
2. What are the single phone, WhatsApp, email and opening hours?
3. How many years of experience and how long is the warranty? What does it cover?
4. Which tray materials does it really repair (resin, mineral-filled, acrylic, ceramic, stone, iron)?
   Does it repair cracks in resin?
5. Which "from" prices does it agree to publish? If none, is the Rates page kept with the
   fallback text or removed from the menu?
6. How long must one wait to use the shower after the repair?
7. Is the quote by photo indicative or binding?
8. Does it accept keeping requests and photos for 90 days (MVP default) or prefer another period?
9. Which areas does it really cover? Can it commit to «presupuesto en 24 h», «respuesta en 24 h» and
   «reparación en unas horas / en el día»?
10. Are the form limits fixed for the MVP (10 MB photo, 5 submissions per IP per hour) fine or
    does it want others?
11. Is GA4 enabled in the MVP (with a banner) or is it launched without analytics?
12. Are there before/after photos, real reviews and hotel references already available?
13. If D0 reveals that Astryx does not allow resolving a piece (for example the slider or the file
    field) even by composing with its primitives, is a minimal local component styled with its
    tokens accepted or is that piece removed from the MVP?

## Cambios

- 2026-12-04 · 19265f1eec · Translate brain and README to English (tranche 1: docs and brain) (PR #34)
- 2026-12-05 · aaf36e2731 · Ignore the factory-written ADR status line in the English docs guard (PR #36)
- 2026-12-05 · dddfdd74fd · Exempt factory-parsed Estado: lines from the English docs guard (PR #37)
- 2026-12-05 · 40c1c826af · Translate docs/ to English (tranche 2, part 1) (PR #38)
- 2026-12-05 · 5208f2f06f · Añadir /preguntas-frecuentes/ al smoke de staging (PR #35)
