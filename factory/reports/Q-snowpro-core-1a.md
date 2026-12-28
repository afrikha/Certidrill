# Q-snowpro-core-1a: report (2026-12-28)

48 questions, English only, draft, in `content/snowpro-core/questions/architecture/` (prefix `snowprocore-1a-`): 8 for each objective 1.1.1 to 1.1.6; 37 single, 11 multi; difficulty 13 easy, 24 medium, 11 hard.

Checks: `factory/validate.ts` 0 problem, `content:validate` 0 problem and 0 warning. `dups.py` at 0.6: 0 pair. At 0.25, the remaining pairs share their vocabulary, not their decision. No question existed for this certification when the batch was written, so the other batches must be compared with this one.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl. No refusal; some guessed addresses gave 404. No sample question or practice test opened. No SQL statement was run: there is no account.

## Rule 19
The options of each question were reread without the stem by the writer only. No independent reader tested the batch. Direct knowledge questions (region, drivers, shared-disk) can be answered by someone who knows the subject, as in the exam.

## To correct in the course (not touched)
- Chapter `11-platform-editions` presents SnowCD as the tool to diagnose a connection. Its page now says that it has reached end of life and that `snow connection test` replaces it. No question uses it. The edition matrix still lists SnowCD.

## Doubts
- `same-name-two-statements`: the page on name resolution says that DML statements use the current schema only, and queries use the search path. The error of the `INSERT` follows from this text. Not tested.
- `left-after-drop-database`: the pages list roles and warehouses as account-level objects, and stages, file formats and sequences as database objects. That they remain or disappear after `DROP DATABASE` is deduced from this.
- `two-updates-one-transaction`: that two updates in one request without `BEGIN` are committed separately is deduced from the required `AUTOCOMMIT = TRUE`.
- `large-file-to-a-stage`: the 250 MB limit of the Snowsight dialog is a figure that can change. To check again before publication.
- `one-change-breaks-a-report`: once a bundle is generally enabled, Snowflake Support can disable a single change for a time. The question is set in the opt-out period and concerns the administrator, so the answer holds.
- `account-in-a-cli-connection` and `connections-after-a-rename`: with private connectivity on Azure, clients need the locator form. The stems don't mention private connectivity.
- Statement timeouts and Time Travel retention are also close to objectives 1.2.5 and 1.3.2: compare with batches 1b and 1c.

## Left out
Gen2 default, adaptive warehouses, prices, the choice between ORGADMIN and GLOBALORGADMIN, renamed products, previews, the effect of `UNSET` (the pages say "the default" without naming the level).
