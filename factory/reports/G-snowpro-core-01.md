# Report G-snowpro-core-01 — SnowPro Core, architecture

Date: 2026-12-29. 64 standalone questions, English only, prefix `snowprocore-x01-`, all in `architecture`. 49 single, 15 multi. Difficulty: 19 easy, 33 medium, 12 hard. None missing: 5 per objective, 4 for 1.2.5.

## Checks

- `CERT=snowpro-core npx tsx factory/validate.ts --prefix snowprocore-x01-`: 64 files, 0 problems.
- `npm run content:validate -- --cert snowpro-core --prefix snowprocore-x01-`: 0 problems, 0 warnings.
- `dups.py`: closest pairs compared by meaning. One draft was replaced (credits for a size and a duration, already asked in `snowprocore-1b-quarter-hour-on-2xl`). Closest pairs kept: `minimum-of-fourteen-days-for-two-tables` and `1a-minimum-above-the-table` (the new one turns on the transient table, which the account minimum doesn't touch); `twenty-four-credits-in-three-hours` and `1b-quarter-hour-on-2xl` (the new one goes from credits back to the size).
- Single questions: correct option at a/b/c/d 13/12/12/12 times, and the longest one in 10 of 49.
- Figures were computed again with a short script.

## Sources

Only `docs.snowflake.com`. No page refused access. A few guessed addresses returned 404 and weren't used.

## Deduced, not stated word for word

- `one-view-of-all-the-accounts`: the documentation says that the organization account requires Enterprise edition, and that each account has its own edition. That the other accounts can stay on Standard is deduced from these two facts.
- `account-dropped-nine-days-ago`: `UNDROP DATABASE` in a new account can't restore the databases of a dropped one (deduced from the scope of the command).
- `five-seconds-that-become-thirty`: the observed delay of 20 to 30 seconds is deduced from the process that runs about every 30 seconds.
- `space-of-a-dropped-column`: a clone doesn't free the space, because it shares the micro-partitions of its source.
- `quotes-around-three-names`: the search in the current schema is deduced from the rules on identifiers and on name resolution.
- `nine-years-added-to-a-table`: warehouse credits stay the same because the stem says that the reports run as before.

## Answers that rest on judgement

- `five-jobs-on-a-larger-size`: "likely to become much faster" follows the general advice of the documentation (large, complex queries and loads of many files), not a measure.
- `one-compressed-file-each-night`: "about the same duration" follows the rule that parallel loading is limited by the number of files.
- `reports-that-must-not-stop`: a minimum above 1 for availability is a recommendation of the documentation, not a guarantee.
- `table-rewritten-twenty-times-a-day`: this is the solution given by the documentation for large tables that change a lot. The stem adds that going back one day is acceptable.

## Likely to change

- Limits of interactive warehouses (5 seconds, no `CALL`).
- Maximum number of clusters for each size (`larger-clusters-but-fewer`).
- `RESOURCE_CONSTRAINT` values (`library-for-one-type-of-processor`): the 16 GB and 256 GB values are generally available; the preview value of 1 TB isn't used.

## Errors found elsewhere

- `CLAUDE.md` imports `@AGENTS.md`, but there is no `AGENTS.md` at the root of the repository.
- No error found in the existing questions or chapters of these objectives.
