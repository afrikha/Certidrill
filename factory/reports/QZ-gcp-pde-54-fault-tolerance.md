# QZ-gcp-pde-54-fault-tolerance

File: `content/gcp-pde/quizzes/54-fault-tolerance.yaml` (10 questions, English only; 8 single, 2 multi at positions 6 and 8, q8 is Choose three with 6 options). Check: 0 problem(s), 0 warning(s).

Objectives: 5.5.1 (q2, q5, q10), 5.5.2 (q4, q7), 5.5.3 (q1, q6, q9), 5.5.4 (q3, q8). Mock-exam decisions avoided (retry behaviour statements, snapshot TTL, dead-letter topic permissions, retry backoff, Spark HA/restartable, Airflow snapshots, MDR soft failover/scheduled queries, worker zone, PITR, GCS soft delete, assertions, seek-after-bug, Spanner retention, clones, AlloyDB, Cloud SQL HA+replica/switchover/write endpoint, Memorystore).

## Doubts and unverified facts
- q6: subscription retention of acknowledged messages up to 7 days and topic retention longer are from knowledge; the fetched seek page only states that one of the two is required. 3 days was chosen to stay inside both ranges.
- q3: Bigtable allows several clusters in one region (distractor d) is from knowledge.
- q10: push subscription ack deadline behaviour (late response = redelivery) is from knowledge; exactly-once limited to pull subscriptions is verified.
- q1: the restore syntax (`bq cp table@-ms`) was not on the fetched time travel page; options stay conceptual.

## Chapter issues against current docs
- Bigtable backups page now mentions Enterprise and Enterprise Plus editions (on-demand backup retention up to 90 / 365 days) and hot vs standard backups; the chapter only says "Backups restored to a new table".
- Cloud SQL DR page describes the standard (non-advanced) procedure as promote replica, reconfigure clients, enable HA, create a new cross-region replica, back up the new primary; the chapter calls it "legacy" and does not mention the immediate backup or the third-region replica.
- The Dataflow pipeline best practices page does not itself state "retried indefinitely" for streaming; that statement comes from other Dataflow pages (not re-fetched).
- BigQuery managed DR page: idle slots can't use the secondary capacity before failover, and stale reads in the secondary need extra compute; not in the chapter (fine for scope).
