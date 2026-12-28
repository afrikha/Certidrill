# QZ-snowpro-core-31-stages-bulk-loading: report (2026-12-28)

10 questions, English only, draft: 7 single, 3 multi (positions 8, 9, 10). Difficulty 1, 1, 2, 2, 2, then 3 five times. Objectives in order: 3.1.1, 3.1.3, 3.1.4, 3.1.2, 3.1.7, 3.1.5, 3.1.7, 3.1.4, 3.1.2, 3.1.6. `check-quiz.ts`: 0 problem, 0 warning.

## Sources
`docs.snowflake.com` only, pages read as Markdown with the default identity of curl, not with WebFetch as the task says, to read the exact text. No refusal. No sample question opened. No SQL statement was run: there is no account.

## Close to mock-exam questions (compared by meaning)
- 02 and `3a-two-thousand-files-in-four-hours`: same rule on parallel files, opposite answer. There, many files and a larger warehouse; here, one compressed file to split. `3a-one-large-csv-file` is about an uncompressed file.
- 04 and `3a-analyst-who-loads-from-a-bucket`: there, `USAGE` on the stage to load; here, `USAGE` on the integration to create a stage.
- 06 and `3a-before-the-first-load`: there, `RETURN_ERRORS` on files never loaded; here, some files are already loaded in part.
- 07 and `3a-a-new-column-that-does-not-appear`: same three conditions. There, repair one load; here, compare four tables, one of them filled with `INSERT`.
- 08 and `3a-a-path-that-ends-with-one`: both use the path as a prefix. There, a count; here, a choice of statements with `PATTERN`, the limit of `FILES` and `WHERE`.
- 09 and `3a-integration-created-a-second-time`: there, repair after `CREATE OR REPLACE`; here, avoid it when a bucket is added.
- 10 and `3a-files-from-march-to-june`: there, no old file had been loaded, so `LOAD_UNCERTAIN_FILES` on the folder is right; here, some had been, so it would duplicate rows.
- A first version of 01 (user stage) was dropped: `1c-three-tables-and-one-user` asks the same thing.

## Doubts
- 02: that a larger warehouse doesn't shorten the load of one compressed file is deduced from the rule on parallel operations. The page gives no figure.
- 06: the page says that `RETURN_ALL_ERRORS` includes files loaded in part with `CONTINUE`. That `RETURN_ERRORS` leaves them out is deduced from this contrast; its own description says "all files specified in the COPY statement".
- 08: that the 900 Belgian files never match is certain from the names given. `FILES` is shown with a placeholder for the 2,400 names.
- 09: `CREATE OR ALTER STORAGE INTEGRATION` also exists and could change the locations; it isn't an option and the explanation doesn't present `ALTER` as the only way.
- 10: that `LOAD_UNCERTAIN_FILES` loads again an old file that was already loaded follows from the page (the metadata has expired, the option "attempts to load" such files). The page doesn't say "duplicates" for this option, only for `FORCE`. That a file named in `FILES` is still skipped is the general rule applied to this case.
- 10: `FORCE = TRUE` on the list of missing files would also work. It isn't an option, and the explanation says so.
- Rule 19: options reread without the stem by the writer only, no independent reader. Most exposed: 03 and 06.

## Chapter 31, to check (not touched)
- Load metadata: "Neither reads the other's record in normal operation" is right to be careful, because `ALTER PIPE ... REFRESH` checks the history of both the pipe and the table. Worth adding; no question depends on it.
- `LOAD_UNCERTAIN_FILES`: the chapter says that it "still skips those known to be loaded" and calls it prudent. Worth adding: a file loaded more than 64 days ago is no longer known, so it can be loaded twice (question 10).
- Table stage: "no privileges of its own" is right. That a table stage can't feed another table is given by the page as "not appropriate", not as an error.
- Schema evolution: the page also limits a `COPY` to one schema change by default, besides the 100 columns.
- No error found in the mock-exam questions of these objectives (stems, options and answers read, not every explanation).

## Left out
Error logging for `COPY INTO`, `INFER_NESTED_TYPES`, `LOAD_MODE`, multi-location integrations (recent); `VALIDATE` on a load that transforms data (one page says that it fails, another that it ignores the `SELECT` list); a second `COPY` on files loaded in part (not stated clearly); the same files loaded by `COPY INTO` then by a pipe refresh.
