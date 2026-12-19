# Responsive headers and tour maps

## Headers

Home, Tours, Destinations, Experiences, About and the Travel Guide feature use art-directed images at widths of 740px and below. Next Image generates responsive renditions for the applicable photograph. The mobile output is sized for phone screens, with the high-resolution originals kept in the local photography archive. No mobile files are upscaled.

The About header uses the historic Galle Fort waterfront and a more vertical lighthouse composition on phones. The old planning group image is excluded from the header and its share metadata. The homepage runs without numbered, arrow, pause or resume controls. It stays still when reduced motion is requested.

New source, author, licence, original dimensions and encoding details are recorded on the website’s photo credits page and in `lib/photo-credits.json`. The new material includes photographs from [Pexels](https://www.pexels.com/license/) and [Unsplash](https://unsplash.com/license).

## Route maps

Tour details display `public/UI/sri-lanka-base-map.svg` unchanged. Its coastline uses the [Natural Earth country geometry](https://github.com/datasets/geo-countries). The destination projection in `lib/route-map.ts` was calibrated against the exact source SVG. Galle and Mirissa use town locations near the fort and beach. Wildlife markers orient visitors to the Minneriya area and Yala’s Palatupana approach.

Numbered stops follow the typed itinerary order. The stroke follows intermediate waypoints to give a rough indication of the overland corridor. These paths are illustrative and do not provide routing or driving directions. The path draws on entry into the viewport and appears immediately when reduced motion is enabled. Linked destination names remain available beneath the map.
