# Q-snowpro-core-5b: report (2026-12-28)

30 questions, English only, draft, in `content/snowpro-core/questions/collaboration/` (prefix `snowprocore-5b-`): 5 for each of 5.2.1 to 5.2.6; 23 single, 7 multi; difficulty 9 easy, 15 medium, 6 hard.

Checks: `factory/validate.ts` 0 problem, `content:validate` 0 problem and 0 warning. `dups.py` at 0.6: one pair inside the batch, `five-lines-for-a-share` and `prices-from-a-second-database` (same SQL vocabulary; one tests when accounts can be added, the other the grants for a view over two databases). At 0.25, read by meaning. The stems of batch 5a on replication, regions and shares were also read: no shared decision found.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl. No refusal; four guessed addresses gave 404. No sample question or practice test opened. No SQL was run: there is no account.

## Rule 19
The options of the 23 single questions were exported without their stems and reread by the writer only, who knows the answers. This is not a measurement: an independent reader still has to test the batch (`factory/nostem.py`). The most exposed ones: `customers-in-common`, `three-hundred-credits-a-month`, `corrected-at-nine`, `a-partner-on-another-cloud`.

## Doubts
- `no-provider-profile-yet`: two passages say that a free private listing needs no provider profile. The privilege table of "Create and publish a listing" gives an approved profile for "Publish a listing", without this exception. The question follows the explicit passages.
- `finance-role-in-the-share`: that `IMPORTED PRIVILEGES` doesn't open objects shared through a database role is read from the description of the two options, not from a sentence that says it.
- `rows-of-another-account`: the count is deduced from the description of the session parameter.
- `prices-from-a-second-database`: the need for `USAGE` on the schema of the view comes from the steps of the pages, not from a documented error.
- `three-companies-and-their-usage`: "no usage metrics for a direct share" comes from the comparison table of the sharing overview.
- `stock-joined-with-own-orders`: a third-party account created by the supplier's organization (recent) is also a full account, so the answer holds.
- `one-owner-one-table-one-runner`: editions come from the clean room pages. A Standard account can use its own data without policies; the stem has the retailer offer its table to others.

## To check in the course (not touched)
Chapter `52-sharing-listings` says that the provider needs `ACCOUNTADMIN` or `CREATE SHARE`. The pages now add that `CREATE SHARE` doesn't let a role add accounts: this takes ownership of the share and `MANAGE SHARE TARGET`. No question depends on it.

## Left out
Resharing and non-secure functions (pages disagree), `MANAGE SHARE TARGET`, open data sharing and third-party accounts (recent), data exchanges, paid private listings as an answer (approval needed), Business Critical share restrictions, prices and region lists.

## Deviations
None.
