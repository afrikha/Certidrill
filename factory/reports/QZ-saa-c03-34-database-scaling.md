# QZ-saa-c03-34-database-scaling — report

File: `content/saa-c03/quizzes/34-database-scaling.yaml` (10 questions, 8 single + 2 multi at positions 8 and 10). Check: `npx tsx factory/check-quiz.ts saa-c03 34-database-scaling` → 0 problem(s), 0 warning(s).

Coverage: 3.3.2 (Q1), 3.3.7 (Q2, Q10), 3.3.13 (Q3, Q6), 3.3.9 (Q4, Q8), 3.3.1 (Q5, Q9), 3.3.5 (Q7). Mock-exam questions read first; new decisions: Memcached when loss is acceptable, shared cluster volume, lazy loading for a sparse catalog, Oracle mounted vs read-only replica, Aurora write forwarding, DAX + ConsistentRead, RDS Proxy reader endpoint, manual promotion of a cross-Region replica, DynamoDB MRSC, read-after-write routing to the writer.

## Facts verified (pages fetched 2026-12-05)
- ElastiCache engine comparison (Memcached multithreaded, no replication/failover); caching strategies (lazy loading, write-through, TTL).
- Aurora replication (shared volume, lag usually < 100 ms, 15 replicas); write forwarding; RDS Proxy endpoints (default → writer, reader endpoints Aurora only, no DNS caching delay, up to 20 user-defined endpoints).
- RDS read replicas (async, Oracle mounted / Db2 standby replicas accept no connections, cascading support by engine, no autoscaling); promotion (replication stops, reboot, direct traffic to the promoted instance).
- DAX consistency (strongly consistent reads and TransactGetItems not cached; writes bypassing DAX not reflected).
- DynamoDB global tables: MRSC = exactly three Regions (3 replicas or 2 + witness), RPO 0, no TTL / transactions / LSI, mode fixed at creation.

## Doubts / not verified on a fetched page
- Q4: that an RDS for Oracle replica can be switched from mounted to read-only mode (correct answer). The fetched read-replica page confirms only that mounted replicas accept no user connections. Worth a check on the RDS for Oracle replica page.
- French: « permutation (switchover) » for Aurora global database switchover — not checked against AWS fr_fr; glossary has no entry.

## Chapter remarks (not edited)
- `34-database-scaling.en.md` states "Up to 15 read replicas", "automated backups must be enabled" and "a replica can itself be Multi-AZ": none of these is on the fetched read-replica or promotion pages (not contradicted either; likely on the creation page).
- MRSC: the chapter says "same account only"; the fetched page lists the three-Region rule (3 replicas, or 2 replicas + witness), unsupported TTL/transactions/LSI and the empty-table conversion rule, which the chapter omits. Worth adding "exactly three Regions".
- RDS Proxy: the chapter could add that reader endpoints work only for Aurora clusters (a reader endpoint on an RDS DB instance target fails).
- ElastiCache: Valkey 9.0+ durability with cluster mode enabled (see report 33).
