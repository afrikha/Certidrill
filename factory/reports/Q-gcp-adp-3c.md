# Q-gcp-adp-3c — QUESTIONS gcp-adp, orchestration 3.2.4 / 3.2.5 / 3.2.6 (2026-12-01)

## Result
- 36 files in `content/gcp-adp/questions/orchestration/`, prefix `gcpadp-3c-` (`orch-*` = 3.2.4 ×12, `psbq-*` = 3.2.5 ×12, `evt-*` = 3.2.6 ×12).
- Types: single 29, multi 7 (one "Choose three." with 6 options). Difficulty: 11 easy, 18 medium, 7 hard. Single answers: a 7, b 7, c 8, d 7.
- `CERT=gcp-adp npx tsx factory/validate.ts --prefix gcpadp-3c-`: 0 problem(s). `npm run content:validate -- --cert gcp-adp --prefix gcpadp-3c-`: 0 problem(s), 0 warning(s).
- No scoring NOTE (multi is all_or_nothing in the blueprint).
- Deduplication: existing stems already test "BigQuery subscription with Avro topic schema, least overhead" (`1a-el-pubsub-bq-subscription`) and "window aggregates need Dataflow" (`1a-etl-streaming-window-aggregates`); this batch tests other decisions (table schema, drop unknown fields, dead-letter, roles, metadata, `data` column, CDC, at-least-once vs Dataflow template, custom service account). 3a/3b were being written in parallel and were not visible; 3.2.1 overlap is limited to `orch-nightly-merge-scheduled-query` and `orch-scheduled-query-fits-multi` (tool choice, not scheduled query settings).

## Sources (WebFetch, docs.cloud.google.com)
BigQuery subscriptions; Create BigQuery subscriptions; Cloud Storage subscriptions; SMT overview; Choose Workflows or Managed Airflow; Workflows overview; Managed Service for Apache Spark Workflow Templates overview; Dataform Schedule runs; Scheduling queries; About Cloud Scheduler; Managed Airflow overview; Trigger Managed Airflow DAGs with Cloud Run functions; Eventarc overview; Eventarc Cloud Storage quickstart (gcloud); Route audit log events to Workflows / to Cloud Run; Roles and permissions for Workflows targets; Event providers and destinations; Google event types supported by Eventarc.

## Doubts
- **Reference titles without suffix**: the Spark Workflow Templates overview, "Roles and permissions for Workflows targets", "Google event types supported by Eventarc" and the Airflow trigger page were returned without the "| Product | Google Cloud Documentation" suffix; used as returned.
- **Workflows waiting for a Dataflow job** (`orch-wait-dataflow-then-sql`): the comparison page says Workflows supports waiting for long-running Google Cloud operations; the Dataflow connector page was too large to confirm the exact launch/wait method, so no method name is written.
- **Dataflow direct events to Workflows** (`evt-dataflow-done-dataform`): the event type string is confirmed; the Workflows destination for Dataflow events is confirmed only by the "Dataflow events" entry under Workflows in the providers page navigation.
- **Trigger creation failing on the Pub/Sub Publisher role** (`evt-storage-agent-publisher`) and **trigger in `global` refused for a regional bucket** (`evt-bucket-trigger-location`): the role and the same-location rule are documented; the exact moment/error message of the failure is from general knowledge.
- **`archived` event meaning** (`evt-storage-finalized-type`, distractor): the type string is confirmed; "live version becomes noncurrent" is from Cloud Storage notification semantics, not re-fetched.
- **Pub/Sub SMTs**: launch stage not stated on the fetched page, so SMTs are not used in any option.
- **Eventarc Standard dead-letter** (`evt-delivery-idempotent-multi`): the overview says Standard supports dead-letter queues through a Pub/Sub dead-letter topic; wording "on the Pub/Sub subscription that the trigger uses" is an inference about where it is set.
- Data Access audit log enablement for BigQuery triggers was not verified and is not tested.
