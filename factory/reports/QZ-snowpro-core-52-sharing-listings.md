# QZ-snowpro-core-52-sharing-listings: report (2026-12-28)

10 questions, English only, draft: 7 single, 3 multi (positions 8, 9, 10). Difficulty 1, 1, 1, 2, 2, then 3 five times. Objectives: 5.2.1 (01), 5.2.2 (04, 08), 5.2.3 (02, 07), 5.2.4 (03), 5.2.5 (05, 09), 5.2.6 (06, 10). `check-quiz.ts`: 0 problem, 0 warning.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl, not with WebFetch. No refusal; one guessed address gave 404. No sample question opened. No SQL statement was run: there is no account.

## Close to other questions (compared by meaning)
- 01 and `5b-finance-role-in-the-share`: the opposite case. There the provider used database roles, here direct grants, so the answers differ.
- 04 and `5b-rows-of-another-account`: same kind of view. There, predict a count in a simulation; here, find why a new consumer sees nothing.
- 07 and `5b-queries-of-the-workshop`, `5b-three-hundred-credits-a-month`: who pays, and where the monitor goes, are tested there one by one. Here, a sum with a monitor that only notifies.
- 08 and `5b-prices-from-a-second-database`: `REFERENCE_USAGE` is in both. There, the list of grants; here, the choice between the share and a database role.
- 09 and `5b-share-refreshed-in-frankfurt`: contents of the group here, step after the refresh there. `qz-51-04` also says that roles need Business Critical.
- 10: `a-partner-on-another-cloud`, `customers-in-common` and `three-hundred-credits-a-month` test three of the four partners one by one. Here they are weighed together against six plans.

## Doubts
- 04: no page describes this failure. The empty result is deduced from the join in the sample script of "Use secure objects to control data access".
- 05: "as soon as possible" doesn't mean at once; the copy takes some time. The page recommends the triggered refresh for the end of a load.
- 06: the pages give several ways to open a table to an app (reference, direct grant, database role). The option says "gives the app access" and doesn't choose one.
- 07: cloud services credits and serverless features are left out; the stem speaks of warehouse credits only.
- 08: the question doesn't depend on whether `IMPORTED PRIVILEGES` also opens the objects of a database role (doubt already noted in Q-5b): the managers may see everything.
- 09: that the owner's role isn't needed is read from the documented examples, which replicate databases and shares only.
- 10: that a monitor of the supplier's account can't follow a reader account is read from "all of these tasks must be performed in the reader account" and from the definition of an account monitor.
- Rule 19: options reread without the stem by the writer only, no independent reader. Weakest points: 08 (`c` and `d` are errors for anyone who knows database roles) and 10 (`f`).

## Chapter and mock exam
- The chapter doesn't say that a replication group must contain every database read by a shared view, not only the one that holds it. Worth adding in "Reaching other regions and clouds"; question 09 rests on it.
- The chapter says that the customer grants privileges to a Native App, but not that the app has no access to the customer's tables by default. Worth adding.
- The chapter now mentions `MANAGE SHARE TARGET`: the remark in Q-5b is settled.
- `GRANT <privilege> ... TO SHARE` still says that only secure functions can be shared and that resharing is impossible, against the other pages. No question depends on it.
- No error found in the mock-exam questions of 5.2.1 to 5.2.6 (stems, options and answers read, not the explanations).

## Left out
Resharing, non-secure functions, `MANAGE SHARE TARGET`, open data sharing, third-party accounts, data exchanges, paid private listings, share restrictions of Business Critical accounts, free-form SQL in clean rooms, prices, region lists.

## Deviations
Pages read with curl instead of WebFetch. Position 3 has difficulty 1, as the brief allows. `AGENTS.md`, named by `CLAUDE.md`, doesn't exist at the root of the repository.
