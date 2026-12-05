# QZ-saa-c03-33-database-selection — report

File: `content/saa-c03/quizzes/33-database-selection.yaml` (10 questions, 8 single + 2 multi at positions 7 and 9). Check: `npx tsx factory/check-quiz.ts saa-c03 33-database-selection` → 0 problem(s), 0 warning(s).

Coverage: 3.3.8 (Q1), 3.3.4 (Q2, Q6), 3.3.11 (Q3, Q10), 3.3.3 (Q4, Q9), 3.3.12 (Q5), 3.3.6 (Q7), 3.3.10 (Q8). Mock-exam questions of these objectives were read first; the quiz tests other decisions (WCU instead of RCU, eventually consistent reads to halve RCUs, Oracle BYOL vs License Included, MemoryDB as primary, I/O-Optimized, Aurora read replica migration path, Multi-AZ DB cluster, write-bound writer, Babelfish).

## Facts verified (pages fetched 2026-12-05)
- Aurora storage: I/O-Optimized cheaper when I/O ≥ 25 % of Aurora spend; Standard → I/O-Optimized once per 30 days, back at any time; cluster volume up to 256 TiB on specific versions.
- Aurora read replica migration from RDS for MySQL: one Aurora read replica per source; not possible if the source already has a cross-Region read replica; cutover = stop writes, lag 0, promote; no migration to Aurora MySQL 3.05+ from RDS for MySQL 8.0.11/8.0.13/8.0.15 (Q7 uses 8.0.36).
- Multi-AZ DB cluster: 1 writer + 2 readable readers in 3 AZs, semisynchronous, typically lower write latency than Multi-AZ DB instance.
- RDS for Oracle licensing: License Included only for SE2; BYOL for EE and SE2.
- Babelfish (Aurora PostgreSQL): TDS, T-SQL, few code changes, no driver change.
- MemoryDB, DocumentDB, DynamoDB RCU/WCU definitions and rounding.

## Doubts / not verified on a fetched page
- Q10: that Babelfish exists only for Aurora PostgreSQL (the fetched page is Aurora-specific but does not say "only"); the quiz does not offer an RDS for PostgreSQL + Babelfish distractor for that reason.
- Q4 distractor d: "an LSI can only be created with the table" comes from the chapter, not from a fetched page.
- Q9: Provisioned IOPS (io2) as the fix for a write-IOPS-bound RDS instance is chapter knowledge; the reference page covers the read-replica side only.

## Chapter remarks (not edited)
- `33-database-selection.en.md` table "In-memory durable → MemoryDB": the ElastiCache engine comparison page (fetched) now says durability is available with cluster mode enabled on **Valkey 9.0 and later**. The chapter (and chapter 34's "ElastiCache vs MemoryDB" line) could mention it; Q5 avoids an ElastiCache for Valkey distractor because of this.
- RDS for Oracle line "BYOL or License Included" could add "License Included: SE2 only".
- The Multi-AZ DB cluster page does not give a failover time figure; the chapter gives none either (fine).
