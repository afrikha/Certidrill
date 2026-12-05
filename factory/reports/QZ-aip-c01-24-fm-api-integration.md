# QZ-aip-c01-24-fm-api-integration — report

File: `content/aip-c01/quizzes/24-fm-api-integration.yaml` (10 questions, 8 single / 2 multi; objectives 2.4.1–2.4.4 covered). `npx tsx factory/check-quiz.ts aip-c01 24-fm-api-integration`: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched 2026-12-05)
- InvokeModel runs inference for text, images and embeddings (model-specific JSON body); Converse works with models that support messages.
- Converse needs `bedrock:InvokeModel`, ConverseStream needs `bedrock:InvokeModelWithResponseStream`; the AWS CLI doesn't support ConverseStream; stream events; `ToolUseBlockDelta.input` is a String.
- SQS message size 1 MiB; Extended Client Library stores the payload in S3.
- SDK retry: `AWS_MAX_ATTEMPTS` / `max_attempts`, value counts the first request; `standard`, `adaptive`, `legacy`; 20-second max backoff.
- API Gateway throttling: stage/method throttling applies to all callers without API keys; usage plan limits are per API key; 429.
- Request validation: required parameters (presence only) and JSON Schema draft 4 body; 400 before the integration.
- REST response streaming: `HTTP_PROXY`/`AWS_PROXY` only, default `BUFFERED`, no caching, no content encoding, no VTL response transformation, 15-minute streams, idle 5 min (Regional/private) or 30 s (edge-optimized).
- Choice state: first matching rule, `Default`; Step Functions optimized Bedrock integration (`InvokeModel`, body up to 256 KiB, `Input`/`Output` S3).

## Doubts / not verified in this session
- Q4 option c: Lambda asynchronous invocation retries range (0–2) is from memory.
- Q7: the direct API Gateway → SQS AWS service integration returning the message ID was not checked on a fetched page (well-known pattern, also in the chapter).
- Q9 option a: "intelligent prompt routing chooses between models of one family" comes from the chapter and other mock questions; the prompt-routing page was not refetched. Q9 also assumes the classification result can be read from the InvokeModel task output by a Choice state (the connect-bedrock page doesn't state the response format explicitly).
- A REQUEST Lambda authorizer not receiving the body could not be verified (page did not render), so it was not used.

## Chapter / mock-exam remarks
- **SDK retry defaults changed in 2026**: the Retry behavior page now says its described behavior requires opting in with `AWS_NEW_RETRIES_2026=true` until it becomes the default; without it, SDKs keep pre-2026 behavior (different backoff timing, retry quota costs and service-specific defaults). The chapter states "default maximum attempts is 3" without this caveat; boto3's pre-2026 default mode was `legacy`, whose defaults differ. The mock questions on `adaptive`/`standard` should be rechecked against this.
- InvokeModel / ConverseStream API pages now say the permission is needed "on both the inference target and the project" (`projectIdentifier`, default project). Neither the chapter nor the mock questions mention Bedrock projects.
- REST streaming: the page says the first 10 MB is not bandwidth-restricted and beyond that the stream is limited to 2 MB/s, and that streaming works on all REST endpoint types; the chapter's "beyond the 10 MB payload limit" is right but omits the bandwidth cap.
- The connect-bedrock page example uses JSONata (`Arguments`); the chapter's Step Functions JSON uses JSONPath (`Parameters`) — both valid, no change needed.
