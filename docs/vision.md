Duchas 2: prompts for the factory
Working document. What goes in each field of the New idea → Write it myself screen (id, one-sentence idea and initial vision). Date: 2026-11-14.

Content reference analysed: https://www.repaban.es (home, /servicios/, /preguntas-frecuentes/, /quienes-somos/). What is taken from there is the structure of services, the frequently asked questions and the selling points; the text, the name and the photos are ours. No literal text is copied.

Difference from the already existing duchas product (node-hono-sqlite, Astro/Eleventy): duchas revolves around «reparar vs. cambiar» with per-neighbourhood pages. Duchas 2 is a website for an enamelling and repair company with a service catalogue in the Repaban style, built in React with the Astryx design system.

1. Main prompt (screen «Escribirlo yo mismo»)
Field «id del proyecto nuevo»
duchas2
Field «La idea en una o dos frases»
«Web comercial en React para una empresa de Madrid que repara y esmalta platos de ducha, bañeras y
sanitarios sin obras ni polvo, con catálogo de servicios, preguntas frecuentes, galería antes/después y
contacto por teléfono y WhatsApp; toma como referencia de contenido y estructura la web de Repaban
(repaban.es) y la supera en claridad, SEO y conversión.»
Field «Visión inicial»
Copy it whole.

WHO IT IS FOR
- Product client: a company that restores shower trays, bathtubs and sanitary ware in Madrid
  (trade name pending; use {{MARCA}} throughout the site until it is given).
- Website visitors, by priority:
  1. Private individuals with a damaged shower tray or bathtub (crack, chip, knock, rust, perforation,
     loss of gloss, outdated colour) who look for a fix without building work. They arrive from a phone with the
     damage in front of them.
  2. Hotels, communities and property administrators who need to renovate many bathrooms without closing
     rooms or lifting tiles.

WHAT PROBLEM IT SOLVES
«Quien tiene el plato roto cree que hay que cambiarlo (obra, polvo, 900-1.500 €). La web tiene que
explicar en dos minutos que se repara y esmalta en el sitio, en pocas horas, con garantía por escrito,
y convertir esa visita en una llamada o un WhatsApp con foto del daño.»

CONTENT REFERENCE: REPABAN (https://www.repaban.es)
The researcher must read it in full (home, Servicios, Esmaltar bañera, Antes y Después, Preguntas
Frecuentes, Quiénes somos, Contacto) and extract the structure of services, the repeated arguments and the
questions it answers. What I have already seen there and want to reproduce, improved:
- Catalogue of 8 services in cards with a photo: bathtub enamelling, partial enamelling (chips),
  repair of perforated bathtubs and rust, tile enamelling, restoration of clawfoot bathtubs,
  joint renewal, shower screen installation, marble polishing. Shower trays only appear in
  passing: on our site they are the MAIN SERVICE and the first in the catalogue.
- Arguments: «sin obras ni polvo», «en pocas horas», «económico», «certificado de garantía en todos los
  trabajos», new products and techniques, anticorrosion base before enamelling, work for hotels,
  more than 20 years of experience (on ours, the years the client confirms).
- FAQ with 7 questions: whether the gloss is recovered, what to do about a knock or chip (and the urgency of
  fixing it before rust perforates), whether the colour can be changed, rust at the drain,
  perforations (risk of leaking to the neighbour), mould in joints, old clawfoot bathtubs. We
  reuse them adapted to the shower tray and add our own (how long it lasts, when the shower can be used,
  which materials are repaired: resin, acrylic, ceramic, stone; anti-slip).
- What Repaban does BADLY and we fix: different phone numbers in header and footer, no form,
  no visible free quote, no indicative prices, no reviews, no service areas, long texts
  in «usted» with typos, before/after gallery on another page instead of on the home page, 2019
  copyright. Our site has a single phone and a single WhatsApp across the whole site, a form with a photo
  of the damage, a «presupuesto gratuito en 24 h» block, «desde» prices, reviews, areas and before/after on the
  home page.

SERVICES (each with its own page; the first is the main one)
1. Repair and enamelling of shower trays (cracks, knocks, chips, perforations, stains,
   loss of gloss, colour change, anti-slip treatment). Long page, heavily worked for SEO.
2. Full enamelling of bathtubs.
3. Repair of chips and knocks (partial enamelling).
4. Perforated bathtubs and rust treatment.
5. Tile enamelling and bathroom colour change without building work.
6. Restoration of old clawfoot bathtubs.
7. Joint renewal and sealing (mould, silicone, leaks).
8. Shower screen installation.
9. Marble and stone polishing.
Plus a «Hoteles y comunidades» page with the argument of renovating bathrooms without closing rooms.

STRUCTURE OF THE WEBSITE
- Home page: hero with a benefit headline (repair without building work, in a day, with a warranty) and
  «Llamar» and «WhatsApp» buttons visible without scrolling on a phone; trust strip (years, written warranty,
  no building work, hotels); service catalogue in cards; «cómo trabajamos» block in 4 steps (photo via
  WhatsApp → quote in 24 h → repair in a few hours → warranty); before/after gallery with
  slider; indicative «desde» prices; reviews; short FAQ; service areas; form.
- Pages: one per service, Hoteles y comunidades, Antes y después (full gallery filterable by
  service), Preguntas frecuentes (with FAQPage schema), indicative Tarifas, Quiénes somos, Contacto,
  legal notice, privacy and cookies.
- Areas: Madrid city and metropolitan area. In the MVP a single page «Zonas donde trabajamos» with the
  list; per-neighbourhood or municipality pages are left for later (they already exist in the `duchas` product).
- SEO: keywords to cover (the researcher extends them): reparar plato de ducha Madrid, reparación
  platos de ducha, plato de ducha roto, grieta plato de ducha, esmaltar plato de ducha, esmaltado de
  bañeras Madrid, reparación de bañeras Madrid, esmaltar bañera precio, desconchón bañera, bañera
  oxidada, esmaltar azulejos sin obra, antideslizante plato de ducha, cambiar color bañera, restaurar
  bañera de patas. Unique title and description per page, canonical, sitemap, robots, Open Graph,
  schema.org LocalBusiness, Service, FAQPage and BreadcrumbList, WebP images with alt.

TECHNICAL (decided)
- React. It must generate static HTML per page for SEO (Next.js with static export, or
  Astro with React islands if the architect justifies it). The factory's stack catalogue today has no
  public-website stack in React: the architect proposes one and I approve it; python-fastapi-next
  (it is for private panels) and node-hono-sqlite (it is not React) are not valid.
- Design system: Astryx (@astryxdesign/core, React 19 + StyleX). Compose with its components and tokens
  (--color-*, --font-*, --spacing-*); no loose HTML or design system of our own. The design director sets the
  palette over the Astryx tokens following the method: goals → competition (Repaban, Redesban,
  Madrid enamellers that rank) → structure → templates → palette. Clean, bright style,
  of a renovated bathroom; no franchise template.
- Mobile first; no horizontal scroll between 320 and 1440 px; 44 px touch buttons; mobile Lighthouse
  >= 90 on all four metrics on the home page, the shower tray page and the FAQ.
- Content in data files (services, FAQ, prices, reviews, areas, gallery, contact) editable
  without touching components. A README that explains how to change them.
- Images: reserved placeholders with final size and a label of which photo goes there, plus a generated
  docs/imagenes-pendientes.md. Real photos will be provided by the client later.
- Form: name, phone, type of piece (shower tray, bathtub, tiles, other), damage, optional
  photo, area, message. In the MVP it sends by email with normal SMTP and stores the request locally;
  honeypot and per-IP limit; no captcha.
- WhatsApp with a message preloaded according to the page («Hola, os escribo desde la página de reparación de
  platos de ducha. Os adjunto una foto del daño…»). Phone with tel: and opening hours.
- Reviews in a data file with AggregateRating; Google API after the MVP.
- Everything is run and tested locally. No paid services. Optional GA4 analytics ready to paste
  the ID; cookie banner only if there is analytics.

TONE
«Castellano, “tú”, frases cortas, de oficio y cercano, sin “usted” ni párrafos largos como Repaban.
Honesto: no prometer plazos ni precios que el cliente no confirme; donde falte el dato, texto
provisional marcado como {{PENDIENTE}}.»

SUGGESTED MVP SCOPE (5 features)
1. Complete home page with hero, trust, catalogue, how we work, before/after, prices, reviews,
   short FAQ and form.
2. Main shower tray repair page with long SEO content and structured data.
3. Pages for the remaining services and «Hoteles y comunidades» generated from data with the same template.
4. FAQ, Tarifas, Antes y después (filterable gallery), Quiénes somos, Zonas, Contacto and legal pages.
5. Contact and conversion: preloaded WhatsApp, phone, form with a photo and sending by email.
After the MVP: per-neighbourhood and municipality pages, admin panel, reviews by API, blog with
articles («¿se puede reparar un plato de ducha de resina?», «esmaltar o cambiar la bañera»),
indicative quote calculator.

2. What the client has to provide before starting (or during discovery)
Trade name and logo; company name, tax ID and address for the legal notice.
A single landline phone, a single WhatsApp and an email.
Real years of experience and warranty duration (Repaban does not specify it; we do).
Final list of services and materials it repairs (resin, acrylic, ceramic, stone, iron).
«Desde» prices it agrees to publish; if not, «presupuesto gratuito en 24 h».
Real working areas and response time.
10-20 horizontal before/after photos, per service.
Reviews it already has (Google, Habitissimo) and a direct link to «escribir reseña».
3-5 references from hotels or communities if there are any.

3. Orders after the MVP
«Genera páginas por distrito y municipio de Madrid con bloques únicos, reutilizando los datos de zonas del producto duchas.»
«Añade un panel de administración con contraseña para ver las peticiones del formulario y editar servicios, precios, reseñas y galería.»
«Trae las reseñas de Google automáticamente (Places API) con caché diaria y recurre al fichero si la API falla.»
«Añade un blog con plantilla SEO y publica 10 artículos sobre reparación y esmaltado de platos de ducha y bañeras.»
«Calculadora orientativa de presupuesto por tipo de pieza y daño que termine en un WhatsApp con el resultado precargado.»
