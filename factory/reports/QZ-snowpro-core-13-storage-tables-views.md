# QZ-snowpro-core-13-storage-tables-views: report (2026-12-28)

10 questions, English only, draft: 7 single, 3 multi (positions 6, 7, 8). Difficulty 1, 1, 2, 2, 2, then 3 five times. Objectives in order: 1.3.1, 1.3.7, 1.3.5, 1.3.6, 1.3.2, 1.3.1, 1.3.7, 1.3.3, 1.3.6, 1.3.4. `check-quiz.ts`: 0 problem, 0 warning.

## Sources
`docs.snowflake.com` only, pages read as Markdown with the default identity of curl (not WebFetch, to read the exact text). No refusal; one guessed address gave 404. No SQL statement was run: there is no account.

## Close to a mock-exam question (compared by meaning)
- 04: `confidential-rule-in-a-filter` chooses a secure view to hide the definition. Here the definition is public, and the reason is the leak of hidden rows.
- 05: `work-table-worth-keeping` is on Enterprise. Here, Standard edition limits Time Travel to 1 day.
- 06: `filter-that-skips-the-most` has the subquery as a wrong filter, and `two-columns-out-of-eighty` tests the columns. Here both are combined as changes to a query.
- 07: `files-uploaded-by-an-application` (3.2.1) asks what starts the load (`insertFiles`). Here the REST API is given, and the question is which objects are missing.
- 08: `rows-missing-this-morning` and `one-folder-for-each-day` each test one of the five requests. Virtual columns, `UPDATE` and Time Travel are new.
- 09: `queries-for-a-stored-result` asks which queries a materialized view accepts. It doesn't use `HAVING` or combine it with secrecy.
- 10: `requests-for-the-sessions-table` lists what a hybrid table refuses. Here a hybrid table is the tempting wrong answer.

## Doubts
- 06: that a larger warehouse reads the same data is deduced; no page read says it in one sentence. The page on micro-partitions says that a predicate with a subquery doesn't prune; the real optimizer may do better in some cases.
- 08: `ALTER TABLE ... ADD COLUMN` on an external table is documented; that the result can be a `NUMBER` computed from `VALUE` follows from the syntax of virtual columns. Time Travel on external tables is excluded by `CREATE EXTERNAL TABLE`; the chapter doesn't say it.
- 09: that `CREATE MATERIALIZED VIEW` fails with `HAVING` is deduced from the list of limitations, which "might be removed or changed".
- 10: `RELY` isn't in the chapter. It's a wrong option only, and its explanation defines it.
- Rule 19: options reread without the stem by the writer only. The most exposed: 10 (`MERGE`) and 04 (`SECURE`).

## Left out
`CHECK` constraints (recent), Iceberg with Snowflake storage (not available on every cloud) and writes to Iceberg tables of an external catalog (recent): objective 1.3.3 is tested on external tables only. Rounding by `INSERT`, 1.3.5, is listed as deduced in report Q-1c. No question depends on the immutability of micro-partitions (report C-1).

## Chapter 13, to check (not touched)
- Iceberg: "Snowflake storage, only with Snowflake as the catalog" is right, but the page adds that support for accounts on Google Cloud is in private preview.
- Iceberg: "On an external volume, there is no Fail-safe" is right. Worth adding: permanent tables on Snowflake storage have it.
- Secure view: "The owner role only" is true for `SHOW VIEWS`, `GET_DDL` and the Information Schema. `ACCOUNTADMIN` and the database role `SNOWFLAKE.OBJECT_VIEWER` can also read the definition in Account Usage (used by the mock-exam question `who-reads-the-definition`).
- External tables: worth adding that Time Travel and cloning aren't supported.
- The objective codes of the sections, reported as wrong in Q-1c, now match `objectives.yaml`.
