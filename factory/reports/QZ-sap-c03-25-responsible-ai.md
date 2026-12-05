# QZ-sap-c03-25-responsible-ai — report

File: `content/sap-c03/quizzes/25-responsible-ai.yaml` (10 questions, `single` x8, `multi` x2 at positions 8 and 10). Check: `npx tsx factory/check-quiz.ts sap-c03 25-responsible-ai` → 0 problem(s), 0 warning(s).

Objectives: 2.5.1 (q1, q4, q6, q9, q10), 2.5.2 (q3, q8), 2.5.3 (q2, q5, q7). The mock bank already covers most 2.5.x decisions (24 questions), so the quiz focuses on guardrail enforcement mechanics, callback timeouts and Express/Standard design.

## Pages fetched (2026-12-05)
- Bedrock: Apply cross-account safeguards with Amazon Bedrock Guardrails enforcements (union of org/account/request guardrails, Regional, numeric versions, included/excluded models, Automated Reasoning unsupported, Bedrock policies resolved into one effective policy).
- Step Functions: Discover service integration patterns (Express = Request Response only, HeartbeatSeconds → States.Timeout, new token after a timeout, same-account tokens).
- AgentCore: Features of AgentCore Identity (2LO vs 3LO, token vault with service-managed or customer managed KMS keys, API keys).
- Bedrock: Use the ApplyGuardrail API in your application (read, not used).

## Doubts / unverified facts
- q6: the enforcements page doesn't say explicitly that account-level enforcement covers every IAM principal; it says "all Amazon Bedrock model invocations from that account".
- q10: option a relies on AWS's warning that Bedrock policies attached at several levels are resolved into one effective policy ("do not assume that a guardrail attached higher in the organization is enforced in addition"); depending on the inheritance operators used, both configurations might survive, but the documented safe design is option b.
- q5: "a heartbeat restarts the heartbeat interval" is standard Step Functions behaviour but not stated on the fetched page.
- q8: that a credential provider for GitHub supports the authorization code grant is from the features page (GitHub listed among built-in providers, 3LO supported); customer managed key support is stated for the token vault.

## Chapter issues
- None found wrong. The chapter's statement that Express workflows can't wait for an approver is confirmed (Express supports only Request Response). The ApplyGuardrail page doesn't explicitly list third-party/self-hosted models as a use case (it says the API is decoupled from models); the chapter's wording is reasonable.
