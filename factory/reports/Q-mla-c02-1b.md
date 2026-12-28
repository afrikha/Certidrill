# Q-mla-c02-1b: QUESTIONS MLA-C02, objectives 1.1.7, 1.1.8, 1.1.9, 1.2.1, 1.2.2, 1.2.3 (English only, 2026-12-28)

## Result
- 48 files `mlac02-1b-*` in `content/mla-c02/questions/data/`: 8 per objective, 40 single and 8 multi; difficulty 13 easy, 24 medium, 11 hard. Correct options of the single questions: a 10, b 9, c 10, d 11.
- `CERT=mla-c02 npx tsx factory/validate.ts --prefix mlac02-1b-`: 0 problem(s).

## Sources
- AWS documentation pages only, read with `curl` as Markdown copies on 2026-12-28. Every reference URL answers 200, and each title is the H1 of the page. No site refused access; some guessed addresses returned 404 and were not used. No practice assessment, sample question or third-party question site opened.

## AWS pages that disagree: no answer depends on them
- Hybrid search in S3 Vectors (native in the overview, reason to export in the OpenSearch page): `s3v-infrequent-corpus` and `aoss-high-query-rate` rest on query rate, aggregations and cost.
- Maximum dimensions of `knn_vector`, augmented manifests in File mode, metadata limits of S3 Vectors: not used.
- Not tested either: `CLASSIC` and `ENHANCED` index modes of S3 Vectors, cross-account sharing with AWS RAM (out of scope).

## Not stated word for word on a page read today (general knowledge)
- `firehose-dropped-records`: the page says that a mismatch of `recordId` is a transformation failure; that a record *missing* from the response is also one is deduced from it.
- `flink-event-time`: the AWS page defines event, processing and ingestion time and links to Apache Flink for watermarks. The role of watermarks is general Flink knowledge.
- `flink-stream-join`: joining two streams with a large state is general Flink knowledge; the AWS pages cover multi-stream operators and checkpoints.
- `glue-flex-pushdown`: "costs less than the standard class" is not on the page cited (it describes the billing); prices not checked.
- `firehose-csv-to-parquet`, option b (Parquet files joined into one object are not valid), `lambda-tumbling-window`, option b (global variables), `pgvector-beside-orders`, option d (`pg_trgm`), and `fs-standard-v2-update`, option c (`PutRecord` with two features doesn't preserve the others).
- `textract-multipage-async`: the limit of one page for synchronous calls is on the quota page read today.

## Limits that can move
- S3 Vectors: 1,000 write requests and 2,500 vectors per second per index, 500 vectors per `PutVectors`, 2 billion vectors per index. Feature Store: 25 records per `BatchWriteRecord`, 15 minutes for the offline store. Custom language model: 2 GB. Lambda tumbling window: 1 MB of state per shard. k-NN: 50 % of the RAM left by the heap.

## Doubts and deviations
- `Standard_V2`, `UpdateRecord` and `BatchWriteRecord` are recent Feature Store features and may be absent from the exam at its opening.
- `fs-datawrangler-export`: AWS still describes running the exported notebook in Studio Classic on one page; the question names no environment.
- Data Wrangler is taught as part of SageMaker Canvas in the course; the stems say "Amazon SageMaker Data Wrangler", as in the exam guide.
- Close to questions of other batches in the same domain (other scenario, same service): `datasync-nfs-images` and `mlac02-1a-efs-nightly-copy`; `dw-target-leakage` and `mlac02-1c-dq-insights-target-leakage` / `mlac02-1d-clean-insights-report` (analysis to choose here, action to take there). A first version of the Flink question repeated `mlac02-1a-late-events-sliding-window` and was replaced by a stream join.
