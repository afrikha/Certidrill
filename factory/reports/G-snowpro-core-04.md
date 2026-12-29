# Report G-snowpro-core-04 — SnowPro Core, governance (2.3.4 to 2.4.5)

Date: 2026-12-29. 40 standalone questions, English only, draft, prefix `snowprocore-x04-`, all in `governance`: 4 for each objective. None missing. 31 single, 9 multi. Difficulty: 12 easy, 20 medium, 8 hard.

## Checks

- `CERT=snowpro-core npx tsx factory/validate.ts --prefix snowprocore-x04-`: 40 files, 0 problem(s).
- `npm run content:validate -- --cert snowpro-core --prefix snowprocore-x04-`: 0 problems, 0 warnings.
- `dups.py` at 0.6: no pair with this batch. At 0.25, only the closest pairs were compared by meaning, not the whole list. Three drafts were dropped because their decision already existed: the 10 % deduction of cloud services over several days (`1a-cloud-services-on-sunday`), statements that need no warehouse (`1a-statements-without-warehouse`), grouping by `QUERY_PARAMETERIZED_HASH` (`4a-one-query-for-each-order-number`).
- Single questions: correct option at a/b/c/d 8/6/8/9 times, and the longest one in 5 of 31. All stems have 70 words or fewer (code and tables not counted). Figures were computed again with a short script.

## Sources

Only `docs.snowflake.com`. No page refused access. Two guessed addresses returned 404 and weren't used. There is no account: no statement was run.

## Deduced, not stated word for word

- `quota-raised-after-the-suspension`: 400 credits. The page says that a change of quota doesn't affect the used credits and that the warehouse can run again; the calculation is ours.
- `tag-set-on-a-schema-only`: the rule "inherited tags are not propagated", applied to a view and a dynamic table in another database.
- `two-views-with-another-value-nearby`: two rules of the page (manual before propagated, propagated before inherited), combined.
- `another-mask-since-tuesday`: the page says that `OBJECT_MODIFIED_BY_DDL` includes statements that specify a masking policy on a column. A replacement is treated as such a statement.
- `who-depends-on-orders`: the page lists dynamic tables and streams as referencing objects. That a file doesn't appear is deduced from the purpose of the view.
- `rows-sent-to-a-partner-api`: the page lists external network access among the features with transfer costs. That the function adds warehouse compute and no serverless line is deduced from the way functions run.
- `old-version-of-the-company-key`: "two months" is enough for the new version to be in use, given the 30-day rotation.
- `six-codes-in-a-column`, `five-forecasts-for-one-budget`, `account-budget-in-mid-may`, `cost-of-a-faster-budget`: documented rules applied to our own figures.

## Answers that rest on judgement

- `high-share-of-cloud-services`: "likely causes", from the list of patterns of the documentation.
- `three-new-files-among-millions`: "reduces the most". The documentation recommends a date prefix; the other options don't touch the list of files.
- `budget-that-acts-by-itself`: a resource monitor could suspend the warehouses, but on another total. The stem insists on the total with the pipes.
- `two-hundred-thousand-tiny-queries`: "most likely reason". The limit is "about 100 ms" in the documentation.
- `unusual-day-without-any-rule`: the built-in detection is meant, not the optional anomaly monitors.

## To check before publication, likely to change

- Trust Center: the content of Security Essentials, and the fact that the status of a detection can't be managed ("currently").
- The factor of 12 for a budget with a one-hour interval, and the default threshold of 110 %.
- Inconsistency in the documentation: one page says that `INFORMATION_SCHEMA` queries use only cloud services, another that a warehouse must be running. No question depends on it.
- `email-for-the-head-of-the-lab`: the general section also asks each user to enable notifications in the profile. The section on non-administrators asks only for the verified address and `NOTIFY_USERS`, which the question follows.

## Closest pairs with the first series

- `account-budget-in-mid-may` / `2c-budget-born-on-the-twenty-first`: both are about data added afterwards. Here, the account budget; there, a tag compared with a direct addition.
- `table-with-an-obscure-name` / `2c-tables-that-nobody-has-named`: what the search reads, instead of which feature to choose.
- `inside-one-information-schema` / `2c-needs-for-the-shared-database`: the scope of one Information Schema; a dropped table is a wrong option here.

## Weakest options

- `home-of-the-root-key` and `only-the-essentials-are-active`: someone who knows the subject can sort the options without the stem.
- No independent reader tested the batch without the stems.

## Errors found elsewhere

None noted. The existing questions were read for their decisions, not audited.
