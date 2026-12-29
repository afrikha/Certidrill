# QZ-snowpro-core-22-data-governance: report (2026-12-28)

10 questions, English only, draft: 8 single, 2 multi (positions 6, 7). Difficulty 1, 1, 2, 2, 2, then 3 five times. Objectives in order: 2.3.7, 2.3.8, 2.3.4, 2.3.1, 2.3.6, 2.3.1, 2.3.5, 2.3.3, 2.3.4, 2.3.2. `check-quiz.ts`: 0 problem, 0 warning.

## Sources
`docs.snowflake.com` only, pages read as Markdown with the default identity of curl (not WebFetch, to read the exact text). No refusal; three guessed addresses gave 404. No SQL statement was run: there is no account.

## Close to a mock-exam question (compared by meaning)
- 03: `tag-requests-on-standard` has the list of values as a wrong option only.
- 06: `four-roles-one-email` uses `CURRENT_ROLE()`, with secondary roles off. Here, `IS_ROLE_IN_SESSION` makes inheritance and secondary roles count.
- 07: `three-views-on-the-payroll` asks what the two columns contain. Here, the limits of the view decide (365 days, 3 hours, statements that ran).
- 08: `search-by-exact-address` has the opposite need (filter and join on the real value), so a projection policy is right there and masking is right here.
- 09: `one-view-one-copy-new-value` asks for the values of a tag that already propagates. Here, the propagation must be chosen, and it brings a masking policy.
- 10: `delete-without-a-filter` and `row-for-another-region` each test one of the two rules that `MERGE` combines here.

## Doubts
- 10: the page says that the rows selected by `MERGE` are filtered and that insertions aren't blocked. The duplicate of order 3 and the counts 5 and 3 are deduced. To run on an account before publication.
- 08: the masking page says that the policy applies in `WHERE`, and the projection page that both policies can be on one column. That the filter then finds nothing is deduced from the two pages. The explanation names another way (a view without the column).
- 09: depends on tag propagation, newer than the rest of the chapter but not marked as a preview. The page says that the policies of a tag come with it; the whole chain is deduced.
- 05: a change of schedule takes 10 minutes to reach the functions already attached; the stem asks about the next day.
- 02: the package AI Security, a wrong option, isn't in the chapter. It can be enabled automatically for Business Critical accounts with a capacity contract; the answer doesn't depend on it.
- 04: a secure view with a `CASE` could also meet the need. The stem asks what to set on the table, among four policies.
- Rule 19: options reread without the stem by the writer only, no independent reader. The most exposed: 04 (the only option with two columns) and 09 (two options differ by one word).

## Documentation that contradicts itself
- Projection policies: the overview shows a query that returns `NULL`, but `CREATE PROJECTION POLICY` gives `FAIL` as the default of `ENFORCEMENT`. No question depends on the default.

## Left out
Join policies (recent, reports C-2 and Q-2b), tags with several values, anomaly detection, AI classification, Horizon Catalog (the half of 2.3.8 on the Trust Center is tested).

## Chapter 22, to check (not touched)
No error found in the points compared with the pages. Worth adding:
- Tags: the limit of 50 on a table is separate from a limit of 50 different tags on all its columns together.
- Projection policy: `ENFORCEMENT => 'NULLIFY'` returns `NULL` instead of an error.
- Trust Center: the page now lists two more packages, AI Security and Data Security.
- `ACCESS_HISTORY`: failed queries aren't recorded; they're in `QUERY_HISTORY`.

No error seen in the mock-exam questions of 2.3.1 to 2.3.8 (stems and options read, not the explanations).
