# Market research: duchas2

Date: 2026-11-14. Idea: commercial website in React for a Madrid company that repairs and enamels shower trays, bathtubs and sanitary ware without building work. The vision (`docs/vision.md`) is treated as decisions already made; this completes and cross-checks it.

## 1. Executive summary

- The enamelling market in Madrid is small and its websites are weak. Repaban (the reference) carries a 2019 copyright and publishes no prices, opening hours, reviews or warranty term. The others do not publish clear rates either.
- **Nobody positions clearly on "plato de ducha" as the main service.** They all mention it in passing inside "bañeras". It is the gap the vision already identifies and the data confirms it.
- Price references come from quote portals (Habitissimo, Cronoshare): enamelling a bathtub costs about 150-400 € (Madrid ≈ 260 €). Replacing a bathtub with a tray is around 865-1,200 € in Madrid. That difference is the selling point, but these are estimates from portals that sell leads, not independent data.
- Main technical risk: Astryx is **beta** (June 2026), and only documents an official guide for Next.js and Vite, not Astro. That conditions the stack proposal (section 8).

## 2. Competitors analysed

### 2.1 Repaban (content reference) — https://www.repaban.es
- **What it does:** restoration and enamelling of bathtubs and sanitary ware in Madrid. Address: C/ Juan Bravo 3A, 28006.
- **Who for:** private homes and hotels.
- **Price:** it publishes none. Only "presupuesto sin compromiso".
- **Structure read (8 pages, all HTTP 200):** Home, Esmaltar bañera (`/esmaltado/`, "Cómo trabajamos"), Servicios (8 services), Antes y Después (slider, hardly any text), FAQ (7 questions), Quiénes somos, Contacto, Blog (not read).
- **Stands out:** explained process (prepare base, anticorrosion, enamel; cites the UNE 48274:2003 standard and "2-3 horas"), warranty certificate on all jobs, 4.5/5 with 42 reviews on Habitissimo.
- **Criticised / verified weaknesses:**
  - Two different landlines: 911 436 7308 at the top and 911 424 180 at the bottom (the floating button uses the second). There is also a "91 4367308" in a block of the home page, probably a typo.
  - No opening hours, no prices, no reviews on its own website, no service areas.
  - "© 2019 Repaban". It says "22 años" and "más de 20" in different places.
  - Warranty with no duration or conditions.
  - Facebook linked to `#`.
  - Contact: no form was seen in the extracted content. I cannot confirm that it does not exist (it may be an embed the extractor does not see). The vision states "sin formulario"; it is worth checking by hand in a browser.
  - Shower trays are not the main service.

### 2.2 Redesban — https://redesban.es
- **What it does:** full bathtub enamelling, repair of knocks and chips, enamelling of mineral-filler trays, acrylic restoration and a DIY kit shop (from 26.95 €).
- **Who for:** individuals, builders and hotels across Spain. Third-party directory: "más de 13 años", it started with builders and hotels.
- **Price:** service rates in `/tarifas/` (not read). Kits from 26.95 € (another directory cites a kit at 59.95 €; unverified data).
- **Stands out:** free quote form with a response in under 24 h, WhatsApp and phone (687 527 173), list of areas (Madrid, Móstoles, Alcorcón, Fuenlabrada, Getafe, Leganés). It is the competitor closest to what we want to do.
- **Weakness:** the location varies by source (Móstoles on its website, Fuenlabrada in a directory). Shower tray only as "platos de carga mineral". No service prices were seen on the home page.

### 2.3 Vilasmalt / arreglarbañeras.com — https://www.arreglarbañeras.com (punycode `xn--arreglarbaeras-znb.com`)
- **What it does:** repair, restoration and enamelling of bathtubs, **shower trays**, tiles and sanitary ware. RAL/NCS colour change. New 1.5 mm shower tray without building work ("2 horas").
- **Who for:** technical services and hotels across Europe; it claims to do more than a thousand bathtub enamellings a year. Headquarters in Viladecans (Barcelona) according to Habitissimo; the website lists the centre (Madrid, Guadalajara, Toledo, Segovia, Ávila) among its areas.
- **Price:** none published.
- **Stands out:** national coverage, works only with its own staff. 4/5 with 21 reviews on Habitissimo.
- **Weakness:** it is not a local Madrid company, warranty only as "calidad y durabilidad garantizada" with no term, no visible WhatsApp. Note: `arreglarbaneras.com` (without ñ) does not resolve.

### 2.4 Caldisban S.L. — listing on Habitissimo (Madrid)
- Appears in searches as an active enameller in Madrid, 4.3/5 with 18 reviews. I could not open its profile or its website; **second-hand data**, with no verified prices or warranty. It is included for local positioning, not as a full analysis.

### 2.5 Duchate Madrid — https://www.habitissimo.es/pro/duchate-madrid
- **What it does:** replacement of a bathtub with a shower tray in under 24 h, no rubble, with anti-slip resin or mineral-filler trays.
- **Who for:** individuals who have already decided to replace. It is the **direct substitute** for what we offer: the customer who "cree que hay que cambiarlo".
- **Price:** a complete job of this type in Madrid 865-1,200 € (Cronoshare); full bathroom renovation 1,000-3,655 €, average 1,915 € (Habitissimo).
- **Weakness compared with us:** cost and building work. That supports the vision's message.

### 2.6 Lead portals (competition for traffic, not for the service)
- **Habitissimo** (https://www.habitissimo.es/presupuestos/esmaltar-banera) and **Cronoshare** (https://www.cronoshare.com/cuanto-cuesta/esmaltar-banera). They take the searches "esmaltar bañera precio". They are the real SEO competition, more than company websites. They charge commission or per lead to the professional. Updated in 2026.

## 3. Reference prices (for the Rates page; the client decides which ones to publish)

| Job | Habitissimo (2026) | Cronoshare (Jan 2026) |
|---|---|---|
| Full bathtub (Madrid ≈ 260 €) | average 270 €, range 200-400 € | 150-300 € |
| Dull | 150 € | 150-200 € |
| Chipped | 200 € | 80-400 € (chips/cracks) |
| Rusty | 350 € | 180-350 € |
| With a knock | 400 € | — |
| Colour change | 300 € | 200-300 € |
| Small chip | ≈ 80 € | — |
| Joints (4-6 m² bathroom, via Repaban on Habitissimo) | 160 € | — |

- The guides are internally contradictory (Habitissimo gives an average of 270 € and also "150-200 €"). They are used as an order of magnitude.
- Habitissimo says that for shower trays "la técnica es la misma" and gives no price of its own. **I found no reliable prices for repairing a resin shower tray or cracks**, nor a Madrid company advertising specifically for that. They must be requested from the client.
- Price factors: labour 20-30 €/h, +20-45 % for previous repairs, ceramic/synthetic enamel +20-30 % compared with acrylic. Typical enamel durability: 6-10 years (Habitissimo).
- The website must not promise figures or deadlines without the client's confirmation (tone of the vision). Everything above goes as `{{PENDIENTE}}` until validated.

## 4. Features

### Must-have (all or almost all have them)
- Service catalogue with its own page or block.
- Visible phone and direct call.
- Mention of "sin obras" and "en pocas horas".
- Warranty mentioned (almost nobody with a term).
- Before/after gallery.
- Contact page with company data.
- Mention of work for hotels (Repaban, Redesban, Vilasmalt).

### Only some
- Quote form with a promise of a response in 24 h (Redesban; Vilasmalt has "Contáctanos").
- WhatsApp (Redesban; Repaban links it to 640 892 240).
- List of areas (Redesban, Vilasmalt).
- Explanation of the technical process (Repaban `/esmaltado/`).
- Shop or DIY kits (Redesban).
- Own reviews on the website: **none**. Only on portals.
- Prices published on the website: **none**.

## 5. Differentiation opportunities for a one-person MVP

1. **Shower tray as the main service, with its own SEO.** Nobody occupies it; a long page with crack/knock/perforation/anti-slip, materials (resin, acrylic, ceramic, stone) and FAQPage competes with Habitissimo/Cronoshare on the long tail ("grieta plato de ducha", "plato de ducha resina roto").
2. **Mobile conversion with a photo of the damage.** Preloaded WhatsApp per page + form with a photo + "presupuesto en 24 h". Only Redesban comes close, with no photo or contextual message. It reduces the work of quoting and filters viability before calling.
3. **Transparency: "desde" prices, warranty with a written term, reviews and a single phone.** All four competitors fail at this and the portals use it to capture leads. An honest Rates page is the content users search for most ("esmaltar bañera precio").
4. *(Complement)* **Honest comparison repair vs. replace** (summarised, without the per-neighbourhood pages of the `duchas` product): anchors the 865-1,200 € price against repair.

## 6. Keywords (extension of the vision's list)

The ones from the vision are kept. Additional proposals (**not verified with search volume**; I have no access to keyword tools, validate them with Search Console or the free Google Keyword Planner):
- «plato de ducha de resina roto, reparar plato de ducha de resina, reparar plato de ducha de carga mineral, plato de ducha agrietado, arreglar plato de ducha, plato de ducha desconchado, plato de ducha amarillento, plato de ducha con óxido, pintar/esmaltar plato de ducha precio, renovar plato de ducha sin obra, cambiar plato de ducha o repararlo, esmaltar plato de ducha de acrílico, plato de ducha perforado, esmaltador bañeras Madrid, esmaltado hoteles Madrid, renovar baños hotel sin cerrar habitaciones, esmaltar bañera color, cuánto cuesta esmaltar una bañera, reparar rajas en bañera de acrílico».

## 7. Risks

**Legal**
- LSSI-CE art. 10: legal notice with company name, tax ID and address. The client has not given them yet. Without them it cannot be published.
- GDPR in the form: privacy text, legal basis, retention and acceptance checkbox; photos of damage in homes may show personal data. They must be stored in a limited way and it must be defined for how long.
- Cookies (LSSI art. 22.2): technical cookies do not require consent; analytics does, according to the usual reading of the AEPD guide. Secondary sources disagree on whether GA4 can claim the audience-measurement exemption (I did not find the AEPD position on GA4). For the MVP, no analytics = no banner; if GA4 is enabled, a banner with "rechazar" as easy as "aceptar". Check against the current PDF on aepd.es.
- Advertising and consumer law: reviews and "años de experiencia" must be real and verifiable. Do not publish invented reviews or unconfirmed figures. The reviews with AggregateRating in the data file must match those the visitor can see.
- References to Repaban/Redesban: use only as internal analysis; do not copy texts or photos (already decided). Do not use their names in meta tags.
- OCU complaints about badly done bathroom repairs (leak at the tray edge, uneven filler) reinforce the need for a written warranty with a term and conditions.

**Payments**
- None in the MVP (quote and payment outside the website). Fine.

**Adoption**
- Searches for "esmaltar bañera precio" are dominated by Habitissimo and Cronoshare; a new website will take months to rank. A Google Business Profile listing and real reviews from the start are advisable (they do not depend on the code).
- Without real photos or reviews, the home page loses half of its argument. Critical client dependency.
- Without published prices, the "Tarifas" block ends up as "presupuesto gratuito en 24 h", that is, the same as the competition.

**Technical**
- Astryx is beta; the example versions do not match between documents (0.4.1 and 0.7.10) and I could not pin the current version. Pin an exact version in `package.json`.
- Confirmed only for Next.js and Vite; **Astro is not documented**. Astryx components include `Button`, `Card`, `Stack`, `Heading`, `Text`, `Link` and layouts; I could not confirm `Accordion`, carousel/slider, form fields or `Image`. If they are missing, the before/after slider and the collapsible FAQ would have to be built with primitives, and the vision forbids a design system of our own and loose HTML. Check with `npx @astryxdesign/cli component --list` before closing the design.
- The neutral theme names Figtree but does not load it; it has to be loaded (self-hosted, so as not to depend on Google Fonts and its cost in privacy/Lighthouse).
- With Next and Astryx, a custom `babel.config` disables SWC and breaks `next/font`; use the documented Turbopack/PostCSS route or precompiled CSS.
- Next with `output: 'export'`: it supports no server handlers, ISR or middleware. The **form with SMTP, photo upload and per-IP limit needs a server**, which the static export does not have. A small separate service is needed (for example a Node/Hono process) or a host that runs Next. The dynamic sitemap requires `export const dynamic = 'force-static'`; a Vercel community thread (Dec 2025) reports failures with `output: 'export'`, with no clear resolution in what I read. Safer alternative: generate `sitemap.xml` and `robots.txt` in a build script.
- Mobile Lighthouse ≥ 90 with real WebP images: the client's photos, if large, break it; demand sizes and compression in the pipeline.
- The before/after slider must be keyboard accessible and respect 44 px touch targets.

## 8. External services

| Need | Free option | Paid option |
|---|---|---|
| Static hosting of the front | GitHub Pages, Cloudflare Pages or Netlify (free plan) | VPS (~4-6 €/month) or Vercel paid plan |
| Form backend (SMTP, photo, IP limit) | Own Node/Hono service run locally in the MVP | VPS; or a forms service (Formspree, etc.) with a paid plan for attachments |
| Outgoing email | "Normal" SMTP (domain/hosting account or Gmail with an app password); Mailpit for local tests | Resend, Postmark, SendGrid |
| WhatsApp | `wa.me` link with preloaded text (free, no API) | WhatsApp Business API (not needed) |
| Phone | `tel:` link | Virtual switchboard |
| SMS | Not needed | Twilio or others |
| Maps / areas | Text list + OpenStreetMap/Leaflet if needed; no map in the MVP | Embedded Google Maps (pay-per-use quota) |
| Reviews | Data file with AggregateRating (MVP) | Google Places API (after the MVP; has a pay-per-use quota) |
| Analytics | None, or self-hosted Plausible/Umami; optional GA4 with banner | Plausible Cloud |
| Typography | Self-hosted Figtree | — |
| Keyword research | Google Search Console + Keyword Planner (free with an account) | Semrush, Ahrefs |
| Domain | — | ~10-15 €/year (unavoidable for production) |

The whole MVP runs locally without paying, as the vision requests.

## 9. Stack recommendation (for the architect to decide)

- **Next.js (static export) + Astryx** is the only combination with an official guide. Strengths: React 19, static SEO. Weakness: the form needs a separate service.
- Astro with React islands would fit SEO and performance, but Astryx does not document Astro, and the combination with StyleX is untested. Only if a proof of concept is done first.
- I recommend: **Next.js with `output: 'export'` for the site + a small Node service for `/api/contacto`**, with proof that Astryx has the necessary components (accordion, slider, fields) before approving.

## 10. Open questions for the client (already listed in the vision; the following are added)

- Which tray materials does it really repair (resin, mineral filler, acrylic, ceramic, stone)? Repairing cracks in resin is technically debatable, so it must not be promised without confirmation.
- How many years of warranty and what does it cover? (Repaban, Vilasmalt and the others do not say; whoever says it clearly wins.)
- What is the curing time before using the shower?
- Are the photos accepted as part of a binding quote or is it indicative only?
- How long are customer photos kept?

## 11. Limitations of this research

- I could not confirm whether Repaban has a contact form (extractor with no fields).
- Caldisban and Duchate Madrid are known only from listings; no prices or warranties of their own.
- I did not read the `/tarifas/` section or the warranties page of Redesban.
- Search volumes were not measured.
- Price figures come from portals that sell quotes.
- The Astryx sources include third-party articles; the list of components and the full `--font-*`/`--color-*` tokens could not be verified.

## Sources

- Repaban: https://www.repaban.es , /servicios/ , /preguntas-frecuentes/ , /quienes-somos/ , /esmaltado/ , /antes-y-despues/ , /contacto/
- Habitissimo, Repaban profile: https://www.habitissimo.es/pro/repaban
- Habitissimo, Vilasmalt profile: https://www.habitissimo.es/pro/vilasmalt
- Habitissimo, price guide: https://www.habitissimo.es/presupuestos/esmaltar-banera
- Habitissimo, Duchate Madrid: https://www.habitissimo.es/pro/duchate-madrid
- Cronoshare, prices: https://www.cronoshare.com/cuanto-cuesta/esmaltar-banera
- Cronoshare, bathtub to tray replacement: https://www.cronoshare.com/servicios/cambiar-banera-plato-ducha/madrid/valdemoro
- Redesban: https://redesban.es/ and https://proveedores.com/proveedores/redesban/
- Vilasmalt / arreglarbañeras: https://www.xn--arreglarbaeras-znb.com/
- OCU, complaints: https://www.ocu.org/reclamar/empresas/repara-tu-ba-C3-B1era/d171a88e0cf58c67fe
- AEPD, press release of the cookies guide: `https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/la-aepd-presenta-junto-la-industria-una-guia-sobre-el-uso-de`
- AEPD, analytics cookies guide: https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf
- Ecija, summary of the cookies guide: https://www.ecija.com/actualidad-insights/guia-aepd-uso-cookies/
- Astryx (repository): https://github.com/facebook/astryx and https://github.com/meta/astryx/blob/main/packages/core/README.md
- Astryx (build): https://github.com/meta/astryx/blob/main/packages/build/README.md
- Better Stack on Astryx: https://betterstack.com/community/guides/ai/astryx-meta-design-system/
- Next.js, metadata: https://nextjs.org/docs/app/api-reference/functions/generate-metadata
- Next.js, sitemap in static export (blog): https://keninkujovic-com.pages.dev/blog/nextjs-static-sitemap
- Vercel Community, sitemap error with `output: 'export'`: https://community.vercel.com/t/deployment-blocked-by-export-const-dynamic-error-on-sitemap-xml-with-output-export/30314.md
