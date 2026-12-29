# Q-snowpro-core-4a: report (2026-12-28)

48 questions, English only, draft, in `content/snowpro-core/questions/performance/` (prefix `snowprocore-4a-`): 8 for each of 4.1.1 to 4.1.5 and 4.2.1; 37 single, 11 multi; difficulty 15 easy, 23 medium, 10 hard.

Checks: `factory/validate.ts` 0 problem, `content:validate` 0 problem and 0 warning. `dups.py` at 0.6: no pair with this batch. At 0.25, the closest pairs were compared by meaning with the stems already written. One question (queue on Standard Edition) repeated `snowprocore-1a-busy-dashboards-on-standard` and was replaced by `needed-in-one-hour`. Batch 3b was still being written: not compared.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl. No refusal; three guessed addresses gave 404. All the reference pages answer 200. No sample question or practice test opened. No SQL was run: there is no account.

## Rule 19
The options of the 37 single questions were exported without their stems and reread by the writer only, who knows the answers. Five questions got new distractors after that. This is not a measurement: an independent reader still has to test the batch (`factory/nostem.py`). The most exposed ones: `what-the-team-leader-needs`, `before-the-first-run`, `three-columns-out-of-one-hundred-eighty`, `loads-between-nine-and-eleven`, `ranges-of-reading-numbers`.

## Doubts
- `date-taken-from-another-table`: the page on micro-partitions says that a condition with a subquery doesn't prune. A real account may still prune at run time. The stem states that all the partitions are read.
- `keys-for-a-table-of-readings`, `ranges-of-reading-numbers`: the page gives `TO_DATE`, `TRUNC` and typed paths as examples of keys. That `MOD`, `HASH` and `TO_VARCHAR` are poor choices is deduced from "the expression should preserve the order".
- `ranges-of-reading-numbers`: with Optima Clustering (tables clustered since September 2026), a unique column can be an acceptable key. The raw column isn't among the options, and the stem asks for fewer distinct values.
- `thirty-partitions-out-of-sixty-thousand`: with Optima Clustering, a key on data that already arrives in order costs almost nothing. "No key" is still the lowest cost.
- `two-copies-of-a-clustered-table`: that a clone keeps its key when the key of the source is dropped is deduced from the independence of clones.
- `ten-seconds-at-eight-o-clock`: that `COMPILATION_TIME` includes the choice of the plan is general knowledge, not a sentence of the page.
- `nine-tenths-of-a-second`: "four times the credits" is the Gen1 table (2 and 8 credits per hour).
- `what-the-team-leader-needs`: `OPERATE` also works. It isn't an option, and the explanation says so.

## Close to other objectives
- `two-clusters-out-of-four` (4.1.5) is the reverse of `snowprocore-1b-clusters-for-brief-peaks` (answer `ECONOMY`).
- `needed-in-one-hour` (4.1.5) uses the same rule as `snowprocore-1b-larger-size-with-a-queue`, for another decision (start the query again).
- `two-copies-of-a-clustered-table` mentions the suspended Automatic Clustering of a clone: batch 4b (4.2.2) should not ask it again.

## Left out
`CLUSTER BY AUTO`, billing of Optima Clustering, the limit of 5 bytes per key column, Optima insights, `CURRENT_TIMESTAMP` and result reuse, `MIN`/`MAX` from metadata, the effect of a small load on the warehouse cache (not settled by the pages), query acceleration defaults, prices.
