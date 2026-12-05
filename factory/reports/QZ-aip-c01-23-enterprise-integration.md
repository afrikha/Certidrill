# QZ-aip-c01-23-enterprise-integration — report

File: `content/aip-c01/quizzes/23-enterprise-integration.yaml` (10 questions, 7 single / 3 multi; objectives 2.3.1–2.3.5 covered). `npx tsx factory/check-quiz.ts aip-c01 23-enterprise-integration`: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched 2026-12-05)
- Knowledge base sync is incremental (added, modified, deleted documents only); direct ingestion changes on an S3 data source are not written to S3 and can be overwritten at the next sync; do not run `IngestKnowledgeBaseDocuments` and `StartIngestionJob` together.
- Metadata filters (`equals`, `in`, `andAll`, `orAll`) and implicit filtering (filter generated from the query, Claude models).
- Inference profile prerequisites: grant on the profile and on the foundation model in each Region; `bedrock:InferenceProfileArn` condition to allow the model only through the profile.
- Global cross-Region inference: about 10 % cheaper than geographic; `aws:RequestedRegion` = `unspecified` for the global FM evaluation.
- `bedrock:GuardrailIdentifier` enforcement (applies to Converse, ConverseStream, InvokeModel, InvokeModelWithResponseStream).
- API Gateway: do not use API keys for authentication or authorization; usage plan limits are best effort.
- Lambda SQS event source maximum concurrency (2–1,000).
- Outposts: service link, local gateway, ECS/EKS/EC2/EBS/S3 on racks; Bedrock not among Outposts services.
- Flows: immutable versions, aliases, rollback by pointing the alias to a previous version; DRAFT and TSTALIASID.
- Application inference profiles: tags to track on-demand costs (cost allocation tags).

## Doubts / not verified
- Q10 option f: that `requestMetadata` appears only in invocation logs and not in billing data is from the chapter; not confirmed on a fetched page. Cost Explorer itself is not named on the inference profiles page (it refers to cost allocation tags in the Billing guide), so the stem says "cost reports".
- Q7: that a guardrail condition on the profile statement alone is enough when calling through an application inference profile is inferred from the two-grant model; no page shows that exact combination.

## Chapter / mock-exam remarks
- The KB pages now recommend "Amazon Bedrock Managed Knowledge Base"; the chapter's sync section does not mention it (fine for this chapter, but the retrieval chapters should check it).
- The metadata-filter page notes that `in` is best supported with OpenSearch Serverless and Neptune Analytics, and that managed knowledge bases don't support `startsWith`/`stringContains`; the chapter lists `in` without this caveat.
- Chapter says application inference profiles are "tagged for cost allocation" and the mock question `aipc01-2c-gateway-cost-attribution` names Cost Explorer: plausible (cost allocation tags), but the Bedrock page does not name Cost Explorer.
