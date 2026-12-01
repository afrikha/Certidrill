# C-gcp-pde-3 — COURSE gcp-pde chapters 32, 33, 41, 42 (2026-11-30)

Files: `content/gcp-pde/course/chapters/{32-data-warehouse,33-data-lake-platform,41-visualization-bi,42-ai-ml-data}.en.md` (English only). `check-cert.ts` and `content:validate`: 0 problem(s) for these chapters. Fences used: `sql`, `bash` (sql accepted per course.yaml header / A-gcp-pde report).

## Pages fetched (docs.cloud.google.com)
dataplex/docs/introduction, dataplex/docs/create-lake, dataplex/docs/data-products-overview, bigquery/docs/bi-engine-intro, bigquery/docs/column-data-masking-intro, bigquery/docs/vector-search-intro, bigquery ML AI.GENERATE_EMBEDDING reference, vertex-ai featurestore/latest/overview, bigquery/docs/materialized-views-intro, bigquery/docs/biglake-intro.

## Doubts / not verified
- **Knowledge Catalog lakes, zones and assets**: neither the intro nor the create-lake page mentions them any more (pages talk about data domains and data products). Their status (legacy?) is unknown, so the chapters do not use lakes/zones; federated governance is built on data domains/data products, aspects, glossaries. Launch stage of data products not stated on the page.
- **Cloud Storage discovery publishing tables to BigQuery** (33, lake-management): from memory, not re-verified this run.
- **AI.GENERATE_EMBEDDING launch stage** not visible in the fetched excerpt; ML.GENERATE_EMBEDDING still listed in the nav without a deprecation notice. Chapter names both. AI.EMBED, AI.SEARCH, autonomous embeddings not used (stages unknown; AI indexes are Preview).
- **Vector Search naming**: Feature Store page says "Vector Search"; A-gcp-pde report mentions "Agent Retrieval (formerly Vector Search 2.0)". Chapter says "Agent Platform Vector Search"; check the current name.
- **BI Engine and row-level security**: the current page lists row-level security among unsupported features; written as such (older docs said otherwise).
- **Materialized views**: refresh frequency defaults and per-table limits not on the fetched page, so omitted; "non-incremental MVs require max_staleness" from memory.
- **Partition count limit** deliberately not given as a number ("check the current quota"). Time travel 2–7 days default 7, fail-safe 7 days, long-term storage after 90 days, clustering up to 4 columns: from memory (stable facts).
- `bq mk --external_table_definition=FORMAT=URI@REGION.CONNECTION` syntax for BigLake tables and `gcloud dataproc batches submit pyspark --deps-bucket` from memory.
- RAG Engine: stage varies by region (per A-gcp-pde report); chapter says to check the stage, not presented as a default answer.
- 41-visualization-bi is 2,256 words by `wc` (code and tables included), slightly above the 2,200 guideline.
