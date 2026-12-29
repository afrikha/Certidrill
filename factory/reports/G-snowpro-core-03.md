# G-snowpro-core-03: report (2026-12-29)

40 questions, English only, draft, in `content/snowpro-core/questions/governance/` (prefix `snowprocore-x03-`): 4 for each of 2.1.1 to 2.1.4, 2.2.1 to 2.2.3 and 2.3.1 to 2.3.3; 31 single, 9 multi; difficulty 12 easy, 20 medium, 8 hard. None missing.

Checks: `factory/validate.ts` 0 problem. `dups.py`: no pair with the same decision at 0.6; the closest one, at 0.60, is `addresses-of-one-domain` and `2b-statements-on-a-hidden-column` (`NULLIFY` keeps the query running; the older question is about refused statements). At 0.25, the closest pairs were compared by meaning. Right answers of the single questions: a 8, b 6, c 9, d 8. The right option is the longest in 6 of 31.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl. No refusal; four guessed addresses gave 404. No sample question or practice test opened. No SQL was run: there is no account.

## Rule 19
The options were written and reread by the writer only. An independent reader still has to test them without their stems (`factory/nostem.py`).

## Deduced results
- `visits-joined-with-campaigns`: the rule on the rows taken from the protected table is documented with an example; the counts 4 and 8 were computed with a script. In the example of the page, the remainder group is displayed with 1 protected row for a minimum of 2, although another sentence announces `NULL` in every field in that case. The question avoids this: its remainder group has 3 rows for a minimum of 3.
- `one-policy-below-another-above`: the order is documented; the value `***-01` was computed.
- `two-days-back-with-fewer-rights`: the current mapping table is documented; 300 is deduced.
- `stars-in-every-part-of-the-query`: that the policy applies in `GROUP BY` and to a copy is documented; the single group is deduced.
- `three-ways-to-copy-orders`, `owner-counts-its-own-invoices`, `addresses-of-one-domain`: the rules are documented; the row counts are deduced.
- `four-requests-and-one-endpoint`: request 3 combines two documented rules (private endpoint rules have no effect on public requests; the IPv4 rule then decides).
- `table-of-the-other-role`: the refusal of `CLONE` and `CREATE VIEW` is deduced from the rule that creation uses the primary role.
- `policy-set-during-the-session`: the immediate enforcement is documented for the policy property; the refused query is deduced.

## Answers that rest on judgement
- `billing-figures-for-the-platform-team`: the direct grant to `SYSADMIN` works too. The stem asks for the recommendation of Snowflake.
- `one-colleague-for-the-prototype`: the stem excludes a new role, which would be another valid way.
- `tables-that-do-not-exist-yet`: a policy on each column would work but isn't needed.

## To check again before publication
- `one-more-account-for-the-group`: `ORGADMIN` can also create accounts and is being phased out. It isn't among the options.
- `one-colleague-for-the-prototype`: the list of privileges that a user can receive may grow.
- `two-fields-in-an-old-tool`, `token-that-opens-one-door`: the rules of programmatic access tokens change often.

## Left out
Join policies (recent), the default enforcement of projection policies and the default idle time of session policies (the pages contradict each other), database roles granted to users, temporary role grants.

## Errors found elsewhere
None in the content. `CLAUDE.md` refers to `AGENTS.md`, which doesn't exist at the root of the repository.
