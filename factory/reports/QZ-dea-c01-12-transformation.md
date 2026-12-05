# QZ-dea-c01-12-transformation — report

File: `content/dea-c01/quizzes/12-transformation.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts dea-c01 12-transformation` → 0 problem(s), 0 warning(s).

Coverage: 1.2.9 (q1), 1.2.1 (q2), 1.2.6 (q3), 1.2.2 (q4), 1.2.8 (q5), 1.2.4 (q6), 1.2.7 (q7), 1.2.3 (q8), 1.2.5 (q9), 1.2.10 (q10). Positions 6–10: single, single, multi, single, multi. New decisions vs the mock questions of 1.2.x: semi-structured vs unstructured, GPU containers on EC2, Firehose CSV→JSON→Parquet, Spark JDBC fetchsize, Athena API flow, EMR Spot by node type, join skew salting, Glue join with type alignment, Fargate task for a multi-hour container, Bedrock batch inference + output validation.

## Verified (pages fetched 2026-12-05)
Redshift SUPER / semi-structured JSON; ECS GPU workloads on EC2 GPU container instances (g5 listed); Firehose conversion JSON only → Parquet/ORC with a Data Catalog schema, CSV through Lambda first, OpenX / Hive JSON SerDes; Glue OOM page (executor OOM with Spark JDBC fetch size 0, DynamicFrames fetch 1,000 rows; driver OOM and grouping); StartQueryExecution returns only QueryExecutionId, ClientRequestToken = idempotency; EMR Spot guidance by node type; skew symptoms and higher-cardinality/composite keys (prescriptive guidance); ApplyMapping tuples; Bedrock batch inference asynchronous, S3 in/out, not supported for provisioned models.

## Unverified / doubts
- q2: "Fargate provides no GPUs" (well known; the ECS GPU page documents only EC2 instances, the Fargate page fetched does not state it).
- q9: Fargate tasks have no maximum run time; Glue Python shell runs scripts, not container images (from knowledge; the fetched Fargate page gave no limits).
- q7: salting is in the chapter; the fetched prescriptive guidance supports composite/higher-cardinality keys and AQE skew join but does not name "salting".

## Chapter remarks (`12-transformation.en.md`)
- Lambda "maximum timeout of 30 minutes on the current Lambda quotas page": suspicious (the long-standing limit is 15 minutes); not re-fetched — please verify before publishing. The quiz avoids stating any timeout value.
- Fargate "up to 32 vCPU and 244 GB": not confirmed on the fetched page; please verify.
- Bedrock batch inference "50 % below on-demand pricing": not stated on the batch inference page nor in the Bedrock FAQ; only the pricing page (not a docs/FAQ host) may say so. The quiz does not rely on the discount.
- Troubleshooting table: the skew fix could mention Adaptive Query Execution skew join (on by default in Glue 4.0, to enable in Glue 3.0), which AWS prescriptive guidance recommends.
