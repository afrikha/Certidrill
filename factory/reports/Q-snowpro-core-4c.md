# Q-snowpro-core-4c: report (2026-12-28)

35 questions, English only, draft, in `content/snowpro-core/questions/performance/` (prefix `snowprocore-4c-`): 7 for each of 4.3.3 to 4.3.7; 27 single, 8 multi; difficulty 10 easy, 18 medium, 7 hard.

Checks: `factory/validate.ts` 0 problem, `content:validate` 0 problem and 0 warning. `dups.py` at 0.6: no pair with this batch. At 0.25, the closest pairs were compared by meaning: shared vocabulary, no shared decision found. Batches 4a and 4b were still being written: run `dups.py` again when they are complete.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl. No refusal; a few guessed addresses gave 404. No sample question or practice test opened. No SQL was run: there is no account.

## Rule 19
The options of the 27 single questions were exported without their stems and reread by the writer only, who knows the answers. This is not a measurement: an independent reader still has to test the batch (`factory/nostem.py`). The most exposed ones: `a-batch-number-for-the-next-query`, `four-days-for-the-supplier`, `either-of-the-two-rows-will-do`, `after-the-rollback`.

## To correct in the course (not touched)
Chapter `43-querying-transformation`, table of transactions: "`ROLLBACK`: everything since `BEGIN`, or since the last DDL, is undone". With autocommit on, a DDL statement ends the explicit transaction, so the statements that follow it are committed one by one and a later `ROLLBACK` doesn't undo them. This is deduced from the page "Transactions". The questions don't use this case.

## Doubts
- `where-to-call-net-price`: the refusal in `DEFAULT` is documented. The refusals of `CALL` and `TABLE(...)` with a scalar function are deduced from the definitions.
- `counted-twice-in-one-transaction`: the page also says that a session may not see at once a change made by another session. The stem puts an hour between the two.
- `while-the-update-is-not-committed`: the page says that locks "generally" stop parallel `UPDATE`, `DELETE` and `MERGE`. `INSERT` is left out on purpose, because the page gives no fixed rule. That a `SELECT` doesn't wait is deduced from read committed.
- `three-files-and-one-refresh`: automatic refresh on internal stages is in preview (AWS). The stem says that no other option is set.
- `when-the-caller-counts`: the page ties the right to read the code to the type of rights. A secure procedure isn't mentioned in the question.
- `read-but-not-refresh`: that `OWNERSHIP` also allows the refresh is deduced.
- `four-days-for-the-supplier`: the maximum is one hour for a stage that uses an AWS role; the stem uses an internal stage.
- Close to other objectives: `images-for-another-account` (5.2.x, secure views in a share), `a-journal-that-commits-alone` (4.3.4, transactions). Compare with batches 5a and 5b.

## Left out
Restricted caller's rights, procedure-scoped temporary tables, inverse functions, `MERGE ... ALL BY NAME`, error logging for DML (recent); non-secure functions in a share (the pages disagree); server-side encryption of stages (already in batch 3a); `API` or external access integration as the answer (already in batch 3b).
