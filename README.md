# Seren Isle Tours

Private Sri Lanka tour discovery, travel guides and a configurable holiday planner. Start with the [reference map](docs/UI_REFERENCE_MAP.md), [architecture](docs/FRONTEND_ARCHITECTURE.md) or [verification report](docs/VISUAL_QA_REPORT.md).

## Local preview

Use Node 24 and npm. In a clean checkout, set `DEMO_MODE=1` locally and leave `DATABASE_URL` and `VERCEL` unset. Keep local credentials private. Run `npm ci` and `npm run dev`, then open [localhost](http://localhost:3000). Use npm.cmd in PowerShell if needed.

Edit `lib/journeys.ts` and `lib/details.ts` for catalogue and itinerary data. Review the [photo inventory](docs/ASSET_INVENTORY.md) before running `npm run photos` to regenerate the individual WebPs from the supplied source files. Preserve the original PNGs. Exclude the design and composite directories from any public release package if they are for internal use.

## Enquiries

Use synthetic data only for local testing. Demo mode writes to a local SQLite file and sends no email. The contact form, planner and service links share the enquiry endpoint. The local inbox utility is for authorized use only. Keep sample and production data separate.

Submission shows pending feedback and requires a database receipt for success. An unchanged retry in the same form reuses the UUID. Reloading or changing fields starts a new request. Service details regenerate after 900 seconds on traffic.

## Operator setup

Set `SITE_URL` before building for a public domain. Supply the approved public `OPERATOR_EMAIL`, `OPERATOR_WHATSAPP` including country code, and full profile URLs in `OPERATOR_INSTAGRAM` and `OPERATOR_FACEBOOK`. Missing details fall back to internal planning or contact links, or are omitted. Verify sample content, rights, privacy and terms before public use. Ensure authorized staff can monitor stored enquiries. The frontend includes no staffed inbox or automated notification service.

## Vercel deployment

1. Create a separate Neon Postgres database for this business and run schema.sql in the SQL editor before building. Give the app a restricted connection with SELECT on services and SELECT and INSERT on enquiries. Use a sanitized database branch for previews.
2. Create an Upstash Redis database near the Neon primary. Import the generated app repository into Vercel. Choose the Next.js preset and Node 24. Configure the function region close to Neon.
3. Provide SITE_URL, DATABASE_URL, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN and CACHE_NAMESPACE. Use a distinct namespace per environment. Omit DEMO_MODE and keep secrets server-side. Without DATABASE_URL, public service pages use the built-in catalogue. Live enquiry submissions require both Neon and Upstash.
4. Ensure Vercel system environment variables are available. The rate limiter uses the forwarded client IP on Vercel. A custom reverse proxy needs separate trusted IP configuration. Live submissions fail closed when Redis is unavailable. Monitor failures and test retries, invalid payloads and the ten-attempts-per-minute IP limit in staging.
5. Test on a protected preview with sample data. Confirm the enquiry appears in Neon and verify relevant cache behavior. Configure backups, retention, privacy requirements and alerts before accepting real enquiries. Enable Speed Insights if appropriate.

## Quality checks

Stop the development server first. Use an isolated demo directory without production connections. Tests create example records.

```sh
npm run lint
npm run check
npm run performance:audit
npm run performance:verify
npm run budget
npm test
npm start -- -H 127.0.0.1 -p 3489
```

With Chrome installed and the production demo running, use another terminal to run `npm run qa:journey` and `npm run qa:visual`. The visual check requires the approved PNGs in `public/Seren-Isle-Desktop-UI` and writes evidence under `docs/screenshots`. The public repository excludes design originals, photo source sheets and generated screenshots. Restore the approved files locally before running visual comparison or regenerating crops.

The script budget estimates gzipped external script tags from production HTML. It excludes media, inline data and runtime third parties. Check mobile and desktop performance over slow connections after deploying the actual site. Target p75 LCP at most 2.5 seconds, INP at most 200 ms and CLS at most 0.1. No specific worldwide latency is guaranteed.
