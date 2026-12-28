# Q-snowpro-core-2c: report (2026-12-28)

36 questions, English only, draft, in `content/snowpro-core/questions/governance/` (prefix `snowprocore-2c-`): 6 for each of 2.3.8 and 2.4.1 to 2.4.5; 28 single, 8 multi; difficulty 12 easy, 17 medium, 7 hard.

Checks: `factory/validate.ts` 0 problem, `content:validate` 0 problem and 0 warning. `dups.py` at 0.6: no pair with a question of this batch. At 0.2, the pairs with batches 1a to 2b (the 42 files of 2b were present, stems read) were compared by meaning: shared vocabulary, no shared decision found.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl. No refusal; a few guessed addresses gave 404. No sample question or practice test opened. No SQL was run: there is no account.

## Rule 19
The options of the 28 single questions were exported without their stems and reread by the writer only, who knows the answers. This is not a measurement: an independent reader still has to test the batch (`factory/nostem.py`). Eight questions have a number, a date or a pair of numbers as options, and four others cross two objects or two protections. The most exposed ones: `still-listed-after-the-correction`, `nothing-at-eight-o-clock`, `one-figure-for-one-project`, `where-to-put-the-cost-center`, `one-service-user-for-everybody`.

## Doubts
- `still-listed-after-the-correction`: one page says that a corrected violation can stay visible for up to 3 hours after the new scan. The stem leaves more than 8 hours. The two Trust Center pages also disagree on the name of the status of a violation set aside (Resolved or Muted): the question names neither.
- `one-policy-that-protects-nothing`: follows the documented limits of the CIS checks 4.10 and 4.11. They can change with a version of the benchmark.
- `one-day-with-snowpipe`: the total is our calculation, from the rule that serverless credits don't count in the 10 %.
- `replaced-three-nights-in-a-row`: the documentation says that dropped tables are kept with their own identifiers. That `CREATE OR REPLACE` leaves one dropped table for each run is deduced. How long these rows stay isn't written.
- `budget-born-on-the-twenty-first`: the page gives the rule (past data only for objects added by tag). The totals are ours.
- `blocked-until-the-first`: the page says that `MODIFY` allows a change of quota and that the assignment of warehouses takes `ACCOUNTADMIN`. The case is built from the two rules.
- `what-the-team-tag-covers`: "currently", alerts can't be followed through a tag. To check again before publication.
- `one-warehouse-two-budgets` and `know-within-the-hour`: budget details that can change (one budget for a direct addition, refresh of 6.5 hours or 1 hour).
- `who-pays-for-the-idle-hours`: queries of about 100 ms or less are missing from `QUERY_ATTRIBUTION_HISTORY` too. The stem says that the difference is idle time.
- `text-of-last-quarter-s-queries`: the database role of the view comes from the table of the documentation. The reason given in the explanation is ours.
- `what-is-left-on-28-december`: the retention of each function comes from the list of the Information Schema page. The dates are calculated from it.
- `five-findings-two-events`: the scanners for unusual sign-ins and exports belong to packages that aren't enabled by default. The question is only about the kind of finding.

## Close to other batches
- 1a (`cloud-services-on-sunday`, `load-and-unload-across-clouds`, `move-metadata-queries`) and 1d (`what-the-monitor-has-seen`) use the same pages with another decision.
- Compare with the later batches on materialized views (4.2.5), Automatic Clustering (4.2.x), replication, listings and reader accounts (5.x).

## Left out
Adaptive warehouses, per-user quotas, anomaly monitors (preview), account posture report (preview), AI Security package, one-click remediation, stored procedures called by budgets as an answer, budgets on shared AI features, prices, ORGADMIN and GLOBALORGADMIN.

## Deviations
None.
