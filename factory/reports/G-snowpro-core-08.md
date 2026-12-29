# G-snowpro-core-08: report (2026-12-29)

40 questions, English only, draft, in `content/snowpro-core/questions/collaboration/` (prefix `snowprocore-x08-`): 4 for 5.1.1, 3 for each of 5.1.2 to 5.1.5, 4 for each of 5.2.1 to 5.2.6; 31 single, 9 multi; difficulty 12 easy, 20 medium, 8 hard. None missing.

Checks: `factory/validate.ts` 0 problem; `content:validate` 0 problem, 0 warning. `dups.py`: no pair at 0.6. At 0.25, the closest pairs were compared by meaning; none has the same decision. Right answers of the single questions: a 8, b 8, c 8, d 7. The right option is the longest, or tied for the longest, in 6 of 31.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl. No refusal; six guessed addresses gave 404. No sample question or practice test opened. No SQL was run: there is no account.

## Rule 19
The options were written and reread by the writer only. An independent reader still has to test them without their stems (`factory/nostem.py`).

## Deduced results
- `the-report-of-three-nights-ago`: `UNDROP` by ID, the refusal when the name is taken and the failure before the creation of the table are documented. The complete scenario is deduced.
- `retention-cut-from-thirty-to-ten`: the rule is documented with other numbers (10 days reduced to 1).
- `four-tables-to-make-cheaper`: the saving (the Fail-safe column) is deduced from the rules of transient tables.
- `order-numbers-with-gaps-after-a-test`: the shared sequence and the new default are documented; the gaps in production are deduced.
- `daily-backup-of-a-replaced-table`: the advice is documented; that the policy brings nothing for the replaced table is deduced from the internal ID.
- `versions-that-reach-the-second-account`: the page gives the same example (loads every 10 minutes, hourly refresh); "one version for each refresh" rephrases it.
- `invoice-for-ten-thousand-queries`: the rules are documented with other prices. $400 was computed: 50 + 9,000 x 0.05 = 500, limited to 400.
- `hourly-for-one-listing-daily-for-the-other`: the shared setting is documented; using a second database is deduced.
- `two-suppliers-in-one-query`: that a reader account uses only the data of its creator is documented; the need for a full account is deduced.

## Answers that rest on judgement
- `failover-refused-during-a-refresh`: waiting is safer, because cutting a refresh that copies data can leave the target in an inconsistent state. The stem says that the company wants to fail over now.
- `forty-members-who-give-and-receive`: Snowflake presents the data exchange as the choice when private listings don't fit. Private listings aren't among the options.
- `one-backup-for-a-lawsuit`: a manual copy of the backup would also keep the data. It isn't among the options.

## To check again before publication
- `no-room-for-one-more-reader-account`: the limit of 75 and the 7 days are default values that may change.
- `five-statements-in-a-reader-account`: the list of refused commands grows from time to time.
- `planning-tool-with-its-own-website`: "Connected App" is a recent name for this type of product.
- `listings-that-cannot-be-copied-by-hand`: manual replication remains possible for free and trial listings today.

## Left out
Non-secure functions in shares, resharing, third-party accounts, open data sharing, paid private listings and the provider profile of a free private listing (the pages contradict each other or are recent). Backups of transient tables, Iceberg and hybrid tables (rules that change). Automatic Clustering on a clone, row access policies on a clone and temporary tables at the end of a session are already tested in other domains.

## Errors found elsewhere
None in the content. `CLAUDE.md` refers to `AGENTS.md`, which doesn't exist at the root of the repository.
