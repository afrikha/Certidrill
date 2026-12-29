# QZ-snowpro-core-11-platform-editions: report (2026-12-28)

10 questions, English only, draft: 7 single, 3 multi (positions 7, 9, 10). Difficulty 1, 1, 2, 2, 2, then 3 five times. Objectives in order: 1.1.1, 1.1.4, 1.1.6, 1.1.5, 1.1.3, 1.1.1, 1.1.2, 1.1.6, 1.1.4, 1.1.5. `check-quiz.ts`: 0 problem, 0 warning.

## Sources
`docs.snowflake.com` only, pages read as Markdown with the default identity of curl (not WebFetch, to read the exact text). No refusal; a few guessed addresses gave 404. No SQL statement was run: there is no account.

## Close to a mock-exam question (compared by meaning)
- 04: `five-analysts-same-files` has the opposite need (no Git, shared files).
- 05: `one-change-breaks-a-report` is in the opt-out period, and enabling the bundle in a test account is a wrong option there. Here, the testing period makes it the right answer.
- 07: `above-enterprise` also asks what exceeds Enterprise, with private connectivity as its answer. Here, the answers are the customer-managed key and Client Redirect, and the traps are periodic rekeying and replication.
- 08: `minimum-above-the-table` tests the minimum; here no minimum is set.
- 09: `same-name-two-statements` and `tool-that-quotes-names` each test one of the rules combined here.

## Doubts
- 06: the pages say that queries with many joins have high compilation times, and that compilation belongs to cloud services. That fewer joins shorten it is deduced; the stem says "the most likely". The times are invented.
- 09: the results are deduced from the rules on the search path, the two dots and quoted names.
- 10: the page says that `ALTER SESSION` is supported only in a request with several statements, and shows this exact use with `QUERY_TAG`. That a value set on the user reaches the SQL API sessions is deduced from the levels of the parameter. The request field `parameters` may be a third way: it isn't an option, and the stem doesn't say that there are only two ways.
- 03: `UNSET` isn't an option, because the pages don't name the level to which the value returns.

## Chapter 11, to check (not touched)
- Releases: the page now separates a daily release, for early access accounts only, from the weekly release for all accounts. It also has four stages; the last two are both for Enterprise and higher. The chapter describes one weekly full release and three groups. No question depends on it.
- Bundles: the chapter says that after the opt-out period "you can no longer switch it off". True for the bundle, but Snowflake Support can still disable a single change for a time.
- Replication: "Replicating a database or a share works in every edition" is right. Worth adding: replicating other account objects (users, roles, warehouses) needs Business Critical.
