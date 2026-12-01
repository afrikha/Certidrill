# QZ-gcp-pde-22-building-pipelines

File: `content/gcp-pde/quizzes/22-building-pipelines.yaml` (10 questions, 8 single + 2 multi, English only). Check: `npx tsx factory/check-quiz.ts gcp-pde 22-building-pipelines` → 0 problem(s), 0 warning(s).

## Coverage
2.2.4 (q1, q10), 2.2.2 (q2), 2.2.1 (q3), 2.2.7 (q4), 2.2.5 (q5), 2.2.8 (q6, q8), 2.2.6 (q7), 2.2.3 (q9). Decisions chosen to avoid the bank (it already has SAFE_CAST, DMS, Data Fusion visual design, CoGroupByKey join, ML.PROCESS_DOCUMENT, dead-letter DoFn outputs, partition WRITE_TRUNCATE reruns under other objectives).

## Verified on fetched pages (2026-12-01)
- Pub/Sub Lite: closed to new customers since 2024-09-24, turned down 2027-01-31; migrate to Pub/Sub or Managed Service for Apache Kafka.
- Managed Kafka Connect connectors: MirrorMaker 2.0 source/checkpoint/heartbeat, BigQuery Sink, Cloud Storage Sink, Pub/Sub Source/Sink (no launch stage stated on the page).
- Dataflow ML: RunInference has built-in support for a remotely deployed Agent Platform (previously Vertex AI) endpoint.
- Pricing: batch loading free (shared `default-pipeline` slot pool); Storage Write API first 2 TiB/month free; BigQuery DTS Cloud Storage connector "No charge".
- Append loads: ALLOW_FIELD_ADDITION and ALLOW_FIELD_RELAXATION; Parquet/Avro/ORC infer added and relaxed columns.
- REGEXP_REPLACE replaces all matches (function list); SAFE_CAST returns NULL on error.

## Unverified or taken from the chapter / Beam knowledge
- q10 (accumulating vs discarding panes) and q1 option d (allowed lateness zero by default): not on any Google page fetched (streaming-pipelines and beam-programming-model don't describe accumulation modes or the lateness default); stated by the chapter and the Beam model. Reference is the Dataflow streaming page.
- q5 (filter/project before GroupByKey to cut shuffle): general Beam guidance; the fetched best-practices page doesn't state it explicitly.
- q8 distractors: type change, NULLABLE→REQUIRED and NULLABLE→REPEATED not absorbable by a load job: from knowledge of BigQuery schema rules; the fetched part of "Modifying table schemas" covers only addition and relaxation.
- q6: Datastream doesn't take Kafka as a source; DTS/STS can't read Kafka (not re-fetched).
- Could not confirm on Google docs that MirrorMaker 2.0 on a Managed Kafka Connect cluster can replicate from a self-managed or on-premises Kafka cluster; that scenario was dropped.

## Chapter notes (not edited)
- Chapter 2.2.6 table lists `ML.GENERATE_EMBEDDING`; the bank (gcppde-2b-ai-embedding-permission) uses `AI.GENERATE_EMBEDDING`. Worth checking which name the current BigQuery docs present as primary.
- The chapter names the RunInference endpoint handler generically; the Dataflow ML page calls it the "Agent Platform (previously Vertex AI) model handler" without naming a class.
