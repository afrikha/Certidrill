# QZ-aip-c01-32-data-security-privacy — report

File: `content/aip-c01/quizzes/32-data-security-privacy.yaml` (10 questions, 8 single / 2 multi; 3.2.1 ×4, 3.2.2 ×3, 3.2.3 ×3). `npx tsx factory/check-quiz.ts aip-c01 32-data-security-privacy`: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched 2026-12-05)
- Bedrock endpoint services: `bedrock` = control plane, `bedrock-runtime`, `bedrock-agent` (build-time), `bedrock-agent-runtime`, `bedrock-mantle`, FIPS endpoints; private DNS avoids code changes (vpc-interface-endpoints).
- Model invocation logging disabled by default; same-account, same-Region destinations; SSE-KMS key policy must allow `bedrock.amazonaws.com` `kms:GenerateDataKey` with `aws:SourceAccount`/`aws:SourceArn`; the logged `input` always contains the original request regardless of guardrail intervention (model-invocation-logging, guardrails-sensitive-filters).
- Sensitive information filters: separate `inputEnabled/inputAction` and `outputEnabled/outputAction`; BLOCK, ANONYMIZE, NONE; `toolUse.input`, `toolResult`, `toolSpec` not evaluated.
- Macie: automated sensitive data discovery (continuous, Macie samples) vs discovery jobs (chosen buckets, sampling depth, one-time or recurring).
- Lake Formation data filters: row filter + excluded columns = cell-level security; enforced by Athena, EMR, Redshift Spectrum.
- CloudWatch Logs data protection: masking at ingestion only, `logs:Unmask`, all egress points masked, account- and log-group-level policies.
- Pinecone credentials through a Secrets Manager secret ARN; with a customer managed key, the knowledge base service role needs decrypt permission (knowledge-base-setup).

## Doubts / not verified
- Q8: that input ANONYMIZE sends the masked prompt to the model is implied by the sensitive-filters page ("masking applies to content sent to the inference model"), not stated in one sentence.
- Q6: the data-filtering page does not list AWS Glue ETL among enforcing engines, so the scenario uses Athena. The chapter says Glue enforces Lake Formation grants (line 58); this is not confirmed on the fetched page.
- Q9: the exact API field for Pinecone (`credentialsSecretArn`) is not named on the page for Pinecone; the question avoids the field name.

## Chapter / mock-exam remarks
- Chapter (line 81) says invocation logs keep responses unmasked when a guardrail masked them; the fetched page states it explicitly for the `input` field. Consistent, but the page is precise about `input` only.
- The invocation-logging page states that calls through `bedrock-mantle` are not captured by model invocation logging; the chapter's endpoint table lists `bedrock-mantle` without this caveat (worth a sentence in 3.2.1 monitoring).
- Chapter line 58 (Glue enforces Lake Formation grants): verify on the Lake Formation integrated-services page.
