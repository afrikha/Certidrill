# Report G-snowpro-core-07 — questions, second series, SnowPro Core

40 questions written out of 40, prefix `snowprocore-x07-`, all in `performance/`: 5 for each of 4.2.5 and 4.3.1 to 4.3.7. None is missing.

## Counts and checks

- Types: 31 single, 9 multi (two answers each). Difficulty: 12 easy, 20 medium, 8 hard.
- `CERT=snowpro-core npx tsx factory/validate.ts --prefix snowprocore-x07-`: 40 files, 0 problem(s).
- Right answers of the single questions: a 8, b 8, c 8, d 7. The right option is the longest one in 1 of 31.
- `dups.py` at 0.6: one pair, `only-the-large-totals` and `totals-that-can-be-added-again` (0.63). They share the SQL setting only: the first asks how to work around `HAVING`, the second which queries can be rewritten. At 0.25, the closest pairs were compared by meaning; three questions were rewritten with another setting.
- The options were reread without the stems by their author, not by a separate reviewer. `customers-shared-by-two-brands` and `the-laptop-that-went-silent` remain the easiest to guess from the names of the functions.

## Sources

Only `docs.snowflake.com`, read on 2026-12-29. No page refused access.

## Unverified facts

No Snowflake account was available, so no SQL statement was run. These points come from reading several pages together, not from one sentence of the documentation:

- `the-delete-clause-that-comes-second`: the page of `MERGE` says that an unreachable clause returns an error. That nothing changes is deduced.
- `three-inserts-and-a-failure`: the page on procedures says "not necessarily rolled back"; the exact result comes from the rules of autocommit.
- `replaced-and-then-rolled-back`: the page of `INSERT` says that `OVERWRITE` stays inside the current transaction; the effect of `ROLLBACK` is deduced.
- `an-hour-to-refresh-one-folder`: the explanations of the wrong options (larger warehouse, directory table disabled and enabled again) are deduced from the billing and refresh pages.
- `what-the-callers-should-pass`: the recommendation is documented; the reasons given against the three other functions are deduced.

## Deduced results (to run in an account during the review)

- `every-level-of-the-label`: 7 rows (counted with a script)
- `two-sales-on-the-same-day`: 60 (computed with a script)
- `two-counts-of-the-same-badge`: 7 and 4
- `a-name-used-by-a-table-already`: 8
- `a-floor-for-the-kiosks-only`: 5 rows, 3 columns
- `more-rows-asked-than-stored`: 320
- `replaced-and-then-rolled-back`: 100
- `two-new-prices-for-one-product`: 12 or 15
- `one-median-for-each-store`: the query was built on the model of the documentation and wasn't run

## Answers that rest on judgement

- `two-elements-that-deserve-a-column`: the documentation recommends separate columns for dates kept as strings and numbers inside strings. The word "most" excludes the native values, for which it calls the performance "very similar".
- `two-views-and-no-direct-query`: the documentation advises clustering the views when the table is almost never read directly; the choice of the two columns is a consequence.
- `a-library-written-in-c-sharp`: the stem excludes handler code in Snowflake, because a Python function with external access could also call the service.
- `python-code-for-one-single-run`: a temporary procedure needs no privilege either; the words "with a single statement" exclude it.

## Left out on purpose

Automatic refresh of the directory table of an internal stage (preview), Scala functions (labelled preview in `CREATE FUNCTION`), restricted caller's rights, default choice of Gen2, prices.

## Errors found elsewhere

- `CLAUDE.md` refers to `AGENTS.md`, which does not exist at the root of the repository.
- No error found in the existing questions read for these eight objectives.
