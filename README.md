# Cash Out Operations Dashboard Builder
Standalone Netlify project; do not replace the live KPI Builder.
1. Extract the ZIP and commit the root files to a new private GitHub repository. Connect it to a new Netlify site. Publish directory `public`, functions `netlify/functions`, Node 20+.
2. Netlify environment variables: `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` (Cloudflare widget must authorize the new Netlify hostname). Optional `DAILY_PER_IP_LIMIT` (default 3), `DAILY_GLOBAL_LIMIT` (default 200). Redeploy after configuration. No OpenAI key needed; all generation is deterministic.
3. Test directly, then paste `kajabi-embed.html` into the restricted Kajabi lesson after replacing the placeholder URL. Adjust iframe height if needed; use the direct-link fallback if browser/Cloudflare embedding fails.

## Workbook
Six sheets: Executive, Initiatives, Team Canvas, Value Engines, Company Scorecard, Mission & Setup. 50 prepared rows per tracker. The company scorecard uses five periods, SUM/AVG/LAST aggregation, direction-aware targets, and manual owner/source fields. Average ratios are unweighted; enter a properly calculated monthly ratio as a single input if needed. All targets are user-entered, and suggested processes are explicitly templates. Archive monthly copies. Excel recalculates formulas on open. Blue cells are editable and gray cells calculated. Use exact unique names for accountability. Blank project progress is excluded from the mean.

## Security and limits
Turnstile server verification and Netlify Blobs best-effort IP/global limits are retained. These are not atomic hard quotas or membership authentication. Kajabi gates its lesson only; the Netlify URL remains public. Business inputs are processed transiently, not stored in Blobs. Avoid sensitive personal information. No AI or external document API. Workbook writer uses native Node ZIP/XML to avoid a separate spreadsheet dependency.

## Local checks
`npm test` runs the dependency-free builder tests. `npm install` and `npm run dev` are needed for the full Netlify endpoint. Test Acme Services, Services / agency, December 2026, revenue target 100000, two initiatives with 50% and 100% progress; expect 75% average progress and 50% completion. Set the completed initiative status to Completed. Live Netlify/Cloudflare/Kajabi and desktop Excel should be verified before member rollout.
