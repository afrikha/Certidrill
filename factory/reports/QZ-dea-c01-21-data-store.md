# QZ-dea-c01-21-data-store — notes

`content/dea-c01/quizzes/21-data-store.yaml`: 10 questions, `draft`, English only. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 2.1.8 (q1), 2.1.1 (q2, q8), 2.1.3 (q3, q6), 2.1.2 (q4), 2.1.6 (q5), 2.1.5 (q7), 2.1.4 (q9), 2.1.7 (q10). Positions 6–10: single x3, multi x2 (q8, q9).

## Decisions tested (kept apart from the mock exam)

The mock exam already covers most Redshift remote-access features (streaming ingestion, zero-ETL, federated queries, materialized views, UNLOAD + Spectrum), Redshift and RDS lock handling, Iceberg time travel, compaction, hidden partitioning, GDPR deletes, S3 Tables as managed Iceberg, and most HNSW/IVF tuning. The quiz tests: IVFFlat recognition, Lake Formation is not storage, Keyspaces for CQL applications, Redshift concurrency scaling for a morning peak, DynamoDB optimistic locking, S3 Vectors for a rarely queried Bedrock knowledge base, cross-account Redshift data sharing, DynamoDB capacity modes for steady vs intermittent tables, Transfer Family FTP (internal VPC endpoint, no service-managed users), and S3 Tables snapshot retention for 30 days of time travel.

## Verified on fetched pages (docs.aws.amazon.com, 2026-12-05)

- DocumentDB vector search: IVFFlat lists/probes, load data before building; HNSW needs no data first.
- Lake Formation governs S3 data and Data Catalog metadata.
- Keyspaces: serverless, Cassandra-compatible, same application code.
- Redshift concurrency scaling: per WLM queue (mode auto), charged only while running queries, RA3/RG.
- Redshift data sharing: live, no copy, cross-account, consumer compute isolation.
- DynamoDB capacity modes: provisioned for steady predictable workloads, billed whether used or not; on-demand pay-per-request.
- Transfer Family FTP: VPC-hosted endpoint with internal access only; identity providers = Directory Service or custom (Lambda, API Gateway); no service-managed option listed.
- S3 Tables maintenance: MinimumSnapshots 1, MaximumSnapshotAge 120 hours, configured per table; snapshot management fails (nothing expires) when the Iceberg properties `history.expire.max-snapshot-age-ms` or `history.expire.min-snapshots-to-keep` are set.
- S3 Vectors: cost-optimized, sub-second latency for infrequent queries, usable as a Bedrock knowledge base vector store.

## Not verified / doubts

- S3 Vectors: the page has no "preview" wording, but it does not say "generally available" either. I treated it as GA (it is presented as a standard S3 feature). Check before publishing q6.
- q5: the DynamoDB page documents conditional updates in general; the version-number pattern (optimistic locking) is an application of it, not shown on the page.
- q6 distractors: cost comparisons with OpenSearch, Aurora and MemoryDB are reasoning, not figures from a page.
- q7: federated queries limited to RDS/Aurora PostgreSQL and MySQL comes from the chapter (the chapter's table says "RDS or Aurora (PostgreSQL, MySQL)").
- q5 is tagged 2.1.6 although the objective names Redshift and RDS: the chapter's locks section covers DynamoDB optimistic locking, and the mock exam already has seven Redshift/RDS lock questions.

## Chapter remarks (not edited)

- Open table formats: worth adding that S3 Tables snapshot management stops working for a table when Iceberg retention properties are set (`history.expire.*`) or when tags or branches exist; time travel beyond 5 days needs a larger `MaximumSnapshotAge` on the table.
- Kinesis Data Streams lever (store-selection table): the KDS sizing page now lists three modes, On-demand Standard, **On-demand Advantage** (account-level commitment of 25 MiB/s ingest and retrieval, prices at least 60 % lower) and provisioned. The chapter mentions only on-demand and provisioned.
- Transfer Family: the chapter says FTP is only allowed on a VPC endpoint; it could add that FTP and FTPS servers cannot use service-managed users.
