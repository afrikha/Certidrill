# Q-gcp-pde-1c — GCP-PDE questions, domain design (1.3.1–1.3.3, 1.4.1–1.4.2)

32 files in `content/gcp-pde/questions/design/gcppde-1c-*.yaml`, English only, `status: draft`.
- Per objective: 1.3.1: 7, 1.3.2: 7, 1.3.3: 6, 1.4.1: 6, 1.4.2: 6.
- Types: single 26, multi 6 ("Choose two.", 5 options, no scoring NOTE because multi is scored all or nothing).
- Difficulty: 6 easy / 16 medium / 10 hard (19 / 50 / 31 %).
- Single-answer positions: a 6, b 6, c 7, d 7.
- Checks: `CERT=gcp-pde npx tsx factory/validate.ts --prefix gcppde-1c-` → 32 files, 0 problem(s); `npm run content:validate -- --cert gcp-pde --prefix gcppde-1c-` → 0 problem(s), 0 warning(s).
- Overlap check against batches 1a/1b: no earlier question on migration tools, Omni, Iceberg, lineage, glossary or aspects. Near topics handled with a different decision: 1b `val-data-profile` (which tool gives statistics) vs 1c `cat-profile-incremental` (incremental scope and cost); 1a `gov-dataset-zones` (dataset expiration and access by zone) vs 1c `cat-staging-merge` (validate in staging, then merge); 1a `pii-discovery-organization` (SDP discovery is the answer) is only a distractor here.

## Sources fetched (2026-12-01)
Transfer Appliance overview; Datastream overview; Database Migration Service overview; BigQuery Data Transfer Service introduction; Introduction to BigQuery migration; Storage Transfer Service overview; Manage transfer agents; Introduction to BigQuery Omni; Apache Iceberg managed tables; About metadata in Knowledge Catalog; About data lineage; Introduction to workload management; Introduction to loading data; What is Pub/Sub?; Cloud Storage connector (Managed Service for Apache Spark); About data profiling; Programming model for Apache Beam; BigQuery locations. The Hadoop migration Architecture Center pages now redirect to a marketing page (not used). The "Manage network bandwidth" STS page failed to load; the agent-pool bandwidth limit was checked with local `gcloud transfer agent-pools update --help`.

## Doubts
- **Reference titles** built as "<H1> | <product> | Google Cloud Documentation" from what WebFetch returned; the product segment is a guess for several pages (Transfer Appliance, Datastream, DMS, STS overview, Cloud Storage connector, Beam programming model, Knowledge Catalog metadata page).
- **Weak references** (closest fetched page, point not stated on it): `cat-staging-merge` (loading-data page; staging + MERGE pattern is general practice); `plan-pilot-waves`, `plan-current-state` and `tool-validation-cutover` (migration-intro page lists the tools but not the planning phases, pilot/waves, parallel run or count/aggregate validation; these come from the course chapter 13); `req-serverless-growth` (loading-data and Beam pages don't state Dataflow/BigQuery serverless billing in those words).
- **port-residency-aggregates**: that a BigQuery query can't combine datasets from two regions was not stated on the fetched part of the locations page (global queries exist in Preview). The explanation argues on residency (customer data would have to move), which holds either way. Cross-region copy of the KPI datasets relies on DTS "dataset copies" (listed on the DTS page).
- **port-omni-ctas**: relies on the Omni page's statements that cross-cloud CTAS filters before transfer (60 GB per transfer) and that cross-cloud joins transfer data per query; the 1 GB/day aggregate stays under the limit.
- **port-iceberg-shared**: Apache Iceberg managed tables (GA per the page, no Preview label seen in the fetched part) are used as the answer; the profile lists "BigQuery writes/DML to Iceberg tables" as Preview, which I read as the Lakehouse runtime catalog Iceberg tables, not managed tables. A reviewer should confirm.
- **req-workload-isolation / req-predictable-cost**: idle slot sharing between reservations and custom quota behaviour were not on the fetched workload-management page; the answers don't depend on them.
- **tool-dms-mysql**: the DMS overview doesn't use the word "promote"; the option says "promote the destination at cut-over", matching the DMS console term (from memory).
- **cat-lineage-gaps**: based on the lineage page (30-day retention; recurring DTS loads not tracked automatically; load jobs, DML query jobs and Dataform tracked).
