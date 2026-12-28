# Q-snowpro-core-3a: report (2026-12-28)

56 questions, English only, draft, in `content/snowpro-core/questions/loading/` (prefix `snowprocore-3a-`): 7 for each of 3.1.1 to 3.1.7 and 3.2.1; 43 single, 13 multi; difficulty 17 easy, 29 medium, 10 hard.

Checks: `factory/validate.ts` 0 problem, `content:validate` 0 problem and 0 warning. `dups.py` at 0.6: one pair inside the batch, `one-bad-row-in-the-second-file` (bulk load, answer 0) and `three-files-in-a-pipe` (Snowpipe, answer 2,000). It's intended: same data, two defaults of `ON_ERROR`, two answers. At 0.25, the pairs from 0.29 up that involve this batch were compared by meaning; those between 0.25 and 0.28 were not all reread: no shared decision found with batches 1a to 1d, 2a, 2b, and the files of 2c present at that time.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl. No refusal. No sample question or practice test opened. No SQL was run: there is no account.

## Rule 19
The options of the 43 single questions were exported without their stems and reread by the writer only, who knows the answers. This is not a measurement: an independent reader still has to test the batch (`factory/nostem.py`). The most exposed ones: `images-that-partners-cannot-open`, `files-still-in-the-bucket`, `before-the-first-load`, `twenty-rows-added-to-the-file`, `a-file-older-than-the-table` (in the last two, the answer is the sum of two other numbers).

## Doubts
- `three-engineers-one-table`, `two-reasons-to-leave-the-table-stage`: the documentation says that only the owner role can stage files on a table stage. The questions rest on this, not on loading a second table from it.
- `corrected-price-list`: the PUT page also says that unmodified duplicates are ignored and that `OVERWRITE` isn't recognized on Google Cloud. The stem therefore says AWS and a corrected file.
- `four-addresses-for-a-new-stage`: that a stage on the parent of the allowed folders is refused is deduced from "the URL must align with the allowed locations".
- `integration-created-a-second-time`: recreating the stage would also restore the link. It isn't among the options.
- `two-thousand-files-in-four-hours`: "about two hours" with a larger warehouse is deduced from the rule on parallel files, not a documented figure.
- `ninety-gigabytes-of-json`: the page says "100-250 MB (or larger)". The other options are far from this range (1 MB, 10 GB, 30 GB).
- `emptied-then-loaded-again`, `rows-deleted-by-mistake`: the pages of `TRUNCATE TABLE` and `DELETE` state the effect on the load metadata. Chapter 31 doesn't mention it: worth adding.
- `changes-made-by-the-load`: the page lists what evolution does and says that types don't change. That it neither drops nor renames a column is deduced.
- `four-hundred-files-at-two`: "almost nothing" ignores the cloud services credits of the load.
- `files-uploaded-by-an-application`: automatic loading from internal stages is a preview on AWS. The stem says Azure. To check again before publication.
- `same-name-two-days-later`: `COPY INTO` or a recreated pipe would also load the file. The stem excludes both.

## Left out
Error logging for `COPY INTO`, `INFER_NESTED_TYPES` (as an answer), `CHECK` constraints, Iceberg load modes, Snowpipe prices, Snowpipe Streaming (3.2.2), the upload dialog of Snowsight (in batch 1a).

## Deviations
None on the counts and types. Hard questions: 18 % instead of 20 %.
