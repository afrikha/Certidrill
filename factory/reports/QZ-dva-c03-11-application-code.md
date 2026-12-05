# QZ-dva-c03-11-application-code

File: `content/dva-c03/quizzes/11-application-code.yaml` (10 questions, 3 multi). `npx tsx factory/check-quiz.ts dva-c03 11-application-code`: 0 problem(s), 0 warning(s).

Objectives: 1.1.7 (q1), 1.1.6 (q2), 1.1.5 (q3), 1.1.3 (q4), 1.1.2 (q5), 1.1.1 (q6), 1.1.4 (q7), 1.1.9 (q8), 1.1.8 (q9), 1.1.10 (q10).

## Pages fetched (2026-12-05)

DynamoDB low-level API; Kinesis Data Streams terminology and concepts; Filtering output in the AWS CLI; Retry behavior (SDKs and Tools reference); Lambda Invoke API reference; Create integrations for HTTP APIs; Transform API requests and responses for HTTP APIs; Kiro Specs; S3 Event message structure; Bedrock Inference using Converse API.

## Chapter or mock-exam points that are out of date or incomplete

- **SDK retries (chapter section "resilience", mock `dvac03-1a-total-max-attempts`, `dvac03-1a-boto3-adaptive-mode`).** The current "Retry behavior" page opens with a notice: the behavior it describes needs an opt-in, `AWS_NEW_RETRIES_2026=true`; without it the SDKs keep the pre-2026 behavior (backoff timing, quota costs, service defaults differ). Under the new behavior DynamoDB and DynamoDB Streams default to 4 max attempts, not 3. The chapter says "`max_attempts` 3" without the opt-in and DynamoDB nuance. Worth a sentence in the chapter; q4 avoids the numbers.
- **S3 event ordering.** The chapter doesn't mention that S3 notifications aren't guaranteed to arrive in event order, nor the `sequencer` key used to order the events of one key (tested in q9). Suggest adding one line in the event-driven section.
- Chapter states S3 notification delivery is "at least once, usually within seconds": not checked (not on the fetched Event message structure page).

## Doubts / facts not verified on a fetched page

- q9 distractor b: that two S3 events of the same key can carry the same `eventTime` is reasoning (millisecond resolution), not a documented statement; the page only designates `sequencer` as the ordering key.
- q3 distractors: `--page-size` (more calls, same total data) and `--no-paginate` (first page only) are standard CLI behavior, not on the fetched filtering page.
- q6: HTTP API private integrations to an internal ALB: the fetched integrations page lists private integrations as a type but the ALB detail is on a sub-page I didn't fetch.
- q10: assumes the Anthropic model's Marketplace subscription already exists (stated in the stem: another application already uses the model).
