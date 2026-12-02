# Q-gcp-adp-1b — QUESTIONS gcp-adp, ingestion 1.1.4 / 1.2.1 / 1.2.2 (2026-12-01)

## Result
- 57 files in `content/gcp-adp/questions/ingestion/`, prefix `gcpadp-1b-` (`clean-*` = 1.1.4, `fmt-*` = 1.2.1, `ext-*` = 1.2.2), 19 per objective.
- Types: single 46, multi 11 (4 / 3 / 4). Difficulty: 18 easy, 27 medium, 12 hard (32 / 47 / 21 %). Single answers spread a 10, b 12, c 13, d 11.
- `CERT=gcp-adp npx tsx factory/validate.ts --prefix gcpadp-1b-`: 0 problem(s). `npm run content:validate -- --cert gcp-adp --prefix gcpadp-1b-`: 0 problem(s), 0 warning(s).
- No gcp-adp question or course chapter existed when the batch was written, so there was nothing to deduplicate against. Sibling batches 1a (1.1.2 transfer tools) and 1d (1.2.6 loading) may overlap: 1.2.2 avoids Storage Transfer Service / Transfer Appliance as correct answers, and only `ext-dts-amazon-s3` touches the same ground (S3 into BigQuery tables with DTS, not into Cloud Storage).

## Sources (all fetched with WebFetch on docs.cloud.google.com)
BigQuery loading pages (Avro, CSV, JSON, Parquet, ORC, Firestore exports, introduction, schema auto-detection, Hive partitioning), export page, DTS introduction and MySQL connector, federated queries, query syntax (QUALIFY, EXCEPT/REPLACE), conversion functions, string functions, conditional expressions, function calls (SAFE.), DML page (title only), Pub/Sub BigQuery subscriptions and exactly-once delivery, Dataflow overview and Pub/Sub to BigQuery template, Database Migration Service overview, Datastream overview and MySQL source configuration, Cloud Data Fusion overview, Wrangler overview, fill null/empty, send to error, Replication overview, Cloud SQL for MySQL CSV export.

## Doubts
- **DTS MySQL connector stage** (`ext-dts-mysql-no-binlog`, correct answer): the DTS introduction lists MySQL without a Preview label and the MySQL page labels only incremental ingestion as Preview; the question uses a full transfer. No explicit "GA" wording was found.
- **`SAFE.PARSE_DATE`** (`clean-safe-functions-multi`): the function-call page says `SAFE.` works for most scalar functions including DATE functions, but doesn't name `PARSE_DATE` explicitly.
- **MERGE semantics** (`clean-merge-upsert`): the DML page body was truncated in WebFetch; the WHEN MATCHED / WHEN NOT MATCHED behavior is standard but wasn't re-read on the page.
- **BigQuery subscription = export subscription** (`clean-exactly-once-dataflow`): the exactly-once page says push and export subscriptions don't support exactly-once delivery without naming BigQuery subscriptions; the BigQuery subscriptions page calls them export-type and at-least-once, which supports the answer.
- **Datastream binlog** (`ext-dts-mysql-no-binlog`): the Datastream configuration page requires "row-based binary logging"; the exact variables are on deployment-specific pages not read.
- **BigQuery data preparation** (Gemini-assisted cleaning) wasn't used as a correct answer: its overview page states no launch stage for the feature as a whole.
- **Avro is row-oriented** (`fmt-columnar-parquet` explanation): general Avro knowledge; the BigQuery pages describe Parquet and ORC as column-oriented but don't characterize Avro's layout.
- Avro GZIP: the export page says Avro exports don't support GZIP; the load page lists Snappy, DEFLATE and ZSTD as Avro codecs. Both are used as distractors (`fmt-export-nested-gzip-multi`, `fmt-gzip-facts-multi`).
