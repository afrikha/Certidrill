# Q-gcp-pdbe-1c — report

62 questions in `content/gcp-pdbe/questions/design/`, prefix `gcppdbe-1c-`. Breakdown: 1.4.1 = 13, 1.4.2 = 13, 1.4.3 = 12, 1.4.4 = 12, 1.4.5 = 12. Types: single 50, multi 12. Difficulty: 13 easy, 32 medium, 17 hard. Correct single answers: a 13 / b 13 / c 12 / d 12. Validator: `0 problem(s)`.

## Overlap with other batches

Batches 1a, 1b, 1d, 2a–2c, 3a and 3b were being written at the same time. After a first pass I compared my stems with theirs and replaced 24 questions that tested the same decision with the same answer:

- Spanner dual-region Germany (1a), managed autoscaler and edition choice (1a/2b), small processing units (1a), Data Boost for federated queries (1a/2a)
- Cloud SQL dev/test HA plus scheduled stop (2c), 3-year CUD per region (2c), extended support charges (2c), MySQL 5.7 to Enterprise Plus (1a), `gcloud sql export csv --query` (2c), MyISAM conversion (3b)
- Bigtable HDD for batch archives (1a), single-cluster routing for consistency (1a/2b)
- AlloyDB columnar engine for live dashboards (1a), AlloyDB Omni on site (1d), pgvector with SQL filters (1d)
- Oracle RAC on Exadata moving to Oracle Database@Google Cloud (3b)
- Cloud SQL CMEK on an existing instance, CMEK for a cross-region replica, Cloud EKM with Key Access Justifications, and VPC SC against SQL exports (all 1b); Spanner CMEK in place (1b)

Some overlaps remain, but each tests a different decision:
- `alloydb-replace-patroni` (self-managed vs managed) and 1a `alloydb-read-pool` (scaling reads) both have AlloyDB read pools in the answer.
- `bigtable-multirow-transfer` (Bigtable single-row atomicity) and 2b `spanner-horizontal-writes` both have Spanner as the answer.
- `access-approval-spanner` is the counterpart of 1b `access-transparency-db`: the answers are different.

Batches that were still in progress (for example 1d, 3b, 4x) may have added stems after my last check.

## Facts I couldn't fully confirm, and the choices I made

- **Firestore document size.** The quotas page gives 1 MiB for both Standard and Enterprise editions. However, the release notes for Firestore with MongoDB compatibility mention a "16 MiB document size increase" without giving its launch stage. `unstructured-video-metadata` says "limited to 1 MiB" only in a wrong-option explanation. The deciding argument (recordings of 200 MB to 5 GB) holds either way.
- **Cloud SQL storage shrink.** The page "About storage shrink" exists: it's available in all editions, needs downtime, and states no launch stage. The profile's classic trap "storage auto-increase cannot shrink" may be out of date. I avoided relying on "storage can't decrease".
- **Bigtable secondary indexes.** Bigtable now has asynchronous secondary indexes (continuous materialized views), so I dropped a planned "Bigtable has no secondary indexes" question. Other batches may contain the same outdated claim.
- **Memorystore for Valkey.** The docs don't state Redis OSS client compatibility, so the stems say the application uses a Valkey client. The docs also give no sub-millisecond figure, so I used "in-memory latency" instead.
- **Oracle Database@Google Cloud.** BYOL and drawing down Google Cloud commitments are stated only in Oracle's FAQ on oracle.com, not in the Google docs, so I didn't use them. Oracle's own pages now say "Oracle AI Database@Google Cloud", while the Google docs keep "Oracle Database@Google Cloud" (the name used here).
- **`local_infile`.** It's a supported Cloud SQL for MySQL flag, but the flags page shows no default. That is why `mysql-load-data-local` tells you to turn it on.
- **`india-dr-replica-residency`.** The question asks only about the DR copy. Default Cloud SQL backups go to a multi-region location, which could also matter for residency in India; that is tested separately by `cloudsql-backup-location-germany`.
- **`bare-metal-responsibilities`.** "Physical security of the facility is Google's" is inferred from the Bare Metal Solution planning page (Google provides the infrastructure); the page doesn't say it outright.
- **SQL Server BYOL on Compute Engine.** The Compute Engine Microsoft licensing page says SQL Server is "typically eligible" for License Mobility. It doesn't say whether sole tenancy is needed for SQL Server, so the question doesn't depend on that.
