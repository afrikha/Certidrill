# Q-snowpro-core-1d: report (2026-12-28)

42 questions, English only, draft, in `content/snowpro-core/questions/architecture/` (prefix `snowprocore-1d-`): 7 for each objective 1.4.2 to 1.4.7; 32 single, 10 multi; difficulty 13 easy, 21 medium, 8 hard.

Checks: `factory/validate.ts` 0 problem, `content:validate` 0 problem and 0 warning. `dups.py` at 0.6: no pair. At 0.25, two pairs with batch 1a (`request-without-warehouse` / `app-that-stores-cannot-open`, `cloud-services-on-sunday` / `what-the-monitor-has-seen`), and pairs inside the batch: shared vocabulary, different decisions. Compared by meaning with the 1.4.1 questions of batch 1c as they were on that day.

## Sources
`docs.snowflake.com` only, read as Markdown. No refusal; three guessed addresses gave 404. No sample question or practice test opened. No SQL statement was run: there is no account.

Some pages show a variable in place of a product name in their title. The titles "About Streamlit in Snowflake", "Understanding owner's rights and Streamlit in Snowflake apps", "Managing costs for Streamlit in Snowflake", "Overview of Snowflake CoWork" and "Cortex Analyst" were completed by us.

## Rule 19
The options were chosen as real tools for another need, and each explanation says when. No independent reader tested the batch without the stems, so there is no measured rate. Weakest points:
- the four multi questions that sort needs (`five-teams-five-needs`, `true-or-false-for-each-row`, `sales-tables-or-manuals`, `requests-from-five-colleagues`): the need is in the option, so someone who knows the subject can group them without the stem;
- `request-processed-elsewhere`: its options are statements that can be judged alone;
- `still-refused-after-the-grant`: the widest grant is the right one.

## Doubts
- `figure-read-once-a-month`: the page warns that a sleep timer shorter than 15 minutes may not work in an inactive tab. The stem therefore says that the page stays displayed.
- `two-tools-and-one-role`: the pages disagree on the privilege for a semantic view (`USAGE` or `SELECT`). The stem says that the role already has what it needs on it.
- `search-services-and-nothing-more`: rests on two pages (privileges, and `CREATE CORTEX SEARCH SERVICE`). `CORTEX_USER` would also work, but gives too much.
- `still-refused-after-the-grant`, `one-function-for-translators`: the account privileges for AI Functions are recent and may be newer than the exam. That `ACCOUNTADMIN` still works in the first one is an assumption of the stem. `AI_AGG` and `AI_SUMMARIZE_AGG` don't need the database role; the first question uses `AI_CLASSIFY` for this reason.
- `inference-and-metrics-for-testers`: the page names only ownership, `USAGE` and `READ` for the use of a model. That `MODIFY` isn't a privilege of models is deduced from this.
- `two-months-without-a-search`: "mainly" is deduced from the list of costs. Cloud services can add a little.
- `what-the-monitor-has-seen`: the 6 and 70 credits are invented figures. The page says that monitors don't follow AI services.
- `messages-classified-every-hour`: that four queries send the same text as one is deduced from the rule of billing for each row.
- CoWork and CoCo are recent product names. To check against the exam guide before publication.
- To compare with later batches: resource monitors and budgets (2.4), row access policies (2.2).

## Left out
Previews (`AGENTIC` mode, suspension of services), prices, model names, regions of each model, default value of `CORTEX_ENABLED_CROSS_REGION`, `CORTEX_MODELS_ALLOWLIST`, former product names, the claim that Cortex Analyst must be activated (the pages disagree).

## Deviations
`AGENTS.md`, named by `CLAUDE.md`, doesn't exist at the root of the repository.
