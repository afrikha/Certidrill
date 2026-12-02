# C-gcp-pde-1 — COURSE gcp-pde, chapters 00, 11, 12, 13 (English only)

Files: `content/gcp-pde/course/chapters/00-getting-started.en.md`, `11-security-compliance.en.md`, `12-reliability-fidelity.en.md`, `13-portability-migrations.en.md`. All 17 assigned objectives covered (1.1.1–1.1.7, 1.2.1–1.2.5, 1.3.1–1.3.3, 1.4.1–1.4.2).

Checks: `npx tsx factory/check-cert.ts gcp-pde 00-getting-started 11-security-compliance 12-reliability-fidelity 13-portability-migrations` → course problems (your chapters): 0. `npm run content:validate -- --cert gcp-pde --course --chapters ...` → 0 problem(s). No question files exist yet in `content/gcp-pde/questions/` (nothing to grep).

## Pages fetched (2026-12-01)
- bigquery/docs/write-sql-gemini: SQL generation tool and "generate SQL from a comment" not labelled; SQL completion, fix and explain errors, convert comments to SQL, Gemini Cloud Assist generation are Preview; role `roles/cloudaicompanion.user`; English prompts only; column descriptions improve accuracy.
- bigquery/docs/transactions: snapshot isolation, 100 tables, 100,000 partition modifications, table-level lock, conflicting transactions abort, no DDL on permanent objects.
- datastream/docs/overview: sources MySQL, Oracle, PostgreSQL, AlloyDB, SQL Server, MongoDB, Spanner, Salesforce (others Preview); destinations BigQuery, Cloud Storage.
- bigquery/docs/dts-introduction: S3, Azure Blob, Cloud Storage, Redshift, Teradata, Snowflake, Oracle, MySQL, PostgreSQL, Hive Metastore; SQL Server Preview.
- bigquery/docs/column-data-masking-intro: masking rules and precedence order.
- dataform/docs/assertions, dataform/docs/release-configurations (workflow-settings page failed to load).
- transfer-appliance/docs/4.0/overview: TA40/TA300, one-week rule, 300 TB example, online mode.
- bigquery/docs/migration-intro: assessment, batch/interactive translator, translation API; data validation service and migration lineage Preview.
- dataplex/docs/data-profiling-overview: Knowledge Catalog profile statistics, lightweight mode Preview.
- Other facts reused from already-checked sibling chapters (gcp-adp 41/42, gcp-pcse 31/32, gcp-pca 32) and the A-gcp-pde report; gcloud flags checked with local `--help`.

## Doubts (not verified on a fetched page this run)
- Precedence when a user holds both Fine-Grained Reader and Masked Reader (not stated in the chapter; the fetched excerpt did not cover it).
- Edition requirements for dynamic data masking (left out).
- Dataflow job snapshots (12, DR table) and Managed Airflow environment snapshots: from memory, not refetched.
- `workflow_settings.yaml` field names `defaultLocation`, `defaultAssertionDataset`, `vars` (page fetch failed; `defaultProject`/`defaultDataset` confirmed via release-configurations page).
- Knowledge Catalog automatic metadata harvesting list (BigQuery, Cloud SQL, Spanner, Pub/Sub) and lineage scope: from memory.
- Networking figures kept generic (Cloud VPN "a few Gbps", Dedicated Interconnect 10 or 100 Gbps circuits); 1 TB at 100 Mbps ≈ 22 h is arithmetic, not a Google table.
- Gemini in BigQuery SQL generation: the base feature carries no stage label on the page; questions should not hinge on it being GA.
- Chapter 11 is long (about 2,900 raw words including tables and code); prose is within range but a reviewer may want to trim.
