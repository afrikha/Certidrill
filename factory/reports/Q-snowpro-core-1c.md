# Q-snowpro-core-1c: report (2026-12-28)

49 questions, English only, draft, in `content/snowpro-core/questions/architecture/` (prefix `snowprocore-1c-`): 7 for each of 1.3.2 to 1.3.7 and 1.4.1; 38 single, 11 multi; difficulty 14 easy, 25 medium, 10 hard.

Checks: `factory/validate.ts` 0 problem, `content:validate` 0 problem and 0 warning. `dups.py` at 0.6: 0 pair. At 0.25, the pairs were compared by meaning with batches 1a and 1b (all 47 files of 1b were present, stems read): shared vocabulary, no shared decision found.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl. No refusal; a few guessed addresses gave 404. No sample question or practice test opened. No SQL or Python was run: there is no account.

## Rule 19
The options of the 38 single questions were exported without their stems and reread by the writer only, who knows the answers. This is not a measurement: an independent reader still has to test the batch (`factory/nostem.py`). The most exposed ones: `files-removed-by-a-script`, `one-folder-for-each-day`, `one-more-column-for-twelve-roles`, `rows-nobody-needs-on-the-client`.

## To correct in the course (not touched)
Chapter `13-storage-tables-views`: from the data types section on, the `objectives:` codes don't match `objectives.yaml`. Data types are marked 1.3.4 (should be 1.3.5), views 1.3.5 (should be 1.3.6), storage billing 1.3.6 (no 1.3.x objective), and hybrid tables, objective 1.3.4, are in the section marked 1.3.3. The questions follow `objectives.yaml`.

## Doubts
- `price-of-a-pen`: the rounding of 12.75 to 13 is documented for `CAST` when the scale is too small. That an `INSERT` does the same is deduced.
- `twenty-characters-for-a-city`: the error for a value that is too long is also documented for a cast, not for an `INSERT`.
- `analyst-who-only-reads`: the pages say that a temporary table doesn't need `CREATE TABLE` on the schema. That the other privileges listed are enough is deduced.
- `rows-refused-by-a-standard-table`: `CHECK` is enforced too, but newer in the documentation; the question doesn't use it, and the explanation only says that `NOT NULL` is enforced.
- `requests-for-the-sessions-table`: masking policies on hybrid tables follow from "data governance works out of the box" on the hybrid tables page; no page read names masking policies.
- `table-known-to-glue`: with credentials provided by the catalog, no external volume is needed. The stem excludes this case.
- `files-removed-by-a-script`: that Time Travel can't help when the files are gone is deduced from the way snapshots work.
- `before-the-wrong-update`: the limits of Time Travel on hybrid tables can change. To check again before publication.
- Close to other objectives: stages (3.1.x), streams and pipes (3.2.x), Time Travel and Fail-safe (5.1.x), materialized views (4.2.5). Compare with the later batches.

## Left out
Snowpark-optimized warehouses (batch 1b), Parquet Direct (preview), dynamic tables as an answer, `DECFLOAT`, prices, limits in TB or requests per second of hybrid tables, resuming a new task (kept for 3.2.4).
