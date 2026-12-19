# Seren Isle photography review

Open the local gallery at [127.0.0.1:3491](http://127.0.0.1:3491/). If the review server has stopped, run `node docs/photography/serve-gallery.mjs` from the project root. This separate server opens only on loopback.

- [Photography requirements](IMAGE_REQUIREMENTS.md) explains scope, totals, crop briefs and reference coverage.
- [Placement inventory CSV](IMAGE_REQUIREMENTS.csv) contains individual page, section, crop and asset rows.
- [Search queries](IMAGE_SEARCH_QUERIES.md) contains terminology for each subject.
- [Shortlist data](IMAGE_CANDIDATES.json) records candidates, source evidence and recommended placements.
- [Licence register](PHOTOGRAPHY_LICENSE_REGISTER.md) records creator credits and licence terms.
- [Approval manifest](APPROVED_IMAGES.json) is the persistent record of review decisions.

Each requirement can have one approved candidate at a time. Reject applies to the selected candidate. Request alternative clears the current approval and saves the review note. The gallery save controls update the on-disk manifest. The download link exports the current state.

The approved frontend and existing image registry are unchanged. Only small preview files are used by the review gallery. Full-size downloads from the earlier replacement exploration are quarantined in the ignored QA workspace and excluded from the shortlist delivery and public website. Any future production download or conversion should use the completed approval manifest.

## Open briefs

The team photograph needs an authentic Seren Isle source. The garden wellness brief needs a location-verified photograph with permission covering the depicted Tangalle venue. The optional Sigiriya video links to playback on the original listing. No video file is needed by the current site.

The candidate list is a shortlist for visual review. Check crops in the gallery and source quality at the original listing before approval. Production sizes vary by use and are separate from the review thumbnail dimensions.
