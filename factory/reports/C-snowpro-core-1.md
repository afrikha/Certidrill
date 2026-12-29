# C-snowpro-core-1 — chapters 00, 11, 12, 13 (2026-12-28)

English only, draft. `check-cert.ts` on the four chapters: referential OK, 0 problem. `dups.py snowpro-core 0.6 40`: 0 questions, 0 close pairs (no `questions/` folder yet, so there were no stems to read). The SQL examples were not run: no Snowflake account.

## Sources
docs.snowflake.com only, about 100 pages read as Markdown with curl's own User-Agent; no refusal, only 404s on guessed addresses. No sample questions, practice assessment or third-party site opened. The official exam guide was not read.

## Not verified
- 100 questions, 115 minutes, question types and domain weights: third-party figures taken from the blueprint. Chapter 00 labels them "to confirm on the official exam page".
- COF-C03, its date and the 750 pass mark: taken from the architect's report, not checked again.
- Renamings (Snowflake Intelligence to CoWork, Cortex Code to CoCo): the pages show the new names, none states the change. Left out of these chapters.
- Immutability of micro-partitions: inferred from several pages, not stated in one sentence on the micro-partitions page.
- `2026_08` in chapter 11 is an illustrative bundle name; `acmeorg` and the table names are invented.
- Storage example of chapter 13 (100 / 100 / 700 GB) and the credit calculations of chapter 12: our own arithmetic from the documented rules.

## Documentation that contradicts itself or old material
- Gen2 as the default generation: the warehouse overview and the Gen2 and CREATE WAREHOUSE pages disagree. No default stated; don't ask about it.
- `CHECK` is now enforced on standard tables, as `NOT NULL` is. Older material says only `NOT NULL`. Don't write a question whose answer is "only NOT NULL".
- Multi-cluster maximum: up to 300 clusters according to size (10 in Snowsight). Don't use 10 as the general limit.
- ORGADMIN is being phased out for GLOBALORGADMIN: prefer stems that don't depend on the choice.
- Interactive warehouses: suspension after 1 hour at the earliest and 1 hour billed at least per start, unlike the usual 60 seconds.
- Adaptive warehouses (Enterprise, selected regions, generally available in 2026): one paragraph only. Too recent to be a right answer.

## Left out on purpose
Prices, Gen2 credit rates, region lists, preview features, query acceleration defaults on new warehouses.

## Deviations
- Chapter 00 has no objective and adds two sections to the model: "Reading SQL in a question" and "Facts that have changed".
- Chapter 00 states Certidrill's thresholds (810, no domain under 670), as in the blueprint.
- `references: []` in `course.yaml` not touched. Candidates under docs.snowflake.com/en/user-guide: intro-key-concepts, intro-editions, warehouses-overview, warehouses-multicluster, tables-clustering-micropartitions, tables-temp-transient, views-introduction.
