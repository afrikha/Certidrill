# G-snowpro-core-02: report (2026-12-29)

60 questions, English only, draft, in `content/snowpro-core/questions/architecture/` (prefix `snowprocore-x02-`): 5 for each objective 1.3.3 to 1.3.7 and 1.4.1 to 1.4.7. None missing. 46 single, 14 multi; difficulty 18 easy, 30 medium, 12 hard.

Checks: `factory/validate.ts` 0 problem, `content:validate` 0 problem and 0 warning. `dups.py` at 0.6: one group contains a question of this batch (`after-the-move-away-from-glue`), next to two COPY questions on another subject. At 0.25: shared vocabulary, different decisions in the pairs read (part of the list was read, not all of it). Correct single answers: a 11, b 12, c 11, d 12. The correct option is the longest in 8 of 46 single questions. All stems have 70 words or fewer, code not counted.

## Sources
`docs.snowflake.com` only, read as Markdown. No refusal; a few guessed addresses gave 404. No sample question or practice test opened. There is no account: no SQL or Python was run.
Some pages show a variable in place of a product name in their title. The titles with "Apache Iceberg™", "Cortex Analyst" and "Cortex Analyst Verified Query Repository" were completed by us.

## Deduced results (not run)
- `a-reminder-six-months-later`: same case as an example of the page, with another date. The display format is assumed, without fractions.
- `fr-does-not-fit`: the error comes from the default length of `CHAR`; its message isn't quoted.
- `two-tables-named-regions`, `a-table-that-is-never-created`, `a-new-column-behind-a-stored-view`: deduced from the rules on the pages.
- `searches-that-use-the-index`: that `LIKE '%eau'` can't use the index is deduced from the list, which names prefix patterns only.
- `a-service-that-can-not-be-created`: the page says that Snowflake tries to turn change tracking on. That the attempt fails for a role that doesn't own the table is deduced.
- `where-the-photos-must-be`: the page lists the stages that aren't supported. The two correct ones are deduced from this, with the default encryption of `CREATE STAGE`.
- `an-empty-pool-over-the-weekend`: deduced from the billed states and `MIN_NODES`.

## Answers that rest on judgement
- `orders-that-wait-at-noon`: "first", from the best practices for hybrid tables.
- `two-ways-into-the-same-table`: search optimization isn't among the options, so that only one answer can be defended.
- `tickets-in-an-outside-application`: a stored procedure as a custom tool could also work. It isn't among the options.
- `numbers-that-tell-too-much`: the page also proposes random identifiers. The explanation says so.
- `one-model-for-each-team`: the stem says that the default access to all models was removed. The older allowlist parameter is being withdrawn and isn't mentioned.

## To check before publication
- Recent items that may be newer than the exam: catalog-linked databases, Fail-safe on Snowflake storage for Iceberg, restricted caller's rights in Streamlit, MCP connectors, web search, CoCo CLI, experiments.
- `three-new-wishes-for-an-agent`: Data to Chart is available by default today.
- `prompts-that-stay-in-europe`: the list of regions of `AWS_EU` was read on 2026-12-29. London has its own value and isn't in it.

## Closest pairs with the first series
- `prompts-that-stay-in-europe` / `1d-requests-that-stay-at-home`: a continent instead of one region; `DISABLED` is a correct value in both.
- `a-service-that-can-not-be-created` / `1d-notes-of-one-author`: both use `ATTRIBUTES`; here, a statement that fails and change tracking.

## Weakest options
- `pairs-for-a-score`, `columns-to-group-the-sales-by`, `searches-that-use-the-index`: someone who knows the subject can sort the options without the stem.
- No independent reader tested the batch without the stems.

## Left out, already tested elsewhere
Column dropped under a materialized view, materialized view on an external table, consumption and net effect of a stream, append-only streams, overlapping task runs, table stages, external access integrations, `CURRENT_ACCOUNT` in shared views (objectives 3.x, 4.2.5 and 5.2).

## Errors seen elsewhere
- `CLAUDE.md` cites `AGENTS.md`, which doesn't exist.
- Documentation: the Iceberg conversion page says that Snowflake can't write to a table before its conversion, and the overview says that writes are supported for some external catalogs. No question rests on it.
