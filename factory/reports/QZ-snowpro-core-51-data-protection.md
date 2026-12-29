# QZ-snowpro-core-51-data-protection: report (2026-12-28)

10 questions, English only, draft: 7 single, 3 multi (positions 6, 9, 10). Difficulty 1, 1, 2, 2, 2, then 3 five times. Objectives: 5.1.1 (05, 07), 5.1.2 (03, 10), 5.1.3 (01, 08), 5.1.4 (02, 06), 5.1.5 (04, 09). `check-quiz.ts`: 0 problem, 0 warning.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl, not with WebFetch. No refusal. No sample question opened. No SQL statement was run: there is no account.

## Close to mock-exam questions (compared by meaning)
- 03 and `5a-deleted-on-monday-at-nine`, `5a-dropped-four-days-ago`: same rule (Time Travel, then Fail-safe). Here, four tables of different types, retentions and ages are compared.
- 04 and `1a-start-up-with-four-needs`, quiz `11-07`: there, replication of a database fits a lower edition. Here, find which object of the group doesn't.
- 05 and `5a-three-versions-of-a-price-list`: both use the rename before `UNDROP`. There, read the result of a script; here, choose between renaming and dropping the new schema.
- 06 and `5a-missing-from-the-development-database`: there, what a clone leaves out; here, what a backup leaves out, with two items that a clone would keep.
- 07 and `5a-four-statements-in-one-morning`: `AT` and `BEFORE` in both. Here the later changes must be kept, so a clone is the wrong repair.
- 08 and `5a-ten-gigabytes-changed-in-the-copy`: there, a change in the clone; here, a change in the source, then its drop.
- 10 and `1c-work-table-worth-keeping`: a transient table can't be cloned to a permanent one in both. Here it is combined with the storage of a table that is rewritten all day.

## Doubts
- 05: "the version dropped last" follows the pages on `UNDROP`. They also document `UNDROP SCHEMA IDENTIFIER(<id>)`, which could name the older version. The stem fixes the statement `UNDROP SCHEMA eu;`, so this way isn't an option.
- 06: the list of objects in a backup comes from the table of the backups page. The transient tables (2026 change) are not used.
- 07: an `UPDATE` whose `FROM` reads the past of the same table is deduced from two pages: `AT | BEFORE` applies to a table in `FROM`, and `UPDATE` accepts a subquery there. No page shows both together.
- 08: the total is our arithmetic, from the rule that shared micro-partitions stay as long as a clone uses them.
- 09: that two groups on the same schedule can still copy different moments is deduced from the consistency described for one group.
- 10: the 8 TB and 0.8 TB are our arithmetic, on the model of the example of "Data storage considerations", which gives the same method (transient table with 0 days, and a periodic copy in a permanent table).
- Rule 19: options reread without the stem by the writer only, no independent reader. The most exposed are 02 and 07.

## Chapter and mock exam
No error found in the parts of the chapter compared with the pages, nor in the stems and options of the mock-exam questions of 5.1.1 to 5.1.5 (explanations not reread). Possible additions to the chapter: tasks and grants are included in a backup, and a restored task is suspended; tasks aren't cloned when a schema is cloned in the past.
The point already reported by batch 5a on `snowprocore-2c-five-movements-of-data` (who pays for the transfer of a replication) was not used here.

## Left out
Transient tables in backups, order of deletion of backups, internal stages in a clone, limit of 14 days on `STATEMENT`, Optimized Refresh, streams in replication groups, hybrid and Iceberg tables, prices.
