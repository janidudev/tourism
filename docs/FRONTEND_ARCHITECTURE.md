# Frontend architecture

The existing npm project runs on Node 24, Next.js App Router, React and strict TypeScript. Pages use server components by default. Local CSS and Lucide icons provide the visual primitives. The public routes render from typed sample content and can be previewed without third-party credentials.

## Routes and boundaries

|Area|Implementation|Responsibility|
|---|---|---|
|Site shell|app/layout.tsx, app/ui/header.tsx, lib/navigation.ts|Local fonts, skip link, route menus, mobile navigation, footer and configured operator links|
|Photography and controls|app/ui/basics.tsx, lib/photos.ts|Typed alt text, responsive Next Image, hero priority, links, titles and sun marks|
|Discovery|app/page.tsx, app/ui/home.tsx, app/ui/listing.tsx, app/api/tours/route.ts|Home sections, interactive collections, results and request recovery|
|Detail pages|app/{tours,destinations,experiences,travel-guide}/[slug], app/ui/detail.tsx, app/ui/gallery.tsx|Prebuilt slugs, linked summaries, expandable days, route diagrams and gallery dialogs|
|Content|lib/journeys.ts, lib/details.ts, lib/faq.ts|Catalogue relationships, day descriptions, editorial and FAQ data|
|Trip planning|app/plan-my-trip, app/customise-tour, app/ui/planner.tsx, lib/planning.ts|Trip type, suggested stops, allocation of nights, traveller counts, dates, choice lists and review|
|Enquiries|app/contact, app/enquire, app/thank-you, app/api/enquiries|Contact and booking forms, validation, retry and receipt|
|Service compatibility|app/services, lib/site.ts, lib/store.ts|Original service identifiers, refreshed travel descriptions, 900-second service regeneration and quote entry|
|Search visibility|lib/seo.ts, app/sitemap.ts, app/robots.ts|Metadata, canonical links, Open Graph, public catalogue URLs and private-flow indexing rules|

Shared styles live in app/style.css. Catalogue, detail, information and form rules are grouped in the other stylesheets under app. The app/ui/interactive.tsx wrappers split interactive sections into separate chunks. The initial HTML carries the public content. Browser-only components read per-tab state after hydration. Menus, filters, accordions and dialogs keep their own state.

## Data flow

1. The catalogue supplies links and page data. The tours endpoint supports interactive results. Search, sort and filters use the same catalogue as the detail pages. Slugs and photo keys are the integration contracts to retain when loading published content from a CMS.
2. The planner stores edits per tab under `seren-trip-v1`. The quick enquiry uses `quick` to carry the selected tour and contact address into the form. An email address is never needed in the URL. Suggested routes are editable examples with one fewer night than travel days. A person must check availability and timings.
3. The form sends a UUID and typed fields to `POST /api/enquiries`. Server validation checks contact preferences, consent, the route and its totals for the travel form. The original service quote payload is still supported. Identical retries within the mounted form reuse the request ID. The storage layer accepts a matching retry and rejects different content under the same ID.
4. The existing store writes the extended travel details as JSON in the message column. Keep the legacy plain-text format in mind when building a staff view. The success path saves the receipt under `seren-receipt` in session storage. A direct visit without a receipt displays a status message. No notification or booking confirmation is inferred from storage.

## Integration notes

- The server uses SQLite for local demo mode only. Production uses the existing Neon and Upstash adapters. See [setup](../README.md) for configuration.
- Replace sample copy and data through the catalogue layer. Keep slugs stable, validate records before publication, and regenerate listing, detail and sitemap data together.
- Review operator links, media rights, terms and retention before collecting personal information. Add an independently monitored notification worker and authorized enquiry management in a later integration. No credentials belong in client components.
- Keep the business performance profile in place when introducing analytics, CMS adapters or additional interactions. Measure actual network cost as well as the initial HTML script estimate.
