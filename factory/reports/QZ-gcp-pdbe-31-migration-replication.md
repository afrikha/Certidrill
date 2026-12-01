# QZ-gcp-pdbe-31-migration-replication — report

File: `content/gcp-pdbe/quizzes/31-migration-replication.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts gcp-pdbe 31-migration-replication` → 0 problem(s), 0 warning(s).

Coverage: 3.1.1 (q1, q5, q10), 3.1.2 (q4, q8, q9), 3.1.3 (q2, q6), 3.1.4 (q3, q7). Multi: q7, q9 (2/10, within typeMix).

## Bank saturation

The mock bank has 36–37 questions per objective, so almost every chapter fact is already tested. The quiz uses decisions not in the bank: authorized networks for an external replica (q4), fallback without reverse replication when losing post-cutover writes is accepted (q5), Oracle `(+)`/`NVL`/`ROWNUM` conversion (q6), the MongoDB 4.0 version prerequisite (q7, the bank only tests standalone vs replica set), a PostgreSQL 16 read replica as the logical publisher (q8), a lossless fallback through an external replica without demotion (q9), and an end-to-end Spanner plan (q10, which combines the live-migration and reverse-replication facts the bank tests separately).

## Chapter issues against current docs

- **"DMS itself does not provide [reverse replication]"** (section reverse-replication): this conflicts with the bank questions on the SQL Server Distributed Availability Group (DAG) migration (`gcppdbe-3a-dag-promote-failback`, `-dag-failback-phase-facts`), whose job sends Cloud SQL writes back to the source after promotion (`--failback`). I did not fetch the DAG page. Scope the sentence to MySQL and PostgreSQL, or mention DAG failback.
- **"Only DML is replicated during a continuous migration"** is written for every engine. The PostgreSQL known-limitations page confirms it for PostgreSQL. For MySQL, the bank (`gcppdbe-3b-mysql-ddl-full-dump`) implies that DDL is fine during CDC. Not verified: check the DMS MySQL known-limitations page and scope the sentence.
- **Tables without primary keys:** the known-limitations page now says that **quick-start migrations** can use replica identity `INDEX` or `FULL` in place of a primary key. The chapter covers only standard (pglogical) migrations.
- **PostgreSQL 16 replica as publisher:** the chapter omits two points from the page. A vacuum or row deletion on the primary can invalidate the logical slot on the replica. To control restarts, set the logical flags on each replica first and then on the primary.
- **MongoDB to Firestore:** the page requires minimum patch levels (4.0.21+, 4.2.10+, 4.4.2+), not just "4.0 or later".
- **Gemini-assisted conversion:** the conversion workspaces page lists the Gemini features but no launch stage. It was not used as a correct answer.
- **HBase offline:** the import is the `importsnapshot` job of the `bigtable-beam-import` JAR on Dataflow, validated with HashTable/`sync-table`. The chapter's "offline snapshot import" is correct but has no detail.

## Unverified or inferred facts

- q6: the `(+)` → `LEFT JOIN` direction and the Oracle `ROWNUM`-after-inner-`ORDER BY` semantics are standard Oracle behaviour. The Google page only says that `(+)`, `NVL` and `ROWNUM` are unsupported and suggests `COALESCE` and `LIMIT`.
- q8: that Cloud SQL for PostgreSQL doesn't stream physical replication to an external server (distractor c) comes from the chapter and the page's "Cloud SQL to external, see Configure external replicas" (logical). The page does not say it explicitly.
- q10: the template name `Spanner_to_SourceDb` is not on the fetched pages, so the quiz doesn't name it. The cutover page confirms that reverse replication is set up before the cutover.
