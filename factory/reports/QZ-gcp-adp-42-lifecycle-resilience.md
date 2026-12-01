# QZ-gcp-adp-42-lifecycle-resilience — report

File: `content/gcp-adp/quizzes/42-lifecycle-resilience.yaml` (10 questions, 8 single / 2 multi; objectives 4.2.1 ×2, 4.2.2 ×2, 4.2.3 ×1, 4.3.1 ×2, 4.3.2 ×2, 4.3.3 ×1). Check: 0 problem(s), 0 warning(s).

## Verified on the official docs (2026-12-01)
- Minimum durations Nearline 30 / Coldline 90 / Archive 365 days.
- Regions: lowest storage price, no replication charges; turbo replication RPO 15 min, dual-regions only; default replication 99.9 % in 1 h, 100 % in 12 h.
- Lifecycle `matchesSuffix` exact, case-sensitive, no wildcards; `SetStorageClass` and `matchesStorageClass` not allowed with Autoclass.
- Autoclass: default terminal Nearline, optional Archive; 30/90/365 days; read → Standard; no retrieval/early-deletion fees; <128 KiB stays Standard.
- Soft delete: default 7 days, 3–90, 0 disables; soft-deleted data billed; deleted buckets restorable.
- Cloud SQL on-demand backups "remain indefinitely" (until deleted or instance deleted).
- Read replicas: offload reads, asynchronous, no automatic failover, cross-region replica promoted for regional DR.
- BigQuery long-term storage: each partition evaluated separately; dataset defaults: when both set, default partition expiration overrides default table expiration for new partitioned tables; changing defaults doesn't affect existing tables.

## Chapter / bank issues
- Chapter says long-term storage is "about 50 % cheaper". The BigQuery pricing page says "approximately 50%", but its own rate table shows ~50 % for physical storage and only ~30 % for logical storage. Worth a nuance.
- Chapter: "Delete is allowed with Autoclass" is implied (only SetStorageClass/matchesStorageClass are restricted on the lifecycle and Autoclass pages); not stated explicitly.

## Doubts
- Q8 option c (soft delete also retains overwritten objects): consistent with the soft delete overview as fetched, but the fetched summary was indirect.
- Cloud SQL backups overview does not state the default count of retained automated backups (chapter: 7); not used in the quiz.
