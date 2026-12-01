# Q-gcp-cdl-4b — questions GCP-CDL, domain `modernization`, objectives 4.2.3, 4.2.4, 4.2.5, 4.3.1 (EN + FR)

Files: `content/gcp-cdl/questions/modernization/gcpcdl-4b-*.yaml`, 44 questions (11 per objective).
Types: single 35, multi 9 (5 options, choose 2, "(Choose two.)" / « (Choisissez deux réponses.) », no scoring NOTE because `blueprint.scoring.multi` is `all_or_nothing`).
Difficulty: 18 easy / 20 medium / 6 hard. Correct positions of singles: a 10, b 8, c 8, d 9. Multi pairs vary.
Check: `CERT=gcp-cdl npx tsx factory/validate.ts --prefix gcpcdl-4b-` → `44 files, 0 problem(s)`; `npm run content:validate -- --cert gcp-cdl --prefix gcpcdl-4b-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-01)

- GKE overview; GKE and Cloud Run; GKE Autopilot overview; Fleet management overview; GKE attached clusters documentation; GKE Enterprise release notes; Google Distributed Cloud (index page) and Google Distributed Cloud software only for bare metal overview.
- What is Cloud Run; Compare Cloud Run functions.
- AlloyDB Omni overview; Introduction to BigQuery Omni; About replication in Cloud SQL (MySQL); Configure Cloud SQL and the external server for replication (not cited); Looker product page (cloud.google.com/looker); Looker dialects and Looker docs index (not cited).
- Understanding APIs and API proxies (Apigee); What Is API Management?; Google Cloud APIs overview.
- Course chapters `42-infrastructure` and `41-migration-apis` (EN and FR): wording and French terms follow them.

## Doubts

1. **GKE Enterprise (4.2.5, `hyb-gke-enterprise-name`)**: the GKE Enterprise release notes page says that GKE is a single offering without editions or tiers and that the former GKE Enterprise features are now part of GKE. The September 2025 date comes from the anchors of the release-note links on that page, not from a sentence. The question states "September 2025".
2. **Regional clusters (`gke-regional-ha`)**: the GKE overview mentions highly available control planes and nodes in Autopilot and regional Standard clusters. That regional clusters span several zones, and that Autopilot clusters are regional, comes from general GKE knowledge. These points are not quoted on a fetched page.
3. **Committed use discounts (`gke-spot-pods`, distractor)**: the explanation says they need a one-year or three-year commitment, as the course chapter does. I did not open a GKE-specific CUD page.
4. **API definitions (4.3.1)**: `cloud.google.com/discover/what-is-an-api` returns 404. The definitions rely on the Apigee page (API = interface for one application to consume another's capabilities or data; a contract with predictable changes; facades hide the backend) and on "What Is API Management?" (APIs let two applications talk; public and private APIs). The API endpoint and API key wording in `api-endpoint` is general knowledge. The Google Cloud APIs page only mentions "JSON HTTP or gRPC endpoints".
5. **Looker "more than 60 SQL dialects" and in-database, no extracts**: these come from the Looker product page FAQ, which is marketing, not documentation. The Looker dialects page lists Snowflake, Redshift, Azure Synapse and others.
6. **French**:
   - Cloud SQL replica is translated as « instance répliquée Cloud SQL ».
   - Release channel is « canal de publication ».
   - Spot Pods is « pods Spot ».
   - Attached clusters is « clusters associés » (as in the chapter), and fleet is « parc ».
   - "Google Distributed Cloud (software only)" is kept in English as a product name.
   - None of these were checked against Google's French documentation.
7. **Overlap with existing questions**: the bank already holds `1b-alloydb-omni-anywhere`, `1b-bigquery-omni`, `2b-omni-cross-cloud`, `1b-gke-attached-clusters`, `1b-gdc-*` and `1c-serverless-products`. The 4b questions test other decisions:
   - Omni vs the managed service under a data-residency rule.
   - BigQuery Omni's cost benefit and how it works.
   - Which products run in the customer's data center (BigQuery Omni is the trap).
   - Cloud SQL replication from on premises.
   - Fleet across on premises and cloud.
   - The GKE Enterprise name.

   `api-shared-backend` replaced a partner-integration question that duplicated `4c-pub-distributor-stock`. An API-in-front-of-legacy question was dropped because of `4c-apg-legacy-mainframe`. `gke-self-managed-ops` and `hyb-alloydb-omni-residency` answer GKE and AlloyDB Omni, as earlier questions do, but on different requirements.
8. **Cloud Run worker pools and instances**: not used. Instances are Preview, and worker pools don't autoscale automatically.
