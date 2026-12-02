# C-gcp-pde-2 — COURSE gcp-pde, chapters 21, 22, 23, 31 (2026-11-30)

## Output
- `content/gcp-pde/course/chapters/21-pipeline-planning.en.md` (2.1.1–2.1.4), `22-building-pipelines.en.md` (2.2.1–2.2.8), `23-deploying-pipelines.en.md` (2.3.1–2.3.2), `31-storage-selection.en.md` (3.1.1–3.1.4). English only.
- Prose words (code excluded): 1,747 / 2,233 / 1,324 / 1,729. Chapter 22 is slightly over 2,200 because it carries 8 objectives.
- `check-cert` and `content:validate`: 0 problems for these chapters.
- Fences used: bash, json, yaml, plus `sql` and `python` as allowed by the course.yaml header (deviation from BRIEF-GCP §7 recorded in A-gcp-pde.md).
- No question stems existed in `content/gcp-pde/questions/` (folder absent), so no overlap check was possible.

## Verified on docs.cloud.google.com (WebFetch, 2026-11-30)
- BigQuery generative AI overview: AI.GENERATE, AI.GENERATE_TEXT, AI.GENERATE_TABLE (remote model), AI.IF / AI.SCORE / AI.CLASSIFY / AI.AGG managed functions; "Gemini Enterprise Agent Platform" naming. No launch stage printed on the page.
- Dataflow Enrichment transform: BigTableEnrichmentHandler, BigQueryEnrichmentHandler, VertexAIFeatureStoreEnrichmentHandler; Python; client-side adaptive throttling.
- Dataflow streaming modes: exactly-once default; `streaming_mode_at_least_once`; `STORAGE_API_AT_LEAST_ONCE`; mode change requires a replacement job.
- Workflows vs Managed Airflow comparison (latency, billing, XCom 48 KB vs variables 512 KB, backfills).
- BigLake tables (delegated access, row/column security, read-only, metadata caching).
- BigQuery continuous queries: Enterprise/Enterprise Plus `CONTINUOUS` assignment, no on-demand; destinations; stateful operations (joins, aggregations, windowing) Preview.

## Doubts (from memory, not re-fetched; reviewer to confirm)
- Stage of AI.GENERATE / AI.GENERATE_TABLE / managed AI functions not printed on the page: course names them but makes no GA claim; question writers should not make them the correct answer without checking the stage.
- `ML.GENERATE_EMBEDDING` kept as the embedding function name (only seen in a sidebar title; a newer AI.* embedding function may exist).
- Pub/Sub Lite stated as deprecated (shutdown planned 2026); not re-fetched.
- Dataflow worker firewall ports TCP 12345–12346, Bigtable HDD guidance (above ~10 TB, latency-insensitive), BigQuery time travel 2–7 days + 7-day fail-safe, long-term storage after 90 days, Cloud Storage soft delete default 7 days: well-known values, not re-fetched.
- `gcloud composer environments storage dags import` and Airflow `Dataproc*Operator` names assumed unchanged after the Managed Airflow / Managed Service for Apache Spark renames.
- Infrastructure Manager mentioned as Terraform-based alternative to Deployment Manager (end of support 2026-03-31 per profile).
