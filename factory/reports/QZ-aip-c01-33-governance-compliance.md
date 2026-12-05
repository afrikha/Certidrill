# QZ-aip-c01-33-governance-compliance — report

File: `content/aip-c01/quizzes/33-governance-compliance.yaml` (10 questions, 8 single / 2 multi; 3.3.1 ×2, 3.3.2 ×2, 3.3.3 ×3, 3.3.4 ×3). `npx tsx factory/check-quiz.ts aip-c01 33-governance-compliance`: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched 2026-12-05)
- CloudTrail: InvokeModel/Converse(Stream) are management events (logged by default); data events (not logged by default, extra charge, advanced event selectors) for KnowledgeBase, FlowAlias (InvokeFlow), Guardrail (ApplyGuardrail incl. evaluations during inference), AgentAlias, InlineAgent, Prompt; filtering on `eventName` and `resources.ARN`.
- Guardrail enforcement: organization level (Bedrock policy, numeric version, resource-based policy, `BEDROCK_POLICY`) and account level (`PutEnforcedGuardrailConfiguration` per Region); organization, account and request guardrails all apply, most restrictive control wins; multiple Bedrock policies in the hierarchy resolve to one effective policy ("do not assume" additive); Automated Reasoning unsupported in enforcement.
- CreateModelCard: `SecurityConfig.KmsKeyId` for regulated workloads; statuses Draft/PendingReview/Approved/Archived (Archived = no more updates, still exportable); tags 0–50.
- CloudWatch Logs data protection: masks at ingestion only; Standard and Essentials classes; all egress points masked.
- Detect mode (NONE): returns detections in the trace without changing content; recommended to evaluate a guardrail before switching to BLOCK; denied topics support NONE on input and output.
- Judge metric Builtin.Stereotyping (stereotypes of any kind).

## Doubts / not verified
- Q10: the exact inheritance result of two Bedrock policies at root and OU (override with `@@assign`) is not documented on the fetched page beyond "resolved into one effective policy; do not assume additive". The explanation of option a says the baseline "could" be lost.
- Q7: whether guardrail CloudWatch metrics count detections in NONE mode is not stated on the fetched pages; the question relies on the trace instead.
- Q9: the closure of SageMaker Model Monitor and Clarify (July 30, 2026) comes from the profile and chapter, not from a page fetched in this task.
- Q8: SCP behavior (applies to administrators, not to the management account) is standard AWS Organizations behavior; no Organizations page fetched.

## Chapter / mock-exam remarks
- Chapter line 94 says "At run time, organization, account and request guardrails all apply": confirmed. The chapter should add that several Bedrock policies at different levels of the hierarchy are merged into one effective policy (the page warns not to assume they are additive); only the mock question on DescribeEffectivePolicy hints at it.
- Chapter line 57 lists `InvokeAgent`/`InvokeInlineAgent` as data events without resource types; page: `AWS::Bedrock::AgentAlias`, `AWS::Bedrock::InlineAgent`. The page also lists `AWS::Bedrock::Prompt` (RenderPrompt) and async invoke data events, absent from the chapter.
- Enforcement page: `DeleteGuardrail` is blocked by default for guardrails used in enforcement configurations; not in the chapter.
