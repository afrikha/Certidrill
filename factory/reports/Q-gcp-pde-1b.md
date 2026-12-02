# Q-gcp-pde-1b — GCP-PDE questions, domain design (1.1.7, 1.2.1–1.2.5)

42 files in `content/gcp-pde/questions/design/gcppde-1b-*.yaml`, English only, `status: draft`.
- 7 per objective (1.1.7, 1.2.1, 1.2.2, 1.2.3, 1.2.4, 1.2.5).
- Types: single 34, multi 8 ("Choose two.", 5 options, no scoring NOTE because multi is all or nothing).
- Difficulty: 8 easy / 21 medium / 13 hard (19 / 50 / 31 %).
- Single-answer positions: a 7, b 9, c 10, d 8.
- Checks: `CERT=gcp-pde npx tsx factory/validate.ts --prefix gcppde-1b-` → 42 files, 0 problem(s); `npm run content:validate -- --cert gcp-pde --prefix gcppde-1b-` → 0 problem(s), 0 warning(s).
- No other gcp-pde question existed when the batch was written, so there were no stems to check for overlap. Batch 1a (objectives 1.1.1–1.1.6) may overlap on environments (1.1.6/1.1.7) and should be compared.

## Sources fetched (2026-11-30/12-01)
Dataform release configurations and assertions; BigQuery managed disaster recovery, time travel and fail-safe, multi-statement transactions, Gemini SQL generation, conversion functions; Pub/Sub seek, schemas, monitoring; Bigtable replication; Knowledge Catalog auto data quality; Dataflow Cloud Monitoring, best practices, stopping a pipeline, develop and test; Workflows vs Managed Airflow; Managed Airflow overview and DAG CI/CD from GitHub; Cloud Data Fusion overview; Cloud Storage availability and durability; Spanner TrueTime; Cloud SQL for PostgreSQL HA; Firestore data contention.

## Doubts
- **Facts not on a fetched page** (from the course or general knowledge, believed correct): the QUALIFY clause (the query syntax page could not be read past its navigation; options use `WHERE TRUE QUALIFY …`, valid either way); `bq load --max_bad_records` (val-ingestion-checks); BigQuery primary and foreign keys not enforced (val-dataform-builtin, val-dataform-manual); Bigtable atomicity per row only; Firestore scaling horizontally (its page states serializable transactions, not the term ACID); subscription-level retention limits (3 days used, within limits).
- **Weak references**: some questions cite the closest fetched page rather than a page dedicated to the point: prep-dataform-sql (Dataform compilations page), orch-idempotent-rerun (Workflows vs Airflow page; WRITE_TRUNCATE on a partition decorator is not on it), acid-bigtable-iot (Bigtable replication page).
- **Reference titles**: built as "<H1> | <product> | Google Cloud Documentation" from what WebFetch returned; three pages returned no product segment (Dataflow pages, Spanner TrueTime, Workflows choose page) and one returned the H1 only ("Test, synchronize, and deploy your DAGs from GitHub"), used as returned.
- **Pub/Sub metrics**: the monitoring page recommends the `_by_region` backlog metrics over the global `oldest_unacked_message_age` / `num_undelivered_messages`; mon-pubsub-oldest-age tests that. The course chapter 12 lists the global names; consider updating it.
- **Gemini in BigQuery**: prep-gemini-descriptions relies only on non-Preview behaviour (column descriptions improve output; review generated SQL). The page gives no stage label for the SQL generation tool itself.
- **Dataform assertion behaviour on downstream actions** (whether dependents are blocked) was not stated on the fetched page and is not tested.
