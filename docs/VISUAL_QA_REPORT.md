# Visual and functional verification

The final run used an isolated local production build with demo storage, Chrome and Playwright. All enquiry examples were synthetic. See the [54 linked desktop captures](UI_REFERENCE_MAP.md), [full screenshot directory](screenshots/) and [comparison measurements](visual-results.json).

## Coverage

|Check|Observed result|
|---|---|
|Reference inventory|54 of 54 captured at 1440px, including a real 404 and seven interaction variants|
|Additional pages|Four captures covering the existing service list and three service details|
|Responsive layout|All 54 views checked at 320, 390, 430, 768, 1024, 1280, 1440 and 1920px. No horizontal overflow detected|
|Responsive evidence|Nine representative views at both 390 and 768px. 76 screenshots in total|
|Rendered content|One H1 per reference view. No missing images, unexpected console errors, page errors or hydration warnings detected|
|Links|206 distinct link targets collected including fragments. Internal page requests succeeded. A separate check found all 156 same-page fragment occurrences resolved across 51 pages including services and the 404|
|Metadata|50 successful page URLs had distinct titles and descriptions, canonical links and Open Graph titles|
|Accessibility|No axe violations reported on ten sampled views under the selected WCAG A and AA tags. Keyboard accordion and gallery controls tested|
|Journeys|Desktop discovery, filtering, customisation and quick enquiry passed. Mobile navigation, exact dates, editing, consent, phone errors, retry and demo receipt passed. All three existing service quote links preserved the selected service|

The axe sample covers references 00, 01, 02, 07, 11, 33, 34, 38, 40 and 45. These checks do not establish complete WCAG conformance. Browser coverage was Chrome with emulated viewport sizes. Physical phones, Safari, Firefox and assistive technology testing remain useful before release.

## Comparison method and findings

Original PNG files remained separate from the implementation captures. Each reference was compared with its rendered view. The test records height difference in CSS pixels and a coarse colour difference. It resizes both images to 90 pixels wide at the reference aspect ratio, then averages absolute differences across RGB channels. Lower values suggest closer composition. This measure cannot establish exact text, font or pixel parity.

- The homepage measured 6,477px against 6,480px. The largest absolute height difference was 45px across the set. The largest average channel difference was 18.5 on the homepage.
- Review passes corrected clipped tour labels, heading spacing, subject framing, section heights, navigation and form labels. Final desktop files were checked for complete footer rendering.
- The homepage uses an isolated photographic layer with extended sky and foreground samples. The planner mountain backdrop and lower sunset banner use the closest supplied photographs. Typography, line wrapping, overlay strength and some image crops remain visibly different. Several source tiles are about 623px wide, which limits large-screen detail.
- Demo notices, flexible dates, generated receipt IDs, draft policy text and unavailable contact channels produce intentional differences. The mockups' example contact details were not treated as approved business data.

## Interaction fixtures

The capture runner uses tour filters to produce empty and single-match results, delays the catalogue request for the skeleton, and intercepts failed catalogue and enquiry requests with HTTP 503. It enters malformed email data for validation and expands the complete Hills to Coast itinerary. The confirmation screen requires a successful local write. The separate journey runner checks unchanged retry IDs, request totals and removal of the completed plan from session storage.

## Performance evidence

Lighthouse 13.9.0, simulated mobile, local production homepage. All four categories scored 100. First contentful paint was 0.91s, largest contentful paint 1.36s, cumulative layout shift 0.0012 and total blocking time 56ms rounded. Suggested savings included 49 KiB of unused script and 40 KiB of image delivery. Recheck on the deployed origin with production services and cache settings.

Chrome Event Timing on a 390px touch-emulated viewport recorded 13 scripted interactions. The largest observed interaction duration was 48ms on home, 80ms on the tour detail and 32ms on the travel style step. These samples are local indicators only. Field INP at the 75th percentile requires real visitor data.

## Reproduction

Follow the [demo setup](../README.md). Run `npm run performance:verify` then start the demo production server on 127.0.0.1 port 3489. Use `npm run qa:journey` and `npm run qa:visual` in a second terminal with Chrome installed and the reference PNGs present. The visual run replaces only generated evidence. Separate metadata, anchor, service handoff, Event Timing and Lighthouse checks were additional release checks.
