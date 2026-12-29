# Report G-snowpro-core-05 — SnowPro Core, loading, unloading and connectivity

Date: 2026-12-29. 72 standalone questions, English only, prefix `snowprocore-x05-`, all in `loading`. 55 single, 17 multi. Difficulty: 22 easy, 36 medium, 14 hard. None missing: the counts of the task are met for each of the 16 objectives.

## Checks

- `CERT=snowpro-core npx tsx factory/validate.ts --prefix snowprocore-x05-`: 72 files, 0 problems.
- `dups.py` at 0.6 and at 0.35, then the closest pairs compared by meaning. The stems of the other domains that speak of loading, tasks, streams or APIs were also read. Five drafts were replaced, because the same decision already existed: the code 202 of the SQL API (`x01-code-202-and-no-rows`), `requestId` with `retry=true` (`x01-no-answer-after-an-insert`), the catalog integration for AWS Glue (`1c-table-known-to-glue`), files of an archive class (`3a-files-kept-in-five-places`), and a folder for each day (`x04-three-new-files-among-millions`).
- Close pairs kept: `a-task-stopped-after-an-hour` and `x01-two-limits-for-one-task` (default limit of one hour against the shorter of two limits); `a-pipe-that-cannot-add-columns` and `3a-a-new-column-that-does-not-appear` (the role that counts is the owner of the pipe); `the-same-files-for-a-second-table` and `5a-same-files-for-the-table-and-its-copy` (new table against clone).
- Single questions: correct option spread over a/b/c/d (14/14/14/13, numeric options excepted). The correct option is the longest in 14 of the 72 questions.
- Counts of rows and files were computed again with a short script.

## Sources

Only `docs.snowflake.com`. No page refused access. A few guessed addresses returned 404 and weren't used.

## Deduced, not stated word for word (nothing was run in a Snowflake account)

- `two-streams-after-a-truncate`: 200 and 50 rows follow from the definitions of the two types of stream.
- `files-older-than-the-metadata`: the second load of `b.csv` applies the 64-day rules to an example of our own.
- `a-truncated-table-and-its-pipe`: 2 files, from the rule that the pipe ignores the same path and name for 14 days.
- `five-files-and-one-more-copy`: that a file partially loaded with `CONTINUE` isn't loaded again by default is deduced from the pages on load metadata and on `RETURN_ALL_ERRORS`.
- `two-thousand-empty-rows`: the page states the NULL rows; that unquoted columns are uppercase, and so don't match, is deduced.
- `empty-text-or-no-text`: that `NULL_IF = ('')` writes nothing for a NULL, next to `""` for an empty string, is deduced from the two options.
- `a-column-added-to-the-kafka-table`: the page says that additional columns must allow NULL; that no message at all is loaded is deduced.
- `ratings-from-one-to-nine`: the page gives `NUMBER(1,0)` as an example; the rejection of the value 10 is deduced.
- `an-email-for-the-supplier`: the page describes the refusal for `CREATE NOTIFICATION INTEGRATION`; the same refusal for a later change is deduced.

## Not checked on a page read for this task

- `SYSTEM$ALLOWLIST` (wrong option of `a-test-before-the-stages`), `fetchone()`, `fetchmany()` and `executemany()` (wrong options): known behavior, not read again.
- `a-name-with-a-quote-in-it`: "protects against SQL injection" is general practice, in line with the advice of the connector page.

## Answers that rest on judgement

- `dashboards-on-an-external-table`: a materialized view on the external table would also help. It isn't among the options, and the stem says that a copy is acceptable.
- `feeds-that-stay-with-snowpipe`: "should use" follows the general advice of the documentation. The two right feeds are files that nobody in the team can turn into rows.
- `large-logs-with-a-few-bad-lines`: rests on the advice given with `ON_ERROR` for large files.

## Likely to change

- Default streaming pipe and life of an inactive channel (30 days): `the-pipe-that-nobody-created`, `sensors-that-sleep-in-winter`.
- Limit of the loading page in Snowsight (250 MB per file): `six-large-files-on-a-laptop`.
- Openflow deployment types: `where-openflow-will-run`.
- `AUTO` now resolves to `ADAPTIVE` or `FULL`. `why-every-refresh-is-complete` avoids the name `ADAPTIVE`.

## Errors found elsewhere

None in the existing questions of these objectives. `snowprocore-3b-one-statement-in-each-request` (3.3.2) and `snowprocore-x01-one-statement-in-each-request` (1.1.5) ask nearly the same thing: one of them could be replaced.
