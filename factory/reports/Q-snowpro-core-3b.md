# Q-snowpro-core-3b: report (2026-12-28)

52 questions, English only, draft, in `content/snowpro-core/questions/loading/` (prefix `snowprocore-3b-`): 7 for each of 3.2.2 to 3.2.5, 6 for each of 3.3.1 to 3.3.4; 40 single, 12 multi; difficulty 16 easy, 26 medium, 10 hard. Correct option of the single questions: a 10, b 9, c 10, d 11.

Checks: `factory/validate.ts` 0 problem, `content:validate` 0 problem and 0 warning. `dups.py` at 0.6: no pair with this batch. At 0.25, the pairs with batches 1a to 3a were compared by meaning: shared vocabulary, no shared decision found. All 56 stems of 3a present were read.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl. No refusal. Guessed addresses that gave 404: `data-load-snowpipe-streaming-overview` (old address), `dynamic-tables-comparison`, `ecosystem-etl`, `ecosystem-bi`, `ecosystem-all`, `data-sharing-streams`, `scim`, `tables-iceberg-catalog-integration` and a few others. No sample question or practice test opened. No SQL, Python or Spark was run: there is no account. The addresses cited in the questions all answer 200.

## Rule 19
The options of the 40 single questions were exported without their stems and reread by the writer only, who knows the answers. This is not a measurement: an independent reader still has to test the batch (`factory/nostem.py`). After this reading, five questions were rewritten because the correct option shared the most elements with the others: `an-email-sent-by-hand-only`, `three-tables-in-a-chain`, `ten-minutes-after-one-hour`, `three-years-of-files-then-more`, `customers-without-an-order`. The most exposed ones that remain: `changes-for-two-teams`, `two-tables-fed-each-night`, `new-address-for-a-customer`, `where-the-connector-runs`, `line-to-send-again`.

## Contradictions in the documentation
- `Introduction to tasks`: the text mixes up `EXECUTE TASK` and `EXECUTE MANAGED TASK`; the privilege tables are clear and were followed (`what-the-task-owner-needs`).
- `Triggered tasks`: `TARGET_COMPLETION_INTERVAL` is said to be required for a serverless triggered task, but one example does without it. `orders-at-any-time` uses a warehouse, so it doesn't depend on this.

## Doubts
- `six-changes-in-one-day`: the result, 4, is deduced from the rules on net changes. To run once on an account.
- `a-run-of-seven-minutes`: the skipped time is documented; 10:10 is deduced from the CRON expression.
- `eight-files-then-six`: the result is deduced from the description of `OVERWRITE`; the names of the files are given in the stem.
- `forty-sensors-in-order`: one channel for each source partition is documented; its use for sensors is an application of it. Elastic channels, which are recent, aren't mentioned.
- `a-thousand-rows-minus-ten`: `ON_ERROR = CONTINUE` applies to the high-performance architecture, the one that the documentation now describes first.
- `new-address-for-a-customer`: a dynamic table on the staging table would also work. It isn't among the options, and the explanation says "for example".
- `two-tables-fed-each-night`: a second stream would also work. The stem says that the team keeps one stream.
- `five-requests-for-one-pipeline`: a dynamic table can be refreshed by an outside scheduler (`SCHEDULER = DISABLE`). The request is therefore about a stored procedure at a fixed hour, not the hour alone.
- `three-years-of-files-then-more`: a frequent `COPY INTO` could also load the new files. The option that contains it fails on the old files, because `ALTER PIPE … REFRESH` is limited to seven days.
- `a-message-to-a-slack-channel`: Python code with external access would also reach the webhook. The stem excludes it, and the explanation says so.
- `a-stream-that-became-stale`: if `SYSTEM$STREAM_HAS_DATA` returns `FALSE` on an empty stream, it also keeps the stream from becoming stale. The question says that only `SELECT` statements read it.
- `read-without-a-copy`: Parquet Direct (preview) isn't concerned, the files are CSV.
- Limits that can change: 250 MB for each file in Snowsight, 36 hours for the internal transfer of the Spark connector.

## Left out
- Third-party ingestion tools (objective 3.3.4): the documentation read only gives a general page on partners, with no criterion of choice. No question depends on them.
- Auto-ingest on Google Cloud Storage: asked in 3a. `COPY INTO` on a half-idle warehouse: asked in 3a. An external table alone on rarely read files: asked in 1c.
- Preview or very recent features: elastic channels, custom incremental dynamic tables, advanced branching of task graphs, Parquet Direct, error tables. Also version 4 of the Kafka connector and prices.
- `NULL` and empty text in exported CSV files: the description of `EMPTY_FIELD_AS_NULL` for an export is unclear.
