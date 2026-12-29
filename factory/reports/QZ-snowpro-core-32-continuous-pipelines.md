# QZ-snowpro-core-32-continuous-pipelines: report (2026-12-28)

10 questions, English only, draft: 7 single, 3 multi (positions 3, 7, 10). Difficulty 1, 1, 2, 2, 2, then 3 five times. Objectives in order: 3.2.1, 3.2.3, 3.2.2, 3.2.4, 3.2.5, 3.2.4, 3.2.1, 3.2.2, 3.2.3, 3.2.5. `check-quiz.ts`: 0 problem, 0 warning.

## Sources
`docs.snowflake.com` only, pages read as Markdown with the default identity of curl (not WebFetch, to read the exact text). No refusal; four old addresses of the dynamic tables pages gave 404. No SQL statement was run: there is no account.

## Close to a mock-exam question (compared by meaning)
- 02: `six-changes-in-one-day` counts the rows of a stream after several changes. Here, one client only, and the question is about `METADATA$ACTION`.
- 06: `orders-at-any-time` asks for the `WHEN` condition. Here it's already there, and the task doesn't consume the stream.
- 07: `already-there-before-the-events` has `REFRESH` as the right answer, on a pipe that wasn't recreated. Here the pipe was recreated, and the same statement creates duplicates.
- 08: `line-to-send-again` asks which token to read. Here, the client doesn't read it, and the result must be computed.
- 09: `two-tables-fed-each-night` has the explicit transaction as the solution. Here it's given, with rows added by another session in the meantime.
- 10: `three-tables-in-a-chain` asks for the target lags to set. Here they're given, and one table has no dynamic table that reads it.

## Doubts
- 09: 20 and 5 are deduced from the documented rules (repeatable read; the offset moves to the start of the transaction). To run on an account before publication.
- 08: 1,100 is deduced from three documented facts: uncommitted rows are discarded when the channel is reopened, the token isn't used to prevent a second ingestion, and the client must handle the recovery. Named channels only; elastic channels, which are recent, aren't mentioned.
- 07: the page explains the duplicates of an unlimited `REFRESH` and of `COPY INTO`. That the two statements that resume a pipe add no old file is deduced from their description.
- 06: consuming the stream with an added `INSERT` isn't the only solution; the explanation also names a `MERGE` from the stream. That recreating the stream only moves the problem is deduced.
- 04: the page recommends serverless tasks for warehouses that are little used and for short tasks. No price is given, and the stem asks to pay for the actual use, not for the lowest bill.
- 03: high-performance architecture, named in the stem. The billing by volume, common to both services, isn't among the options (report C-3: newer than the exam guide).
- 10: `BY_SHOP` is filled at its creation because `INITIALIZE` is `ON_CREATE` by default.
- Rule 19: options reread without the stem by the writer only, no independent reader. The most exposed: 01, and 06 (two options differ by `INSERT` or `SELECT`).

## Left out
Privileges of serverless tasks (contradiction in `Introduction to tasks`, reports C-3 and Q-3b), `ADAPTIVE` and custom incremental refresh, elastic channels, advanced branching and the `TASK GRAPH` object, Snowpipe prices, auto-ingest from internal stages (preview).

## Chapter 32, to check (not touched)
No error found in the points compared with the pages. Worth adding or making clearer:
- Dynamic tables: "if nothing reads the table" should say "if no **dynamic table** reads it"; a view or a user query doesn't count (question 10).
- Tasks: when the task doesn't consume the stream, `SYSTEM$STREAM_HAS_DATA` stays `TRUE`, and the task runs each time (question 06).
- Streams: in a transaction, the offset moves to the start of the transaction, so changes committed meanwhile stay in the stream (question 09).
- Snowpipe Streaming: Snowflake doesn't use the offset token to refuse rows; exactly-once depends on the client (question 08).
- Task graphs: a suspended child is skipped, and the graph continues as if it had succeeded.
- Auto-ingest on S3: the page now lists SNS and EventBridge besides SQS.
- `SYSTEM$PIPE_FORCE_RESUME` is also needed after a change of owner of the pipe.

No error seen in the mock-exam questions of 3.2.1 to 3.2.5 (stems and options read, not the explanations).
