# Q-snowpro-core-2b: report (2026-12-28)

42 questions, English only, draft, in `content/snowpro-core/questions/governance/` (prefix `snowprocore-2b-`): 6 for each of 2.3.1 to 2.3.7; 32 single, 10 multi; difficulty 13 easy, 21 medium, 8 hard.

Checks: `factory/validate.ts` 0 problem, `content:validate` 0 problem and 0 warning. `dups.py` at 0.6: one pair in this batch, at 0.60, `delete-without-a-filter` and `row-for-another-region` (same scene, two decisions: a deletion is filtered, an insertion isn't). At 0.25, the pairs were compared by meaning, batches 1a, 1b, 1c, 1d and 2a included: shared vocabulary, no shared decision found.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl. No refusal; two guessed addresses gave 404 (`data-quality-remediate`, `data-quality-rows`). No sample question or practice test opened. No SQL was run: there is no account.

## Rule 19
The options of the 32 single questions were exported without their stems and reread by the writer only, who knows the answers. This is not a measurement: an independent reader still has to test the batch (`factory/nostem.py`). The most exposed ones: `from-five-to-ten-rows` (the longest option), `key-turned-off-for-three-hours`, `quiet-during-the-migration`, `lineage-without-the-data`, `where-to-attach-the-filter`.

## Doubts
- `two-masked-columns-in-a-join`: the pages say that the policy applies in join conditions; the result 6 is deduced.
- `visits-in-four-cities`: the remainder group with a `NULL` key is documented; the count of 3 rows is deduced.
- `statements-on-a-hidden-column`: the refusal of `UPPER(email)` is deduced from the rule on the final result.
- `delete-without-a-filter`: the filter on `DELETE` is documented; the 800 remaining rows are deduced.
- `three-views-on-the-payroll`: the documentation gives an example with two views. `V3` was added as a wrong option.
- `where-to-attach-the-filter`: rests on the rule that a column can't be in both signatures, conditional columns included.
- `cost-of-the-yearly-renewal`: the page names an extra charge for Fail-safe only. It says that rekeying runs in the background, not explicitly that it uses no customer warehouse.
- `a-key-of-its-own`: that no table has to be loaded again is deduced from the key hierarchy.
- `objects-to-watch`, `sensors-that-stop-sending`, `six-order-numbers`: the list of supported objects and of system functions grows quickly. To check again before publication.
- `five-objects-made-from-a-table`, `one-view-one-copy-new-value`, `view-between-two-values`: tag propagation is newer than the rest of the batch. To check again too.
- Close to other objectives: editions (1.1.2), secure views, roles (2.1.x).

## Deviations
- One read-only `git status` was run by mistake while listing the files of the batch, although the instructions excluded git commands. It changed nothing.
- `quiet-during-the-migration` replaces a planned question on custom data metric functions: a system function (`REFERENTIAL_INTEGRITY_COUNT`) now covers its main case.

## Left out
Join policies (recent), tags with several values, AI classification, anomaly detection, `COUNT(DISTINCT)` on a masked column (the example in the documentation contradicts itself), Trust Center and the rest of 2.3.8 (batch 2c).
