# Q-snowpro-core-5a: report (2026-12-28)

30 questions, English only, draft, in `content/snowpro-core/questions/collaboration/` (prefix `snowprocore-5a-`): 6 for each of 5.1.1 to 5.1.5; 23 single, 7 multi; difficulty 9 easy, 15 medium, 6 hard.

Checks: `factory/validate.ts` 0 problem, `content:validate` 0 problem and 0 warning. `dups.py` at 0.6: one pair inside the batch (`five-hundred-orders-seen-through-a-view`, `read-access-in-a-cloned-schema`), same `CREATE SCHEMA ... CLONE` statement but two different decisions. At 0.25, the pairs with the other batches were compared by meaning: shared vocabulary, no shared decision found. Batches 4c and 5b were still being written: only the files present were compared.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl. No refusal. All the reference pages answer 200. No sample question or practice test opened. No SQL was run: there is no account.

## Rule 19
The options of the 23 single questions were exported without their stems and reread by the writer only, who knows the answers. This is not a measurement: an independent reader still has to test the batch (`factory/nostem.py`). The most exposed ones: `good-rows-back-in-the-same-table`, `two-minutes-ago`, `thirty-copies-of-an-unchanged-table`, `applications-that-still-call-ireland`.

## To correct in another batch (not touched)
- `snowprocore-2c-five-movements-of-data` says that the source account is charged for the transfer of a replication (answer a). The page on replication cost says that transfer and compute are both billed to the target account; the location of the source only sets the rate. This contradicts `snowprocore-5a-bill-for-the-hourly-refresh`, which follows that page.

## Doubts
- `four-backups-and-one-legal-hold`: the page says twice that the oldest backup without a legal hold can be deleted, but a note on the same page only says "the earliest backup in the set". The question follows the first, more precise text.
- `before-and-after-the-lock`: that the schema could be dropped before the lock is deduced, as the page gives this restriction for retention locks only.
- `good-rows-back-in-the-same-table`: that `CREATE OR REPLACE ... CLONE` breaks the link with the backup set is deduced from the tie to the internal ID and from the text on tables that are recreated. The case of drop and rename is documented.
- `from-one-day-to-zero-on-a-work-table`: the page describes a shorter retention with the move to Fail-safe, and separately says that data of a transient table is deleted at 0 days. The answer combines both. The background process can take a short time.
- `ten-gigabytes-changed-in-the-copy`: that the replaced micro-partitions add no history for the clone is deduced: they still belong to the original, which uses them.
- `fifty-gigabytes-replaced-every-night`: same reasoning as the example of the storage page, with other figures.
- `twenty-minutes-between-two-refreshes`: "up to twice the interval" is documented. The stem states the assumptions (length of a refresh, state copied) that lead to it.
- `ireland-is-back-as-a-secondary`: the page says that `RESUME` is needed in each target account after a failover. That the former primary is one of them is deduced from the change of roles.
- `a-database-as-it-was-two-days-ago`: `IGNORE TABLES WITH INSUFFICIENT DATA RETENTION` isn't available in China. The stem doesn't mention a region.
- Backups have been generally available since December 2025 only, but objective 5.1.4 is about them.

## Left out
Transient tables in backups (2026 behavior change), Optimized Refresh and RPO Assurance, streams in replication groups (2026 change), internal stages in a clone, tasks in a clone made in the past, Iceberg and hybrid tables, prices.
