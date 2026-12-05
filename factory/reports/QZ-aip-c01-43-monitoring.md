# QZ-aip-c01-43-monitoring — report

File: `content/aip-c01/quizzes/43-monitoring.yaml` (10 questions, 7 single / 3 multi; objectives 4.3.1–4.3.6 covered). `npx tsx factory/check-quiz.ts aip-c01 43-monitoring`: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched 2026-12-05)
- Custom metrics with PutMetricData (up to 30 dimensions; OpenTelemetry recommended for new implementations).
- CloudTrail: InvokeModel/Converse(Stream) are management events; data events (not logged by default, charged): `InvokeAgent`, `Retrieve`/`RetrieveAndGenerate` (`AWS::Bedrock::KnowledgeBase`), `InvokeFlow`, `RenderPrompt`, `ApplyGuardrail`, async/bidirectional model calls (`AWS::Bedrock::Model`); `inferenceRegion` vs `awsRegion`.
- Model invocation logging: off by default, same account/Region destinations, bodies over 100 KB to S3 (for CloudWatch Logs only if a large-data S3 location is set), `requestMetadata` the only caller-supplied field.
- Knowledge base log delivery: `APPLICATION_LOGS`, resource statuses `RESOURCE_IGNORED`, `EMBEDDING_FAILED`, `INDEXING_FAILED`, `PARTIALLY_INDEXED`, `status_reasons`.
- AgentCore observability: session propagation with `X-Amzn-Bedrock-AgentCore-Runtime-Session-Id` (or `session.id` baggage), Transaction Search one-time setup, `DISABLE_ADOT_OBSERVABILITY`.
- Evaluation metrics: `Builtin.Correctness` / `Completeness` consider a supplied reference response; `Faithfulness` is measured against the prompt context.
- Amazon Macie: managed data identifiers (PII, financial, credentials), recurring discovery jobs, findings to EventBridge.

## Doubts / not verified
- Q3: the invocation logging page does not say what happens to bodies over 100 KB when only CloudWatch Logs is configured; the stem avoids asserting it and the answer only relies on the documented large-data S3 option.
- Q5: that the header propagation links a supervisor and sub-agents into one session is inferred from the session-propagation guidance; the page has no dedicated multi-agent section.
- Q10 option b (output diffing by embedding similarity) is chapter guidance, not an AWS page feature.
- The KB logging page title used ("Monitor knowledge bases using CloudWatch Logs - Amazon Bedrock") is the one used elsewhere in the bank; the fetch tool showed a reformatted heading.

## Chapter / mock-exam remarks
- CloudTrail page: `inferenceRegion` is documented in stream-completion events (`serviceEventDetails` / `AdditionalEventData.additionalEntries`, event type `AwsServiceEvent`) for streaming calls; the chapter (and the cross-Region page) write `additionalEventData.inferenceRegion`. Stream-completion events must be excluded when counting invocations (filter `eventType` = `AwsApiCall`); the chapter does not mention it.
- CloudTrail data events also include `InvokeInlineAgent`, `InvokeModelWithBidirectionalStream`, `StartAsyncInvoke`/`GetAsyncInvoke`; the chapter's list is partial (fine for the exam).
- Invocation logging covers only `bedrock-runtime`; calls through the `bedrock-mantle` endpoint are not captured — not in the chapter.
- The KB logging page's own example query for metadata update failures filters on `DELETION_FAILED` (likely a doc error; `METADATA_UPDATE_FAILED`).
