# Photography requirements

Reviewed the 54 approved mockups, SRS media requirements, initial rendered routes, photo registry, tour and destination relationships, gallery markup, CSS crops and planner data. The attached reference files and production assets are read-only for this review.

|Metric|Total|
|---|---:|
|Approved design views reviewed|54|
|Distinct routes audited including the 404 and legacy services|51|
|Default visible photo placements|288|
|Photo placements including reviewed variants, gallery dialogs and planner photo alternatives|380|
|Additional Open Graph image placements|50|
|Current source images used by documented placements|39|
|Unique photo requirements after grouping shared images and correcting geography|45|
|Photo requirements used across two or more routes|23|
|Required video placements|0|
|Optional homepage video brief|1|

Counts use layout slots, rather than CSS breakpoints, image optimization renditions or screenshots. A gallery lightbox is counted as a separate presentation of the existing gallery image. Repeated query-string and UI states share a placement where identical. Tour-summary alternatives and potential suggested-route photos are counted once per unique image and slot. Social metadata is reported separately. Logos, icons, route diagrams and skeleton blocks are excluded. Some destination body and gallery images presently depict another location. The inventory proposes location-specific assignments while preserving the approved structure.

The CSV contains the row-by-row placement dimensions at the 1440px reference viewport. When a row represents a dynamic alternative, its dimensions are a target. A 1200×630 social crop is a target, independent of the visible crop. The shot briefs below specify preferred master dimensions. P1 covers primary brand and destination images. P2 covers supporting content. Non-stretch portrait crops may need a distinct original when the horizontal master fails review.

## panorama · Homepage and page heroes

Sigiriya Rock Fortress from the west, stone monolith above forest and water. Sigiriya, Matale District.

Wide dawn landscape with open sky over the text zone, rock at centre-left and shaded foreground. Master target 3840×2160. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/|Homepage hero carousel|/assets/images/heroes/sigiriya-dawn.webp|Landscape 1440:848|2880×1696|
|/|Open Graph share image|/assets/images/heroes/sigiriya-dawn.webp|Landscape 1200:630|2560×1344|
|/privacy|Open Graph share image|/assets/images/heroes/sigiriya-dawn.webp|Landscape 1200:630|2560×1344|
|/terms|Open Graph share image|/assets/images/heroes/sigiriya-dawn.webp|Landscape 1200:630|2560×1344|
|/faqs|Open Graph share image|/assets/images/heroes/sigiriya-dawn.webp|Landscape 1200:630|2560×1344|

## hills · Mountains and tea plantations

Patterned tea rows on the cool highland slopes. Nuwara Eliya District.

Wide layers of green hills and sky with clear foreground depth. Master target 3200×1800. Priority P1.

Horizontal master should also support the portrait crop used for planner dates.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/tours|Page hero|/assets/images/heroes/tea-hills.webp|Landscape 1440:510|2880×1020|
|/|Quick trip planner backdrop|/assets/images/heroes/tea-hills.webp|Landscape 1440:660|2880×1320|
|/|Homepage hero carousel|/assets/images/heroes/tea-hills.webp|Landscape 1440:848|2880×1696|
|/tours/ancient-cities|Gallery thumbnail|/assets/images/heroes/tea-hills.webp|Landscape 349:310|960×853|
|/tours/ancient-cities|Gallery lightbox|/assets/images/heroes/tea-hills.webp|Landscape 3200:1800|3200×1800|
|/plan-my-trip|Page hero|/assets/images/heroes/tea-hills.webp|Landscape 1440:570|2880×1140|
|/destinations/ella|Gallery thumbnail|/assets/images/heroes/tea-hills.webp|Landscape 349:310|960×853|
|/destinations/ella|Gallery lightbox|/assets/images/heroes/tea-hills.webp|Landscape 3200:1800|3200×1800|
|/destinations/nuwara-eliya|Section · Destination guide|/assets/images/heroes/tea-hills.webp|Landscape 595:384|1190×768|
|/destinations/nuwara-eliya|Gallery thumbnail|/assets/images/heroes/tea-hills.webp|Landscape 349:310|960×853|
|/destinations/nuwara-eliya|Gallery lightbox|/assets/images/heroes/tea-hills.webp|Landscape 3200:1800|3200×1800|
|/travel-guide/when-to-visit-sri-lanka|Article lead or chapter image|/assets/images/heroes/tea-hills.webp|Landscape 835:394|1670×788|
|/plan-my-trip/dates|Content image|/assets/images/heroes/tea-hills.webp|Portrait 440:628|960×1370|
|/reviews|Section · Traveller reviews|/assets/images/heroes/tea-hills.webp|Landscape 1260:460|2560×935|
|/services|Page hero|/assets/images/heroes/tea-hills.webp|Landscape 1440:510|2880×1020|
|/tours|Tour catalogue recovery illustration|/assets/images/heroes/tea-hills.webp|Landscape 350:218|960×598|
|/tours|Open Graph share image|/assets/images/heroes/tea-hills.webp|Landscape 1200:630|2560×1344|
|/plan-my-trip|Open Graph share image|/assets/images/heroes/tea-hills.webp|Landscape 1200:630|2560×1344|
|/plan-my-trip/style|Open Graph share image|/assets/images/heroes/tea-hills.webp|Landscape 1200:630|2560×1344|
|/plan-my-trip/interests|Open Graph share image|/assets/images/heroes/tea-hills.webp|Landscape 1200:630|2560×1344|
|/plan-my-trip/dates|Open Graph share image|/assets/images/heroes/tea-hills.webp|Landscape 1200:630|2560×1344|
|/plan-my-trip/stays|Open Graph share image|/assets/images/heroes/tea-hills.webp|Landscape 1200:630|2560×1344|
|/plan-my-trip/route|Open Graph share image|/assets/images/heroes/tea-hills.webp|Landscape 1200:630|2560×1344|
|/plan-my-trip/review|Open Graph share image|/assets/images/heroes/tea-hills.webp|Landscape 1200:630|2560×1344|
|/reviews|Open Graph share image|/assets/images/heroes/tea-hills.webp|Landscape 1200:630|2560×1344|
|/services|Open Graph share image|/assets/images/heroes/tea-hills.webp|Landscape 1200:630|2560×1344|

## sunset · Beaches and coastal experiences

South-coast fishing beach and palms at dusk. Mirissa, Matara District.

Wide coast with dark sand under CTA copy and space to crop vertically. Master target 3200×1800. Priority P1.

Can share the same original with the home card or accordion if both crops work.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/|Popular tours carousel card|/assets/images/home/palm-sunset.webp|Portrait 279:336|960×1156|
|/|Enquiry banner backdrop|/assets/images/heroes/sunset-outrigger.webp|Landscape 1440:344|2880×688|
|/|Signature experiences accordion photo|/assets/images/heroes/sunset-outrigger.webp|Landscape 674:557|1348×1114|
|/experiences|Section · Wildlife / Half day|/assets/images/heroes/sunset-outrigger.webp|Landscape 664:384|1328×768|
|/contact|Section · Get in touch|/assets/images/heroes/sunset-outrigger.webp|Landscape 490:329|980×658|
|/destinations/mirissa|Gallery thumbnail|/assets/images/heroes/sunset-outrigger.webp|Landscape 349:310|960×853|
|/destinations/mirissa|Gallery lightbox|/assets/images/heroes/sunset-outrigger.webp|Landscape 3200:1800|3200×1800|
|/destinations/mirissa|Section · Plan a visit|/assets/images/heroes/sunset-outrigger.webp|Landscape 615:293|1230×586|
|/experiences/wildlife-safaris|Section · Related experiences|/assets/images/heroes/sunset-outrigger.webp|Landscape 405:225|960×533|
|/experiences/culture-heritage|Section · Related experiences|/assets/images/heroes/sunset-outrigger.webp|Landscape 405:225|960×533|
|/experiences/tea-trails-scenic-rail|Section · Related experiences|/assets/images/heroes/sunset-outrigger.webp|Landscape 405:225|960×533|
|/experiences/the-indian-ocean|Page hero|/assets/images/heroes/sunset-outrigger.webp|Landscape 1440:570|2880×1140|
|/experiences/the-indian-ocean|Gallery thumbnail|/assets/images/heroes/sunset-outrigger.webp|Landscape 349:310|960×853|
|/experiences/the-indian-ocean|Gallery lightbox|/assets/images/heroes/sunset-outrigger.webp|Landscape 3200:1800|3200×1800|
|/plan-my-trip/style|Content image|/assets/images/heroes/sunset-outrigger.webp|Portrait 440:628|960×1370|
|/thank-you|Enquiry confirmation image|/assets/images/heroes/sunset-outrigger.webp|Portrait 519:590|1038×1180|
|/contact|Open Graph share image|/assets/images/heroes/sunset-outrigger.webp|Landscape 1200:630|2560×1344|
|/experiences/the-indian-ocean|Open Graph share image|/assets/images/heroes/sunset-outrigger.webp|Landscape 1200:630|2560×1344|
|/thank-you|Open Graph share image|/assets/images/heroes/sunset-outrigger.webp|Landscape 1200:630|2560×1344|

## home0 · Tour packages

Hills to Coast card with blue train crossing the Nine Arch Bridge. Demodara, near Ella.

Tight vertical-friendly framing with the whole engine and several visible arches. Master target 1800×2200. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/|Popular tours carousel card|/assets/images/home/nine-arch.webp|Portrait 390:443|960×1090|

## home2 · Tour packages

Wild Sri Lanka card with wild Asian elephants feeding in grassland. Minneriya National Park.

Close, vertical-friendly framing with eye contact or a clear side profile and natural vegetation. Master target 1600×2200. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/|Popular tours carousel card|/assets/images/home/elephant.webp|Portrait 317:381|960×1154|

## home3 · Tour packages

Ancient Cities card with a white stupa in the sacred city. Anuradhapura.

Vertical-friendly view of the full dome and finial framed by trees. Master target 1600×2200. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/|Popular tours carousel card|/assets/images/home/dagoba.webp|Portrait 317:381|960×1154|

## home4 · Tour packages

Island Retreat card with an outdoor pool and shaded seating near the coast. Balapitiya or Tangalle.

Portrait-friendly palms and pool with an uncluttered lower caption area. Master target 1600×2200. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/|Popular tours carousel card|/assets/images/home/villa-pool.webp|Portrait 279:336|960×1156|

## home5 · Destinations

Sigiriya Rock rising above forest seen from Pidurangala. Sigiriya, Matale District.

Vertical view from Pidurangala with a strong central monolith and layered vegetation. Master target 1800×2400. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/|Explore Sri Lanka destination card|/assets/images/home/sigiriya.webp|Portrait 320:484|960×1452|

## home6 · Destinations

Nine Arch Bridge and real railway among the Ella hills. Demodara, near Ella.

Vertical-friendly view with arches and greenery and a centred train if present. Master target 1800×2400. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/|Explore Sri Lanka destination card|/assets/images/home/ella.webp|Portrait 320:484|960×1452|

## home7 · Destinations

Galle Lighthouse above the stone ramparts. Galle Fort, Galle.

Vertical foreground rampart leading toward a clearly visible white lighthouse. Master target 1800×2400. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/|Explore Sri Lanka destination card|/assets/images/home/galle.webp|Portrait 320:484|960×1452|

## home10 · Luxury accommodation

Garden terrace or pool at a real highland stay. Ella or Bandarawela, Badulla District.

Wide terrace or garden estate with layered highland scenery and no advertising. Master target 2560×1440. Priority P1.

Illustrative accommodation. Prefer an actual bookable stay and identify the property in supporting copy only with operator approval.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/|Why Seren Isle stay photo|/assets/images/home/hill-stay.webp|Landscape 766:435|1532×870|

## home11 · Travel guide articles

Sheltered sandy cove with palms and natural surf. Sri Lanka south coast, preferably Tangalle or Mirissa.

Horizontal editorial scene with clear beach, sea and natural light. Master target 1600×1000. Priority P2.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/|Journal article card|/assets/images/home/palm-bay.webp|Landscape 405:225|960×533|

## home12 · Travel guide articles

Scenic train approaching Ella, viewed from a carriage. Ella rail corridor, Badulla District.

Landscape with carriage edge and curved track leading into tea country. Master target 1600×1000. Priority P2.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/|Journal article card|/assets/images/home/train-view.webp|Landscape 405:225|960×533|

## home13 · Travel guide articles

Pedlar Street or another documented lane inside Galle Fort. Galle Fort, Galle.

Landscape street-level leading lines, colonial facades, shade and natural colour. Master target 1600×1000. Priority P2.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/|Journal article card|/assets/images/home/fort-street.webp|Landscape 405:225|960×533|

## stupa · Cultural and historical attractions

Ruwanwelisaya stupa in the living sacred city. Anuradhapura.

Daylight landscape with recognizable white dome, finial and surrounding trees. Master target 3200×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/destinations|Section · Cultural Triangle|/assets/images/culture/anuradhapura-stupa.webp|Landscape 405:280|960×664|
|/destinations/anuradhapura|Page hero|/assets/images/culture/anuradhapura-stupa.webp|Landscape 1440:586|2880×1172|
|/destinations/anuradhapura|Gallery thumbnail|/assets/images/culture/anuradhapura-stupa.webp|Landscape 530:310|1060×620|
|/destinations/anuradhapura|Gallery lightbox|/assets/images/culture/anuradhapura-stupa.webp|Landscape 3200:1800|3200×1800|
|/plan-my-trip/route|Suggested route stop thumbnail|/assets/images/culture/anuradhapura-stupa.webp|Landscape 225:109|960×465|
|/destinations/anuradhapura|Open Graph share image|/assets/images/culture/anuradhapura-stupa.webp|Landscape 1200:630|2560×1344|

## palms · Destinations

Coconut Tree Hill with red soil, palms and blue sea. Mirissa, Matara District.

Wide landscape with palms in both sides and coastline visible between trunks. Master target 3200×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/destinations|Section · Cultural Triangle|/assets/images/destinations/mirissa-palms.webp|Landscape 405:280|960×664|
|/destinations/mirissa|Page hero|/assets/images/destinations/mirissa-palms.webp|Landscape 1440:586|2880×1172|
|/destinations/mirissa|Gallery thumbnail|/assets/images/destinations/mirissa-palms.webp|Landscape 530:310|1060×620|
|/destinations/mirissa|Gallery lightbox|/assets/images/destinations/mirissa-palms.webp|Landscape 3200:1800|3200×1800|
|/experiences/the-indian-ocean|Content image|/assets/images/destinations/mirissa-palms.webp|Landscape 595:384|1190×768|
|/experiences/the-indian-ocean|Gallery thumbnail|/assets/images/destinations/mirissa-palms.webp|Landscape 349:310|960×853|
|/experiences/the-indian-ocean|Gallery lightbox|/assets/images/destinations/mirissa-palms.webp|Landscape 3200:1800|3200×1800|
|/plan-my-trip/route|Suggested route stop thumbnail|/assets/images/destinations/mirissa-palms.webp|Landscape 225:109|960×465|
|/destinations/mirissa|Open Graph share image|/assets/images/destinations/mirissa-palms.webp|Landscape 1200:630|2560×1344|

## bungalow · Destinations

Historic hill-country architecture in Nuwara Eliya. Nuwara Eliya.

Three-quarter view of a bungalow or historic red-brick landmark, garden in foreground. Master target 3200×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/destinations|Section · Cultural Triangle|/assets/images/destinations/nuwara-eliya-bungalow.webp|Landscape 405:280|960×664|
|/destinations/nuwara-eliya|Page hero|/assets/images/destinations/nuwara-eliya-bungalow.webp|Landscape 1440:586|2880×1172|
|/destinations/nuwara-eliya|Gallery thumbnail|/assets/images/destinations/nuwara-eliya-bungalow.webp|Landscape 530:310|1060×620|
|/destinations/nuwara-eliya|Gallery lightbox|/assets/images/destinations/nuwara-eliya-bungalow.webp|Landscape 3200:1800|3200×1800|
|/plan-my-trip/route|Suggested route stop thumbnail|/assets/images/destinations/nuwara-eliya-bungalow.webp|Landscape 227:157|960×664|
|/destinations/nuwara-eliya|Open Graph share image|/assets/images/destinations/nuwara-eliya-bungalow.webp|Landscape 1200:630|2560×1344|

## reservoir · Wildlife and safaris

Minneriya Tank reservoir, seasonal shoreline and elephant habitat. Minneriya National Park.

Wide documentary view showing water and grassland together. Master target 3200×1800. Priority P1.

Can share the same original with the home card or accordion if both crops work.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/|Signature experiences accordion photo|/assets/images/home/minneriya.webp|Landscape 674:557|1348×1114|
|/destinations|Section · Cultural Triangle|/assets/images/wildlife/minneriya-reservoir.webp|Landscape 405:280|960×664|
|/destinations/minneriya|Page hero|/assets/images/wildlife/minneriya-reservoir.webp|Landscape 1440:586|2880×1172|
|/destinations/minneriya|Gallery thumbnail|/assets/images/wildlife/minneriya-reservoir.webp|Landscape 530:310|1060×620|
|/destinations/minneriya|Gallery lightbox|/assets/images/wildlife/minneriya-reservoir.webp|Landscape 3200:1800|3200×1800|
|/plan-my-trip/route|Suggested route stop thumbnail|/assets/images/wildlife/minneriya-reservoir.webp|Landscape 225:109|960×465|
|/destinations/minneriya|Open Graph share image|/assets/images/wildlife/minneriya-reservoir.webp|Landscape 1200:630|2560×1344|

## buddha · Cultural and historical attractions

Stone Buddha and carved granite at Gal Vihara. Polonnaruwa.

Wide or close detail of recognizable carvings, deep lateral texture, no posed tourists. Master target 3200×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/destinations|Section · Cultural Triangle|/assets/images/culture/polonnaruwa-buddha.webp|Landscape 405:280|960×664|
|/destinations/sigiriya|Section · Plan a visit|/assets/images/culture/polonnaruwa-buddha.webp|Landscape 615:293|1230×586|
|/destinations/polonnaruwa|Page hero|/assets/images/culture/polonnaruwa-buddha.webp|Landscape 1440:586|2880×1172|
|/destinations/polonnaruwa|Gallery thumbnail|/assets/images/culture/polonnaruwa-buddha.webp|Landscape 530:310|1060×620|
|/destinations/polonnaruwa|Gallery lightbox|/assets/images/culture/polonnaruwa-buddha.webp|Landscape 3200:1800|3200×1800|
|/destinations/polonnaruwa|Section · Plan a visit|/assets/images/culture/polonnaruwa-buddha.webp|Landscape 615:293|1230×586|
|/destinations/anuradhapura|Section · Plan a visit|/assets/images/culture/polonnaruwa-buddha.webp|Landscape 615:293|1230×586|
|/experiences/culture-heritage|Content image|/assets/images/culture/polonnaruwa-buddha.webp|Landscape 595:384|1190×768|
|/experiences/culture-heritage|Gallery thumbnail|/assets/images/culture/polonnaruwa-buddha.webp|Landscape 349:310|960×853|
|/experiences/culture-heritage|Gallery lightbox|/assets/images/culture/polonnaruwa-buddha.webp|Landscape 3200:1800|3200×1800|
|/plan-my-trip/route|Suggested route stop thumbnail|/assets/images/culture/polonnaruwa-buddha.webp|Landscape 225:109|960×465|
|/destinations/polonnaruwa|Open Graph share image|/assets/images/culture/polonnaruwa-buddha.webp|Landscape 1200:630|2560×1344|

## coast · Beaches and coastal experiences

Recognizable Silent Beach or Goyambokka cove. Tangalle, Hambantota District.

Elevated wide frame with curve of surf, palms and turquoise water. Master target 3200×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/|Homepage hero carousel|/assets/images/destinations/tangalle-coast.webp|Landscape 1440:848|2880×1696|
|/destinations|Page hero|/assets/images/destinations/tangalle-coast.webp|Landscape 1440:492|2880×984|
|/destinations|Section · Cultural Triangle|/assets/images/destinations/tangalle-coast.webp|Landscape 405:280|960×664|
|/destinations/tangalle|Page hero|/assets/images/destinations/tangalle-coast.webp|Landscape 1440:586|2880×1172|
|/destinations/tangalle|Gallery thumbnail|/assets/images/destinations/tangalle-coast.webp|Landscape 530:310|1060×620|
|/destinations/tangalle|Gallery lightbox|/assets/images/destinations/tangalle-coast.webp|Landscape 3200:1800|3200×1800|
|/experiences/the-indian-ocean|Gallery thumbnail|/assets/images/destinations/tangalle-coast.webp|Landscape 530:310|1060×620|
|/experiences/the-indian-ocean|Gallery lightbox|/assets/images/destinations/tangalle-coast.webp|Landscape 3200:1800|3200×1800|
|/experiences/luxury-stays-private-transfers|Gallery thumbnail|/assets/images/destinations/tangalle-coast.webp|Landscape 530:310|1060×620|
|/experiences/luxury-stays-private-transfers|Gallery lightbox|/assets/images/destinations/tangalle-coast.webp|Landscape 3200:1800|3200×1800|
|/plan-my-trip/route|Suggested route stop thumbnail|/assets/images/destinations/tangalle-coast.webp|Landscape 225:109|960×465|
|/destinations|Open Graph share image|/assets/images/destinations/tangalle-coast.webp|Landscape 1200:630|2560×1344|
|/destinations/tangalle|Open Graph share image|/assets/images/destinations/tangalle-coast.webp|Landscape 1200:630|2560×1344|

## tea · Mountains and tea plantations

Tea picker harvesting tea leaves at a named hill-country estate. Talawakelle or Nuwara Eliya.

Horizontal environmental portrait with hands, leaf texture and enough context for cards. Master target 3000×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/experiences|Page hero|/assets/images/experiences/estate-tea.webp|Landscape 1440:532|2880×1064|
|/about|Content image|/assets/images/experiences/estate-tea.webp|Landscape 595:458|1190×916|
|/destinations/ella|Section · Destination guide|/assets/images/experiences/estate-tea.webp|Landscape 595:384|1190×768|
|/destinations/ella|Section · Plan a visit|/assets/images/experiences/estate-tea.webp|Landscape 615:293|1230×586|
|/destinations/nuwara-eliya|Gallery thumbnail|/assets/images/experiences/estate-tea.webp|Landscape 349:310|960×853|
|/destinations/nuwara-eliya|Gallery lightbox|/assets/images/experiences/estate-tea.webp|Landscape 3000:1800|3000×1800|
|/destinations/nuwara-eliya|Section · Plan a visit|/assets/images/experiences/estate-tea.webp|Landscape 615:293|1230×586|
|/experiences/tea-trails-scenic-rail|Content image|/assets/images/experiences/estate-tea.webp|Landscape 595:384|1190×768|
|/experiences/tea-trails-scenic-rail|Gallery thumbnail|/assets/images/experiences/estate-tea.webp|Landscape 349:310|960×853|
|/experiences/tea-trails-scenic-rail|Gallery lightbox|/assets/images/experiences/estate-tea.webp|Landscape 3000:1800|3000×1800|
|/experiences/garden-wellness|Gallery thumbnail|/assets/images/experiences/estate-tea.webp|Landscape 530:310|1060×620|
|/experiences/garden-wellness|Gallery lightbox|/assets/images/experiences/estate-tea.webp|Landscape 3000:1800|3000×1800|
|/travel-guide/a-slow-train-to-ella|Article lead or chapter image|/assets/images/experiences/estate-tea.webp|Landscape 835:394|1670×788|
|/services|Content image|/assets/images/experiences/estate-tea.webp|Landscape 405:225|960×533|
|/services/discovery|Page hero|/assets/images/experiences/estate-tea.webp|Landscape 1440:510|2880×1020|
|/experiences|Open Graph share image|/assets/images/experiences/estate-tea.webp|Landscape 1200:630|2560×1344|
|/services/discovery|Open Graph share image|/assets/images/experiences/estate-tea.webp|Landscape 1200:630|2560×1344|

## jeep · Wildlife and safaris

Genuine open safari vehicle in Sri Lankan dry-zone habitat. Yala or Minneriya National Park.

Horizontal eye-level frame with vehicle in natural scrub or grassland and no staged wildlife. Master target 3200×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/experiences|Section · Wildlife / Half day|/assets/images/wildlife/jeep-safari.webp|Landscape 664:384|1328×768|
|/destinations/yala|Gallery thumbnail|/assets/images/wildlife/jeep-safari.webp|Landscape 349:310|960×853|
|/destinations/yala|Gallery lightbox|/assets/images/wildlife/jeep-safari.webp|Landscape 3200:1800|3200×1800|
|/destinations/yala|Section · Plan a visit|/assets/images/wildlife/jeep-safari.webp|Landscape 615:293|1230×586|
|/destinations/minneriya|Section · Destination guide|/assets/images/wildlife/jeep-safari.webp|Landscape 595:384|1190×768|
|/destinations/minneriya|Gallery thumbnail|/assets/images/wildlife/jeep-safari.webp|Landscape 349:310|960×853|
|/destinations/minneriya|Gallery lightbox|/assets/images/wildlife/jeep-safari.webp|Landscape 3200:1800|3200×1800|
|/destinations/minneriya|Section · Plan a visit|/assets/images/wildlife/jeep-safari.webp|Landscape 615:293|1230×586|
|/experiences/wildlife-safaris|Page hero|/assets/images/wildlife/jeep-safari.webp|Landscape 1440:570|2880×1140|
|/experiences/wildlife-safaris|Gallery thumbnail|/assets/images/wildlife/jeep-safari.webp|Landscape 349:310|960×853|
|/experiences/wildlife-safaris|Gallery lightbox|/assets/images/wildlife/jeep-safari.webp|Landscape 3200:1800|3200×1800|
|/experiences/the-indian-ocean|Section · Related experiences|/assets/images/wildlife/jeep-safari.webp|Landscape 405:225|960×533|
|/experiences/luxury-stays-private-transfers|Section · Related experiences|/assets/images/wildlife/jeep-safari.webp|Landscape 405:225|960×533|
|/experiences/garden-wellness|Section · Related experiences|/assets/images/wildlife/jeep-safari.webp|Landscape 405:225|960×533|
|/services|Content image|/assets/images/wildlife/jeep-safari.webp|Landscape 405:225|960×533|
|/services/website|Page hero|/assets/images/wildlife/jeep-safari.webp|Landscape 1440:510|2880×1020|
|/experiences/wildlife-safaris|Open Graph share image|/assets/images/wildlife/jeep-safari.webp|Landscape 1200:630|2560×1344|
|/services/website|Open Graph share image|/assets/images/wildlife/jeep-safari.webp|Landscape 1200:630|2560×1344|

## rice · Sri Lankan cuisine

Rice, several Sri Lankan curries and sambol in a local serving. Sri Lanka, preferably southern or central region.

Horizontal overhead or angled table scene with authentic dishes and natural lighting. Master target 2000×1400. Priority P2.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/experiences/culture-heritage|Gallery thumbnail|/assets/images/culture/rice-and-curry.webp|Landscape 530:310|1060×620|
|/experiences/culture-heritage|Gallery lightbox|/assets/images/culture/rice-and-curry.webp|Landscape 2000:1400|2000×1400|

## spa · Ayurveda and wellness

Garden spa or documented treatment setting at a real Tangalle property. Tangalle, Hambantota District.

Shaded garden pavilion, linen and greenery, with room for hero copy. Master target 3200×1800. Priority P1.

Requires permission for a photograph from a Tangalle spa or a source explicitly identifying the Tangalle premises. No credible matching open-license image cleared in this search.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/experiences|Section · Wildlife / Half day|/assets/images/wellness/garden-spa.webp|Landscape 664:384|1328×768|
|/destinations/tangalle|Section · Plan a visit|/assets/images/wellness/garden-spa.webp|Landscape 615:293|1230×586|
|/experiences/tea-trails-scenic-rail|Section · Related experiences|/assets/images/wellness/garden-spa.webp|Landscape 405:225|960×533|
|/experiences/the-indian-ocean|Section · Related experiences|/assets/images/wellness/garden-spa.webp|Landscape 405:225|960×533|
|/experiences/luxury-stays-private-transfers|Section · Related experiences|/assets/images/wellness/garden-spa.webp|Landscape 405:225|960×533|
|/experiences/garden-wellness|Page hero|/assets/images/wellness/garden-spa.webp|Landscape 1440:570|2880×1140|
|/experiences/garden-wellness|Gallery thumbnail|/assets/images/wellness/garden-spa.webp|Landscape 349:310|960×853|
|/experiences/garden-wellness|Gallery lightbox|/assets/images/wellness/garden-spa.webp|Landscape 3200:1800|3200×1800|
|/experiences/garden-wellness|Open Graph share image|/assets/images/wellness/garden-spa.webp|Landscape 1200:630|2560×1344|

## team · Company and team photography

Actual Seren Isle staff planning a private itinerary around a Sri Lanka map. Sri Lanka, at the operator’s workspace or a genuine site visit.

Wide candid environmental group portrait with natural interactions and clean left text zone. Master target 3840×2160. Priority P1.

Operator-supplied team photo or commissioned shoot. A stock group would misrepresent staff.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/about|Page hero|/assets/images/team/travel-planning.webp|Landscape 1440:570|2880×1140|
|/about|Open Graph share image|/assets/images/team/travel-planning.webp|Landscape 1200:630|2560×1344|

## rail · Transportation and train journeys

Passenger train crossing recognizable Nine Arch Bridge. Demodara, near Ella.

Wide horizontal with intact bridge, train and hillside context despite panoramic crop. Master target 3200×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/tours|Tour catalogue result card|/assets/images/tours/ella-train.webp|Landscape 717:417|1434×834|
|/tours/hills-to-coast|Page hero|/assets/images/tours/ella-train.webp|Landscape 1440:630|2880×1260|
|/|Signature experiences accordion photo|/assets/images/tours/ella-train.webp|Landscape 674:557|1348×1114|
|/tours/wild-sri-lanka|Section · More private tours|/assets/images/tours/ella-train.webp|Landscape 405:225|960×533|
|/tours/ancient-cities|Section · More private tours|/assets/images/tours/ella-train.webp|Landscape 405:225|960×533|
|/tours/island-retreat|Section · More private tours|/assets/images/tours/ella-train.webp|Landscape 405:225|960×533|
|/experiences|Section · Wildlife / Half day|/assets/images/tours/ella-train.webp|Landscape 664:384|1328×768|
|/travel-guide|Section · More stories|/assets/images/tours/ella-train.webp|Landscape 615:364|1230×728|
|/plan-my-trip|Section · How it works|/assets/images/tours/ella-train.webp|Landscape 662:473|1324×946|
|/destinations/ella|Gallery thumbnail|/assets/images/tours/ella-train.webp|Landscape 349:310|960×853|
|/destinations/ella|Gallery lightbox|/assets/images/tours/ella-train.webp|Landscape 3200:1800|3200×1800|
|/destinations/ella|Section · Plan a visit|/assets/images/tours/ella-train.webp|Landscape 615:293|1230×586|
|/destinations/kandy|Section · Plan a visit|/assets/images/tours/ella-train.webp|Landscape 615:293|1230×586|
|/destinations/nuwara-eliya|Section · Plan a visit|/assets/images/tours/ella-train.webp|Landscape 615:293|1230×586|
|/experiences/wildlife-safaris|Section · Related experiences|/assets/images/tours/ella-train.webp|Landscape 405:225|960×533|
|/experiences/culture-heritage|Section · Related experiences|/assets/images/tours/ella-train.webp|Landscape 405:225|960×533|
|/experiences/tea-trails-scenic-rail|Page hero|/assets/images/tours/ella-train.webp|Landscape 1440:570|2880×1140|
|/experiences/tea-trails-scenic-rail|Gallery thumbnail|/assets/images/tours/ella-train.webp|Landscape 349:310|960×853|
|/experiences/tea-trails-scenic-rail|Gallery lightbox|/assets/images/tours/ella-train.webp|Landscape 3200:1800|3200×1800|
|/experiences/tea-trails-scenic-rail|Content image|/assets/images/tours/ella-train.webp|Landscape 580:329|1160×658|
|/travel-guide/when-to-visit-sri-lanka|Content image|/assets/images/tours/ella-train.webp|Landscape 580:329|1160×658|
|/travel-guide/when-to-visit-sri-lanka|Section · Keep reading|/assets/images/tours/ella-train.webp|Landscape 615:293|1230×586|
|/experiences/garden-wellness|Section · Related experiences|/assets/images/tours/ella-train.webp|Landscape 405:225|960×533|
|/travel-guide/a-slow-train-to-ella|Article lead or chapter image|/assets/images/tours/ella-train.webp|Landscape 1260:543|2560×1103|
|/travel-guide/a-slow-train-to-ella|Content image|/assets/images/tours/ella-train.webp|Landscape 580:329|1160×658|
|/travel-guide/a-day-in-galle-fort|Section · Keep reading|/assets/images/tours/ella-train.webp|Landscape 615:293|1230×586|
|/customise-tour|Selected itinerary summary photo|/assets/images/tours/ella-train.webp|Landscape 423:261|960×592|
|/enquire|Selected itinerary summary photo|/assets/images/tours/ella-train.webp|Landscape 423:261|960×592|
|/plan-my-trip/review|Selected itinerary summary photo|/assets/images/tours/ella-train.webp|Landscape 423:261|960×592|
|/services|Content image|/assets/images/tours/ella-train.webp|Landscape 405:225|960×533|
|/services/identity|Page hero|/assets/images/tours/ella-train.webp|Landscape 1440:510|2880×1020|
|/tours/hills-to-coast|Open Graph share image|/assets/images/tours/ella-train.webp|Landscape 1200:630|2560×1344|
|/experiences/tea-trails-scenic-rail|Open Graph share image|/assets/images/tours/ella-train.webp|Landscape 1200:630|2560×1344|
|/travel-guide/a-slow-train-to-ella|Open Graph share image|/assets/images/tours/ella-train.webp|Landscape 1200:630|2560×1344|
|/customise-tour|Open Graph share image|/assets/images/tours/ella-train.webp|Landscape 1200:630|2560×1344|
|/enquire|Open Graph share image|/assets/images/tours/ella-train.webp|Landscape 1200:630|2560×1344|
|/services/identity|Open Graph share image|/assets/images/tours/ella-train.webp|Landscape 1200:630|2560×1344|

## beach · Beaches and coastal experiences

Sandy bay with native palms and natural surf on the featured south-coast itinerary. Mirissa or Tangalle.

Horizontal coast at clear daylight, shoreline curvature, negative space for banner. Master target 3200×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/tours|Tour catalogue result card|/assets/images/tours/south-coast.webp|Landscape 615:331|1230×662|
|/tours|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/tours/hills-to-coast|Section · More private tours|/assets/images/tours/south-coast.webp|Landscape 405:225|960×533|
|/tours/south-coast|Page hero|/assets/images/tours/south-coast.webp|Landscape 1440:630|2880×1260|
|/tours/south-coast|Gallery thumbnail|/assets/images/tours/south-coast.webp|Landscape 349:310|960×853|
|/tours/south-coast|Gallery lightbox|/assets/images/tours/south-coast.webp|Landscape 3200:1800|3200×1800|
|/tours/ancient-cities|Section · More private tours|/assets/images/tours/south-coast.webp|Landscape 405:225|960×533|
|/destinations|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/tours/island-retreat|Gallery thumbnail|/assets/images/tours/south-coast.webp|Landscape 349:310|960×853|
|/tours/island-retreat|Gallery lightbox|/assets/images/tours/south-coast.webp|Landscape 3200:1800|3200×1800|
|/tours/island-retreat|Section · More private tours|/assets/images/tours/south-coast.webp|Landscape 405:225|960×533|
|/experiences|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/about|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/travel-guide|Section · Featured / Planning|/assets/images/tours/south-coast.webp|Landscape 1260:560|2560×1138|
|/travel-guide|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/destinations/sigiriya|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/destinations/ella|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/destinations/galle|Section · Plan a visit|/assets/images/tours/south-coast.webp|Landscape 615:293|1230×586|
|/destinations/galle|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/destinations/yala|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/destinations/kandy|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/destinations/nuwara-eliya|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/destinations/polonnaruwa|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/destinations/anuradhapura|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/destinations/minneriya|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/destinations/tangalle|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/destinations/mirissa|Section · Plan a visit|/assets/images/tours/south-coast.webp|Landscape 615:293|1230×586|
|/experiences/wildlife-safaris|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/experiences/culture-heritage|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/experiences/tea-trails-scenic-rail|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/experiences/the-indian-ocean|Content image|/assets/images/tours/south-coast.webp|Landscape 580:329|1160×658|
|/experiences/the-indian-ocean|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/experiences/luxury-stays-private-transfers|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/travel-guide/when-to-visit-sri-lanka|Article lead or chapter image|/assets/images/tours/south-coast.webp|Landscape 1260:543|2560×1103|
|/travel-guide/when-to-visit-sri-lanka|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/experiences/garden-wellness|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/travel-guide/a-slow-train-to-ella|Section · Keep reading|/assets/images/tours/south-coast.webp|Landscape 615:293|1230×586|
|/travel-guide/a-slow-train-to-ella|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/travel-guide/a-day-in-galle-fort|Content image|/assets/images/tours/south-coast.webp|Landscape 580:329|1160×658|
|/travel-guide/a-day-in-galle-fort|Section · Keep reading|/assets/images/tours/south-coast.webp|Landscape 615:293|1230×586|
|/travel-guide/a-day-in-galle-fort|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/reviews|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/faqs|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/services|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/services/discovery|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/services/identity|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/services/website|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|
|/customise-tour|Selected itinerary summary photo|/assets/images/tours/south-coast.webp|Landscape 420:264|960×603|
|/plan-my-trip/review|Selected itinerary summary photo|/assets/images/tours/south-coast.webp|Landscape 420:264|960×603|
|/enquire|Selected itinerary summary photo|/assets/images/tours/south-coast.webp|Landscape 420:264|960×603|
|/tours/south-coast|Open Graph share image|/assets/images/tours/south-coast.webp|Landscape 1200:630|2560×1344|
|/travel-guide|Open Graph share image|/assets/images/tours/south-coast.webp|Landscape 1200:630|2560×1344|
|/travel-guide/when-to-visit-sri-lanka|Open Graph share image|/assets/images/tours/south-coast.webp|Landscape 1200:630|2560×1344|

## herd · Wildlife and safaris

Wild Asian elephant herd, adults and juveniles in intact habitat. Minneriya or Yala National Park.

Wide horizontal view with sharp animals and layering from grasses to tree line. Master target 3200×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/tours|Tour catalogue result card|/assets/images/tours/wild-elephants.webp|Landscape 615:331|1230×662|
|/tours/hills-to-coast|Section · More private tours|/assets/images/tours/wild-elephants.webp|Landscape 405:225|960×533|
|/tours/south-coast|Section · More private tours|/assets/images/tours/wild-elephants.webp|Landscape 405:225|960×533|
|/tours/wild-sri-lanka|Page hero|/assets/images/tours/wild-elephants.webp|Landscape 1440:630|2880×1260|
|/tours/wild-sri-lanka|Content image|/assets/images/tours/wild-elephants.webp|Landscape 615:300|1230×600|
|/tours/wild-sri-lanka|Gallery thumbnail|/assets/images/tours/wild-elephants.webp|Landscape 349:310|960×853|
|/tours/wild-sri-lanka|Gallery lightbox|/assets/images/tours/wild-elephants.webp|Landscape 3200:1800|3200×1800|
|/tours/island-retreat|Section · More private tours|/assets/images/tours/wild-elephants.webp|Landscape 405:225|960×533|
|/destinations/yala|Section · Plan a visit|/assets/images/tours/wild-elephants.webp|Landscape 615:293|1230×586|
|/destinations/minneriya|Gallery thumbnail|/assets/images/tours/wild-elephants.webp|Landscape 349:310|960×853|
|/destinations/minneriya|Gallery lightbox|/assets/images/tours/wild-elephants.webp|Landscape 3200:1800|3200×1800|
|/destinations/minneriya|Section · Plan a visit|/assets/images/tours/wild-elephants.webp|Landscape 615:293|1230×586|
|/experiences/wildlife-safaris|Content image|/assets/images/tours/wild-elephants.webp|Landscape 595:384|1190×768|
|/experiences/wildlife-safaris|Gallery thumbnail|/assets/images/tours/wild-elephants.webp|Landscape 349:310|960×853|
|/experiences/wildlife-safaris|Gallery lightbox|/assets/images/tours/wild-elephants.webp|Landscape 3200:1800|3200×1800|
|/experiences/wildlife-safaris|Content image|/assets/images/tours/wild-elephants.webp|Landscape 580:329|1160×658|
|/customise-tour|Selected itinerary summary photo|/assets/images/tours/wild-elephants.webp|Landscape 420:264|960×603|
|/plan-my-trip/review|Selected itinerary summary photo|/assets/images/tours/wild-elephants.webp|Landscape 420:264|960×603|
|/enquire|Selected itinerary summary photo|/assets/images/tours/wild-elephants.webp|Landscape 420:264|960×603|
|/tours/wild-sri-lanka|Open Graph share image|/assets/images/tours/wild-elephants.webp|Landscape 1200:630|2560×1344|

## ruins · Cultural and historical attractions

Polonnaruwa ancient city stone steps, columns and shrine ruins. Polonnaruwa Archaeological Site.

Wide symmetrical or diagonal view with intact foreground and space for title. Master target 3200×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/tours|Tour catalogue result card|/assets/images/tours/ancient-ruins.webp|Landscape 615:331|1230×662|
|/tours/hills-to-coast|Section · More private tours|/assets/images/tours/ancient-ruins.webp|Landscape 405:225|960×533|
|/|Signature experiences accordion photo|/assets/images/tours/ancient-ruins.webp|Landscape 674:557|1348×1114|
|/tours/south-coast|Section · More private tours|/assets/images/tours/ancient-ruins.webp|Landscape 405:225|960×533|
|/tours/wild-sri-lanka|Section · More private tours|/assets/images/tours/ancient-ruins.webp|Landscape 405:225|960×533|
|/tours/ancient-cities|Page hero|/assets/images/tours/ancient-ruins.webp|Landscape 1440:630|2880×1260|
|/tours/ancient-cities|Gallery thumbnail|/assets/images/tours/ancient-ruins.webp|Landscape 530:310|1060×620|
|/tours/ancient-cities|Gallery lightbox|/assets/images/tours/ancient-ruins.webp|Landscape 3200:1800|3200×1800|
|/experiences|Section · Wildlife / Half day|/assets/images/tours/ancient-ruins.webp|Landscape 664:384|1328×768|
|/destinations/sigiriya|Section · Plan a visit|/assets/images/tours/ancient-ruins.webp|Landscape 615:293|1230×586|
|/destinations/galle|Section · Plan a visit|/assets/images/tours/ancient-ruins.webp|Landscape 615:293|1230×586|
|/destinations/kandy|Section · Plan a visit|/assets/images/tours/ancient-ruins.webp|Landscape 615:293|1230×586|
|/destinations/polonnaruwa|Gallery thumbnail|/assets/images/tours/ancient-ruins.webp|Landscape 349:310|960×853|
|/destinations/polonnaruwa|Gallery lightbox|/assets/images/tours/ancient-ruins.webp|Landscape 3200:1800|3200×1800|
|/destinations/polonnaruwa|Section · Plan a visit|/assets/images/tours/ancient-ruins.webp|Landscape 615:293|1230×586|
|/destinations/anuradhapura|Section · Plan a visit|/assets/images/tours/ancient-ruins.webp|Landscape 615:293|1230×586|
|/experiences/wildlife-safaris|Section · Related experiences|/assets/images/tours/ancient-ruins.webp|Landscape 405:225|960×533|
|/experiences/culture-heritage|Page hero|/assets/images/tours/ancient-ruins.webp|Landscape 1440:570|2880×1140|
|/experiences/culture-heritage|Gallery thumbnail|/assets/images/tours/ancient-ruins.webp|Landscape 349:310|960×853|
|/experiences/culture-heritage|Gallery lightbox|/assets/images/tours/ancient-ruins.webp|Landscape 3200:1800|3200×1800|
|/experiences/culture-heritage|Content image|/assets/images/tours/ancient-ruins.webp|Landscape 580:329|1160×658|
|/experiences/luxury-stays-private-transfers|Section · Related experiences|/assets/images/tours/ancient-ruins.webp|Landscape 405:225|960×533|
|/experiences/garden-wellness|Section · Related experiences|/assets/images/tours/ancient-ruins.webp|Landscape 405:225|960×533|
|/customise-tour|Selected itinerary summary photo|/assets/images/tours/ancient-ruins.webp|Landscape 420:264|960×603|
|/plan-my-trip/review|Selected itinerary summary photo|/assets/images/tours/ancient-ruins.webp|Landscape 420:264|960×603|
|/enquire|Selected itinerary summary photo|/assets/images/tours/ancient-ruins.webp|Landscape 420:264|960×603|
|/tours/ancient-cities|Open Graph share image|/assets/images/tours/ancient-ruins.webp|Landscape 1200:630|2560×1344|
|/experiences/culture-heritage|Open Graph share image|/assets/images/tours/ancient-ruins.webp|Landscape 1200:630|2560×1344|

## villa · Luxury accommodation

Photographically documented small coastal property or ocean-side villa with shaded seating. Galle–Tangalle coastal corridor.

Wide pool or veranda with palm canopy, garden setting and usable centre crop. Master target 3200×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/tours|Tour catalogue result card|/assets/images/accommodation/pool-villa.webp|Landscape 615:331|1230×662|
|/tours/hills-to-coast|Content image|/assets/images/accommodation/pool-villa.webp|Landscape 615:300|1230×600|
|/tours/south-coast|Content image|/assets/images/accommodation/pool-villa.webp|Landscape 615:300|1230×600|
|/tours/south-coast|Section · More private tours|/assets/images/accommodation/pool-villa.webp|Landscape 405:225|960×533|
|/|Signature experiences accordion photo|/assets/images/accommodation/pool-villa.webp|Landscape 674:557|1348×1114|
|/tours/wild-sri-lanka|Section · More private tours|/assets/images/accommodation/pool-villa.webp|Landscape 405:225|960×533|
|/tours/ancient-cities|Content image|/assets/images/accommodation/pool-villa.webp|Landscape 615:300|1230×600|
|/tours/ancient-cities|Section · More private tours|/assets/images/accommodation/pool-villa.webp|Landscape 405:225|960×533|
|/tours/island-retreat|Page hero|/assets/images/accommodation/pool-villa.webp|Landscape 1440:630|2880×1260|
|/tours/island-retreat|Content image|/assets/images/accommodation/pool-villa.webp|Landscape 615:300|1230×600|
|/tours/island-retreat|Gallery thumbnail|/assets/images/accommodation/pool-villa.webp|Landscape 349:310|960×853|
|/tours/island-retreat|Gallery lightbox|/assets/images/accommodation/pool-villa.webp|Landscape 3200:1800|3200×1800|
|/experiences|Section · Wildlife / Half day|/assets/images/accommodation/pool-villa.webp|Landscape 664:384|1328×768|
|/destinations/tangalle|Gallery thumbnail|/assets/images/accommodation/pool-villa.webp|Landscape 349:310|960×853|
|/destinations/tangalle|Gallery lightbox|/assets/images/accommodation/pool-villa.webp|Landscape 3200:1800|3200×1800|
|/destinations/tangalle|Section · Plan a visit|/assets/images/accommodation/pool-villa.webp|Landscape 615:293|1230×586|
|/experiences/culture-heritage|Section · Related experiences|/assets/images/accommodation/pool-villa.webp|Landscape 405:225|960×533|
|/experiences/tea-trails-scenic-rail|Section · Related experiences|/assets/images/accommodation/pool-villa.webp|Landscape 405:225|960×533|
|/experiences/the-indian-ocean|Section · Related experiences|/assets/images/accommodation/pool-villa.webp|Landscape 405:225|960×533|
|/experiences/luxury-stays-private-transfers|Page hero|/assets/images/accommodation/pool-villa.webp|Landscape 1440:532|2880×1064|
|/experiences/luxury-stays-private-transfers|Gallery thumbnail|/assets/images/accommodation/pool-villa.webp|Landscape 349:310|960×853|
|/experiences/luxury-stays-private-transfers|Gallery lightbox|/assets/images/accommodation/pool-villa.webp|Landscape 3200:1800|3200×1800|
|/experiences/luxury-stays-private-transfers|Content image|/assets/images/accommodation/pool-villa.webp|Landscape 580:329|1160×658|
|/experiences/garden-wellness|Content image|/assets/images/accommodation/pool-villa.webp|Landscape 595:384|1190×768|
|/experiences/garden-wellness|Gallery thumbnail|/assets/images/accommodation/pool-villa.webp|Landscape 349:310|960×853|
|/experiences/garden-wellness|Gallery lightbox|/assets/images/accommodation/pool-villa.webp|Landscape 3200:1800|3200×1800|
|/experiences/garden-wellness|Content image|/assets/images/accommodation/pool-villa.webp|Landscape 580:329|1160×658|
|/plan-my-trip/stays|Content image|/assets/images/accommodation/pool-villa.webp|Portrait 440:628|960×1370|
|/customise-tour|Selected itinerary summary photo|/assets/images/accommodation/pool-villa.webp|Landscape 420:264|960×603|
|/plan-my-trip/review|Selected itinerary summary photo|/assets/images/accommodation/pool-villa.webp|Landscape 420:264|960×603|
|/enquire|Selected itinerary summary photo|/assets/images/accommodation/pool-villa.webp|Landscape 420:264|960×603|
|/tours/island-retreat|Open Graph share image|/assets/images/accommodation/pool-villa.webp|Landscape 1200:630|2560×1344|
|/experiences/luxury-stays-private-transfers|Open Graph share image|/assets/images/accommodation/pool-villa.webp|Landscape 1200:630|2560×1344|

## rock · Destinations

Sigiriya palace rock, sheer face and canopy. Sigiriya, Matale District.

Wide landscape where the monolith remains legible at banner and card sizes. Master target 3200×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/tours/wild-sri-lanka|Gallery thumbnail|/assets/images/destinations/sigiriya-rock.webp|Landscape 530:310|1060×620|
|/tours/wild-sri-lanka|Gallery lightbox|/assets/images/destinations/sigiriya-rock.webp|Landscape 3200:1800|3200×1800|
|/tours/ancient-cities|Gallery thumbnail|/assets/images/destinations/sigiriya-rock.webp|Landscape 349:310|960×853|
|/tours/ancient-cities|Gallery lightbox|/assets/images/destinations/sigiriya-rock.webp|Landscape 3200:1800|3200×1800|
|/destinations|Section · Cultural Triangle|/assets/images/destinations/sigiriya-rock.webp|Landscape 619:399|1238×798|
|/destinations/sigiriya|Page hero|/assets/images/destinations/sigiriya-rock.webp|Landscape 1440:586|2880×1172|
|/destinations/sigiriya|Gallery thumbnail|/assets/images/destinations/sigiriya-rock.webp|Landscape 530:310|1060×620|
|/destinations/sigiriya|Gallery lightbox|/assets/images/destinations/sigiriya-rock.webp|Landscape 3200:1800|3200×1800|
|/plan-my-trip/route|Suggested route stop thumbnail|/assets/images/destinations/sigiriya-rock.webp|Landscape 225:109|960×465|
|/destinations/sigiriya|Open Graph share image|/assets/images/destinations/sigiriya-rock.webp|Landscape 1200:630|2560×1344|

## ridge · Adventure activities

Little Adam’s Peak viewpoint across the Ella ridges. Ella, Badulla District.

Wide layered mountain contours with centre-safe framing for tall planner and recovery crops. Master target 3200×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/tours/hills-to-coast|Gallery thumbnail|/assets/images/destinations/ella-gap.webp|Landscape 349:310|960×853|
|/tours/hills-to-coast|Gallery lightbox|/assets/images/destinations/ella-gap.webp|Landscape 3200:1800|3200×1800|
|/destinations|Section · Cultural Triangle|/assets/images/destinations/ella-gap.webp|Landscape 619:399|1238×798|
|/destinations/ella|Page hero|/assets/images/destinations/ella-gap.webp|Landscape 1440:586|2880×1172|
|/destinations/ella|Gallery thumbnail|/assets/images/destinations/ella-gap.webp|Landscape 530:310|1060×620|
|/destinations/ella|Gallery lightbox|/assets/images/destinations/ella-gap.webp|Landscape 3200:1800|3200×1800|
|/experiences/tea-trails-scenic-rail|Gallery thumbnail|/assets/images/destinations/ella-gap.webp|Landscape 530:310|1060×620|
|/experiences/tea-trails-scenic-rail|Gallery lightbox|/assets/images/destinations/ella-gap.webp|Landscape 3200:1800|3200×1800|
|/plan-my-trip/interests|Content image|/assets/images/destinations/ella-gap.webp|Portrait 440:628|960×1370|
|/plan-my-trip/route|Suggested route stop thumbnail|/assets/images/destinations/ella-gap.webp|Landscape 227:157|960×664|
|/missing|404 recovery photo|/assets/images/destinations/ella-gap.webp|Portrait 595:677|1190×1354|
|/destinations/ella|Open Graph share image|/assets/images/destinations/ella-gap.webp|Landscape 1200:630|2560×1344|

## lighthouse · Destinations

Galle Lighthouse and the sea from within the ramparts. Galle Fort, Galle.

Horizontal coast with the lighthouse big enough to identify and a clear left text zone. Master target 3200×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/tours/hills-to-coast|Gallery thumbnail|/assets/images/destinations/galle-lighthouse.webp|Landscape 349:310|960×853|
|/tours/hills-to-coast|Gallery lightbox|/assets/images/destinations/galle-lighthouse.webp|Landscape 3200:1800|3200×1800|
|/tours/south-coast|Gallery thumbnail|/assets/images/destinations/galle-lighthouse.webp|Landscape 530:310|1060×620|
|/tours/south-coast|Gallery lightbox|/assets/images/destinations/galle-lighthouse.webp|Landscape 3200:1800|3200×1800|
|/destinations|Section · Cultural Triangle|/assets/images/destinations/galle-lighthouse.webp|Landscape 405:280|960×664|
|/destinations/galle|Page hero|/assets/images/destinations/galle-lighthouse.webp|Landscape 1440:586|2880×1172|
|/destinations/galle|Gallery thumbnail|/assets/images/destinations/galle-lighthouse.webp|Landscape 530:310|1060×620|
|/destinations/galle|Gallery lightbox|/assets/images/destinations/galle-lighthouse.webp|Landscape 3200:1800|3200×1800|
|/travel-guide/a-day-in-galle-fort|Article lead or chapter image|/assets/images/destinations/galle-lighthouse.webp|Landscape 835:394|1670×788|
|/plan-my-trip/route|Suggested route stop thumbnail|/assets/images/destinations/galle-lighthouse.webp|Landscape 227:157|960×664|
|/destinations/galle|Open Graph share image|/assets/images/destinations/galle-lighthouse.webp|Landscape 1200:630|2560×1344|

## leopard · Wildlife and safaris

Wild Sri Lankan leopard with documented Yala location. Yala National Park.

Horizontal wildlife portrait with sharp fur and face, natural shade and room for hero type. Master target 3200×1800. Priority P1.

Can share the same original with the home card or accordion if both crops work.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/|Explore Sri Lanka destination card|/assets/images/home/yala.webp|Portrait 320:484|960×1452|
|/tours/wild-sri-lanka|Gallery thumbnail|/assets/images/wildlife/yala-leopard.webp|Landscape 349:310|960×853|
|/tours/wild-sri-lanka|Gallery lightbox|/assets/images/wildlife/yala-leopard.webp|Landscape 3200:1800|3200×1800|
|/destinations|Section · Cultural Triangle|/assets/images/wildlife/yala-leopard.webp|Landscape 405:280|960×664|
|/destinations/yala|Page hero|/assets/images/wildlife/yala-leopard.webp|Landscape 1440:586|2880×1172|
|/destinations/yala|Gallery thumbnail|/assets/images/wildlife/yala-leopard.webp|Landscape 530:310|1060×620|
|/destinations/yala|Gallery lightbox|/assets/images/wildlife/yala-leopard.webp|Landscape 3200:1800|3200×1800|
|/plan-my-trip/route|Suggested route stop thumbnail|/assets/images/wildlife/yala-leopard.webp|Landscape 225:109|960×465|
|/destinations/yala|Open Graph share image|/assets/images/wildlife/yala-leopard.webp|Landscape 1200:630|2560×1344|

## temple · Cultural and historical attractions

Temple of the Sacred Tooth Relic with recognizable golden roof or moat. Kandy.

Horizontal architectural view with white walls and central temple roof. Master target 3200×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/tours/hills-to-coast|Gallery thumbnail|/assets/images/destinations/kandy-temple.webp|Landscape 530:310|1060×620|
|/tours/hills-to-coast|Gallery lightbox|/assets/images/destinations/kandy-temple.webp|Landscape 3200:1800|3200×1800|
|/destinations|Section · Cultural Triangle|/assets/images/destinations/kandy-temple.webp|Landscape 405:280|960×664|
|/destinations/kandy|Page hero|/assets/images/destinations/kandy-temple.webp|Landscape 1440:586|2880×1172|
|/destinations/kandy|Gallery thumbnail|/assets/images/destinations/kandy-temple.webp|Landscape 530:310|1060×620|
|/destinations/kandy|Gallery lightbox|/assets/images/destinations/kandy-temple.webp|Landscape 3200:1800|3200×1800|
|/plan-my-trip/route|Suggested route stop thumbnail|/assets/images/destinations/kandy-temple.webp|Landscape 227:157|960×664|
|/destinations/kandy|Open Graph share image|/assets/images/destinations/kandy-temple.webp|Landscape 1200:630|2560×1344|

## lane · Cultural and historical attractions

Colonial shopfronts on a documented lane within Galle Fort. Galle Fort, Galle.

Street-level landscape, receding perspective, natural light and modest foot traffic. Master target 3200×1800. Priority P1.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/tours/south-coast|Gallery thumbnail|/assets/images/culture/galle-lane.webp|Landscape 349:310|960×853|
|/tours/south-coast|Gallery lightbox|/assets/images/culture/galle-lane.webp|Landscape 3200:1800|3200×1800|
|/tours/island-retreat|Gallery thumbnail|/assets/images/culture/galle-lane.webp|Landscape 530:310|1060×620|
|/tours/island-retreat|Gallery lightbox|/assets/images/culture/galle-lane.webp|Landscape 3200:1800|3200×1800|
|/travel-guide|Section · More stories|/assets/images/culture/galle-lane.webp|Landscape 615:364|1230×728|
|/destinations/galle|Gallery thumbnail|/assets/images/culture/galle-lane.webp|Landscape 349:310|960×853|
|/destinations/galle|Gallery lightbox|/assets/images/culture/galle-lane.webp|Landscape 3200:1800|3200×1800|
|/experiences/luxury-stays-private-transfers|Content image|/assets/images/culture/galle-lane.webp|Landscape 595:384|1190×768|
|/experiences/luxury-stays-private-transfers|Gallery thumbnail|/assets/images/culture/galle-lane.webp|Landscape 349:310|960×853|
|/experiences/luxury-stays-private-transfers|Gallery lightbox|/assets/images/culture/galle-lane.webp|Landscape 3200:1800|3200×1800|
|/travel-guide/when-to-visit-sri-lanka|Section · Keep reading|/assets/images/culture/galle-lane.webp|Landscape 615:293|1230×586|
|/travel-guide/a-slow-train-to-ella|Section · Keep reading|/assets/images/culture/galle-lane.webp|Landscape 615:293|1230×586|
|/travel-guide/a-day-in-galle-fort|Article lead or chapter image|/assets/images/culture/galle-lane.webp|Landscape 1260:543|2560×1103|
|/travel-guide/a-day-in-galle-fort|Open Graph share image|/assets/images/culture/galle-lane.webp|Landscape 1200:630|2560×1344|

## wildlife-leopard · Galleries

Sri Lankan leopard stalking along a branch in natural forest. Sri Lanka, specific park unspecified.

Close horizontal wildlife frame with head and shoulders visible in card crop. Master target 3000×2000. Priority P1.

Pexels location is Sri Lanka only. Use on the general wildlife experience, outside the Yala-specific photography placements.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/experiences/wildlife-safaris|Gallery thumbnail|/assets/images/wildlife/yala-leopard.webp|Landscape 530:310|1060×620|
|/experiences/wildlife-safaris|Gallery lightbox|/assets/images/wildlife/yala-leopard.webp|Landscape 3000:2000|3000×2000|

## yala-herd · Galleries

Wild Asian elephants in the documented Yala park landscape. Yala National Park.

Wide environmental view of elephants with natural context. Master target 2400×1500. Priority P2.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/destinations/yala|Section · Destination guide|/assets/images/tours/wild-elephants.webp|Landscape 595:384|1190×768|
|/destinations/yala|Gallery thumbnail|/assets/images/tours/wild-elephants.webp|Landscape 349:310|960×853|
|/destinations/yala|Gallery lightbox|/assets/images/tours/wild-elephants.webp|Landscape 2400:1500|2400×1500|

## sigiriya-gardens · Galleries

Royal water gardens and stone paths at the foot of Sigiriya. Sigiriya, Matale District.

Horizontal with geometry of the ancient pools and axes clearly readable. Master target 2400×1500. Priority P2.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/destinations/sigiriya|Section · Destination guide|/assets/images/wildlife/minneriya-reservoir.webp|Landscape 595:384|1190×768|
|/destinations/sigiriya|Gallery thumbnail|/assets/images/wildlife/minneriya-reservoir.webp|Landscape 349:310|960×853|
|/destinations/sigiriya|Gallery lightbox|/assets/images/wildlife/minneriya-reservoir.webp|Landscape 2400:1500|2400×1500|
|/destinations/sigiriya|Gallery thumbnail|/assets/images/culture/rice-and-curry.webp|Landscape 349:310|960×853|
|/destinations/sigiriya|Gallery lightbox|/assets/images/culture/rice-and-curry.webp|Landscape 2400:1500|2400×1500|

## galle-gallery · Galleries

Fort ramparts, sea and harbor or lighthouse in a distinct view. Galle Fort, Galle.

Wide editorial frame from another vantage point than the main hero. Master target 2400×1500. Priority P2.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/destinations/galle|Section · Destination guide|/assets/images/culture/rice-and-curry.webp|Landscape 595:384|1190×768|
|/destinations/galle|Gallery thumbnail|/assets/images/heroes/sunset-outrigger.webp|Landscape 349:310|960×853|
|/destinations/galle|Gallery lightbox|/assets/images/heroes/sunset-outrigger.webp|Landscape 2400:1500|2400×1500|

## kandy-gallery · Galleries

Kandy Lake and recognized promenade or identifiable historic buildings. Kandy.

Horizontal water foreground with city landmarks or forested hills behind. Master target 2400×1500. Priority P2.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/destinations/kandy|Section · Destination guide|/assets/images/culture/rice-and-curry.webp|Landscape 595:384|1190×768|
|/destinations/kandy|Gallery thumbnail|/assets/images/experiences/estate-tea.webp|Landscape 349:310|960×853|
|/destinations/kandy|Gallery lightbox|/assets/images/experiences/estate-tea.webp|Landscape 2400:1500|2400×1500|
|/destinations/kandy|Gallery thumbnail|/assets/images/culture/rice-and-curry.webp|Landscape 349:310|960×853|
|/destinations/kandy|Gallery lightbox|/assets/images/culture/rice-and-curry.webp|Landscape 2400:1500|2400×1500|

## anuradhapura-gallery · Galleries

Monastery ruins or a second stupa view within the sacred city. Anuradhapura.

Horizontal documentary view with visible stonework or recognizable stupa from an alternate angle. Master target 2400×1500. Priority P2.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/destinations/anuradhapura|Section · Destination guide|/assets/images/experiences/estate-tea.webp|Landscape 595:384|1190×768|
|/destinations/anuradhapura|Gallery thumbnail|/assets/images/tours/ancient-ruins.webp|Landscape 349:310|960×853|
|/destinations/anuradhapura|Gallery lightbox|/assets/images/tours/ancient-ruins.webp|Landscape 2400:1500|2400×1500|
|/destinations/anuradhapura|Gallery thumbnail|/assets/images/culture/rice-and-curry.webp|Landscape 349:310|960×853|
|/destinations/anuradhapura|Gallery lightbox|/assets/images/culture/rice-and-curry.webp|Landscape 2400:1500|2400×1500|

## polonnaruwa-gallery · Galleries

Hetadage or Vatadage shrine stonework in the Quadrangle. Polonnaruwa.

Horizontal with textured masonry and recognizable ruins. Master target 2400×1500. Priority P2.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/destinations/polonnaruwa|Section · Destination guide|/assets/images/culture/rice-and-curry.webp|Landscape 595:384|1190×768|
|/destinations/polonnaruwa|Gallery thumbnail|/assets/images/culture/anuradhapura-stupa.webp|Landscape 349:310|960×853|
|/destinations/polonnaruwa|Gallery lightbox|/assets/images/culture/anuradhapura-stupa.webp|Landscape 2400:1500|2400×1500|

## mirissa-gallery · Galleries

Sandy beach and headland from the raised coastal viewpoint. Mirissa.

Horizontal with beach geography distinct from the Coconut Tree Hill hero. Master target 2400×1500. Priority P2.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/destinations/mirissa|Section · Destination guide|/assets/images/tours/south-coast.webp|Landscape 595:384|1190×768|
|/destinations/mirissa|Gallery thumbnail|/assets/images/tours/south-coast.webp|Landscape 349:310|960×853|
|/destinations/mirissa|Gallery lightbox|/assets/images/tours/south-coast.webp|Landscape 2400:1500|2400×1500|
|/destinations/mirissa|Enquiry banner backdrop|/assets/images/tours/south-coast.webp|Landscape 1440:260|2880×520|

## tangalle-gallery · Galleries

Tangalle rocky coast or cove shoreline in an alternate view. Tangalle.

Horizontal shoreline or headland with recognizable tropical cove. Master target 2400×1500. Priority P2.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|
|/destinations/tangalle|Section · Destination guide|/assets/images/heroes/sunset-outrigger.webp|Landscape 595:384|1190×768|
|/destinations/tangalle|Gallery thumbnail|/assets/images/heroes/sunset-outrigger.webp|Landscape 349:310|960×853|
|/destinations/tangalle|Gallery lightbox|/assets/images/heroes/sunset-outrigger.webp|Landscape 2400:1500|2400×1500|

## video-hero · Genuine video footage

Optional stable aerial reveal of Sigiriya with a clear view of the real fortress. Sigiriya, Matale District.

16:9 dawn establishing shot, 8–15 seconds, slow drone movement, no titles or embedded music. Master target 3840×2160. Priority Optional.

SRS optional. Zero video placements are implemented. This is a separate approval if motion is commissioned. The approved static Sigiriya hero is the reduced-motion and image fallback.

|Route|Section|Current file|Crop orientation and ratio|Recommended crop resolution|
|---|---|---|---|---|

## Reference cross-check

|Reference|Route|Photography noted in design|
|---|---|---|
|00-Homepage.png|/|Sigiriya panorama, tour fan, four places, elephant, tea, villa, journal and sunset|
|01-All-Tours.png|/tours|tea hills and five tour covers|
|02-Hills-to-Coast.png|/tours/hills-to-coast|rail, villa, Kandy, Ella, Galle|
|03-South-Coast.png|/tours/south-coast|beach, villa, Galle, lane|
|04-Wild-Sri-Lanka.png|/tours/wild-sri-lanka|elephants, rock, leopard|
|05-Ancient-Cities.png|/tours/ancient-cities|ruins, villa, rock, hills|
|06-Island-Retreat.png|/tours/island-retreat|villa, lane, beach|
|07-Destinations.png|/destinations|Tangalle and eleven place covers|
|08-Experiences.png|/experiences|tea service and six experience covers|
|09-About.png|/about|team and tea|
|10-Travel-Guide.png|/travel-guide|beach, train and fort|
|11-Contact.png|/contact|sunset|
|12-Plan-My-Trip.png|/plan-my-trip|tea hills, rail|
|13-Sigiriya.png|/destinations/sigiriya|rock, reservoir, rice, ruins, Buddha|
|14-Ella.png|/destinations/ella|ridge, tea, train, hills|
|15-Galle.png|/destinations/galle|lighthouse, rice, lane, sunset|
|16-Yala.png|/destinations/yala|leopard, safari, herd|
|17-Kandy.png|/destinations/kandy|temple, tea, rice|
|18-Nuwara-Eliya.png|/destinations/nuwara-eliya|bungalow, hills, tea|
|19-Anuradhapura.png|/destinations/anuradhapura|stupa, tea, ruins, rice|
|20-Polonnaruwa.png|/destinations/polonnaruwa|Buddha, rice, ruins, stupa|
|21-Minneriya.png|/destinations/minneriya|reservoir, jeep, herd|
|22-Mirissa.png|/destinations/mirissa|palms, sunset, shore|
|23-Tangalle.png|/destinations/tangalle|coast, sunset, villa|
|24-Wildlife-safaris.png|/experiences/wildlife-safaris|jeep, herd, leopard|
|25-Culture-heritage.png|/experiences/culture-heritage|ruins, shrine, rice|
|26-Tea-trails-scenic-rail.png|/experiences/tea-trails-scenic-rail|rail, tea, ridge|
|27-The-Indian-Ocean.png|/experiences/the-indian-ocean|sunset, palms, shore|
|28-Luxury-stays-private-transfers.png|/experiences/luxury-stays-private-transfers|villa, lane, coast|
|29-Garden-wellness.png|/experiences/garden-wellness|spa, villa, tea|
|30-When-to-visit-Sri-Lanka.png|/travel-guide/when-to-visit-sri-lanka|beach and hills|
|31-A-slow-train-to-Ella.png|/travel-guide/a-slow-train-to-ella|rail and tea|
|32-A-day-in-Galle-Fort.png|/travel-guide/a-day-in-galle-fort|lane and lighthouse|
|33-Customise-Tour.png|/customise-tour|selected tour|
|34-Travel-Style.png|/plan-my-trip/style|sunset|
|35-Dates-and-Group.png|/plan-my-trip/dates|tea hills|
|36-Interests.png|/plan-my-trip/interests|Ella ridge|
|37-Accommodation.png|/plan-my-trip/stays|villa|
|38-Suggested-Route.png|/plan-my-trip/route|stop photos|
|39-Review-Trip.png|/plan-my-trip/review|selected tour|
|40-Booking-Enquiry.png|/enquire|selected tour|
|41-Enquiry-Confirmation.png|/thank-you|sunset|
|42-Reviews.png|/reviews|hills|
|43-Privacy.png|/privacy|none|
|44-Terms.png|/terms|none|
|45-FAQs.png|/faqs|beach CTA|
|46-Page-Not-Found.png|/missing|Ella|
|47-No-Matching-Tours.png|/tours|tea hills|
|48-Tours-Loading.png|/tours|hills and skeletons|
|49-Tours-Error.png|/tours|tea hills|
|50-Validation-Booking-Enquiry.png|/enquire|rail|
|51-Retry-Booking-Enquiry.png|/enquire|rail|
|52-Tours-Filtered.png|/tours|hills and herd|
|53-Hills-to-Coast-Expanded.png|/tours/hills-to-coast|same as 02|
