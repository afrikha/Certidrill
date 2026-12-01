# QZ-gcp-paa-52-secure-behavior — end-of-chapter quiz

File: `content/gcp-paa/quizzes/52-secure-behavior.yaml` — 10 questions (8 single, 2 multi at positions 9 and 10), English only. Objectives: 5.2.1 (q1, q3, q4, q6, q7, q9), 5.2.2 (q2, q5, q8, q10). Difficulty 1,1,2,2,2,3,3,3,3,3.
Check: `npx tsx factory/check-quiz.ts gcp-paa 52-secure-behavior` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-01)
Agent Identity overview (IAM docs) and Agent Identity overview (Agent Platform govern docs); Delegate authorization with Service Extensions; Model Armor overview; Agent Identity auth manager overview; adk.dev "Get action confirmation for ADK Tools"; adk.dev "Loop template workflow agent" (the H1 of the loop agents page, used as the reference title).

## Doubts and unverified points
- **Least-privilege intersection** for delegated calls (chapter, identity-propagation section) is **not** stated on either Agent Identity overview page fetched; deliberately not tested. The "Identity delegation architecture" page the chapter cites could not be located by search with the fetch budget.
- **"Which identity IAM / Context-Aware Access evaluate on autonomous egress"**: the pages only say PAB on the agent identity is evaluated on egress and that a Google-managed CAA policy enforces mTLS/DPoP binding. Not tested.
- **q6**: ADK tool confirmation is placed on a GKE agent with in-memory sessions on purpose, because the feature doesn't support `VertexAiSessionService` (so an Agent Runtime agent using Agent Platform Sessions would be a contested answer). Semantic governance "Preview" comes from the profile/chapter.
- **q8**: the claim that service accounts can be impersonated by holders of Service Account Token Creator is general IAM knowledge, not re-fetched; the Agent Identity page states agent identities "can't be impersonated" and allow no long-lived keys.
- **q10**: "employees aren't allowed to modify `ops_stats`" is a stated scenario constraint; the BigQuery role is left generic (no role name).

## Chapter issues (not edited)
- Safety-layers table: Model Armor sensitive data **basic** mode is inspection only and covers a fixed set of types (credit card numbers, US SSNs, Google Cloud API keys) — chapter agrees. OK.
- Human-in-the-loop section: the chapter says tool confirmation is "available in Python; marked experimental in TypeScript, Go and Kotlin" — matches adk.dev. The adk.dev page also says Java supports `require_confirmation`; TypeScript has no flag (logic written in `execute`). The chapter could mention that Agent Runtime deployments using `VertexAiSessionService` can't use tool confirmation, which is a real design conflict for 5.2.1 (already flagged in C-gcp-paa-3).
- LoopAgent: the chapter's `max_iterations` advice is now verified (Python default `None`, loop stops only on escalation).
- Delegate authorization page: no launch-stage banner; ingress max one `CONTENT_AUTHZ`, egress max four policies regardless of profile, `REQUEST_AUTHZ` first — chapter correct.
