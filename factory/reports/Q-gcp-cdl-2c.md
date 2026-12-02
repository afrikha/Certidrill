# Q-gcp-cdl-2c — report

32 questions in `content/gcp-cdl/questions/data/`, prefix `gcpcdl-2c-` (2.3.1 to 2.3.4: 8 each), EN + FR.
Types: single 26, multi 6. Difficulty: 13 easy / 14 medium / 5 hard.
Check: `CERT=gcp-cdl npx tsx factory/validate.ts --prefix gcpcdl-2c-` → 0 problem(s); `npm run content:validate -- --cert gcp-cdl --prefix gcpcdl-2c-` → 0 problem(s), 0 warning(s).

## Doubts and deviations

- **Fetch quota.** The hourly WebFetch limit was reached early (shared quota), and docs.cloud.google.com is not reachable from the shell. The pages listed in the references were all fetched, but a few were not available: Looker caching (`/looker/docs/caching`), scheduling dashboards, embedding (old URL). Facts outside the fetched pages come from the reviewed course chapter `23-analytics`.
- **Conversational Analytics in Looker** (gcpcdl-2c-looker-conversational): the overview page does not label the core feature Preview (only sub-features such as agentic workflows and response review are Preview), but it does not say "GA" either. Recheck its launch stage before publishing.
- **Looker caching** (gcpcdl-2c-bq-looker-realtime, gcpcdl-2c-bq-looker-fresh-source): written as "Looker queries the BigQuery tables themselves, so dashboards *can* show orders soon after they arrive", without saying that every view queries the database, because Looker caches query results according to the model's caching policy (not verified).
- **Data Studio** (gcpcdl-2c-looker-vs-data-studio): the name "Data Studio (formerly Looker Studio)" was confirmed by the Looker documentation landing page (Data Studio, Data Studio Pro) and the search result for Google's blog post "Looker Studio is Data Studio". The question does not claim that Data Studio is free.
- **BigQuery subscription vs Dataflow** (gcpcdl-2c-dataflow-vs-bq-subscription): the Pub/Sub page allows Single Message Transforms for lightweight per-message changes; the scenario requires deduplication, joins and per-minute aggregation, which the page assigns to Dataflow. The page does not mention joins explicitly.
- **Reference titles** for "Using the Looker Scheduler to deliver content" and "Looker embed solution overview": WebFetch returned the H1 only; the ` | Google Cloud Documentation` suffix follows the pattern of the other Looker pages whose title contains "Looker". Check them.
- **French terms** not in a GCP glossary (none exists for gcp-cdl): « éditeurs » / « abonnés » / « sujet » / « abonnement » for Pub/Sub, « AlloyDB pour PostgreSQL », « Connected Sheets pour Looker », « analyses intégrées », « planificateur de Looker », « affinement LookML », « vignette » (dashboard tile), « filtres d'accès », « autorisations d'accès » (access grants). Taken from Google Cloud FR usage as remembered, not verified on the FR pages.
