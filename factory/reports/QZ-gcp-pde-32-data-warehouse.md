# QZ-gcp-pde-32-data-warehouse — report

File: `content/gcp-pde/quizzes/32-data-warehouse.yaml` (10 questions, 8 single + 2 multi, English only). Check: `npx tsx factory/check-quiz.ts gcp-pde 32-data-warehouse` → 0 problem(s), 0 warning(s).

Coverage: 3.2.1 (q4, q6), 3.2.2 (q2, q10), 3.2.3 (q3, q8), 3.2.4 (q1, q5, q7, q9). Mock-exam questions were read; the quiz avoids their decisions (e.g. q10 is inner-join elimination needing PK + FK, whereas the bank question is LEFT JOIN + PK only).

## Facts verified (pages fetched 2026-12-01)
- Clustered tables: up to four columns, order matters, cost known only after the query runs (estimate can be inaccurate), partitioning recommended for strict estimates.
- Primary and foreign keys: not enforced; inner join elimination with FK→PK; outer join elimination with unique right-side key.
- Manage datasets: location can't be changed; relocation by export/copy/load or dataset copy.
- Update dataset properties: default table expiration applies to new tables only.
- Work with arrays: `EXISTS` + `UNNEST` filter, correlated join gives one row per element.
- Custom query quotas: `QueryUsagePerDay`, `QueryUsagePerUserPerDay`, on-demand only, can't be assigned to an individual user, reset at midnight Pacific.
- Storage Read API: parallel streams, column projection, server-side row filters, snapshot; can't read views directly or external tables; Spark-BigQuery connector named.

## Doubts / unverified
- q3: dataset copy (BigQuery Data Transfer Service) is labelled **Beta** on "Manage datasets", so it is not offered as an answer; the correct option is export → copy → load. Cross-region table copy was not checked and is not used.
- q8: the custom quotas page says quotas are approximate and a query may occasionally exceed them; the stem says "blocked" (the page calls them proactive), which matches the intended answer.
- q6: the correct option is the longest code string (inherent to `EXISTS`); accepted.
- q7: whether the Storage Read API enforces row-level security on native tables was not confirmed on the fetched page, so the question doesn't rely on it.

## Chapter issues (not edited)
- Chapter 32, table row "Store data in a specific country or region … copy the dataset to move it": dataset copy is Beta on the current "Manage datasets" page; the chapter should mention the export/copy/load path as the GA method or flag the stage.
- Chapter 32 says clustering pruning "is not reflected in the dry-run estimate": consistent with the page, which phrases it as BigQuery possibly being unable to estimate accurately.
