# QZ-gcp-paa-11-low-code-agents — end-of-chapter quiz

File: `content/gcp-paa/quizzes/11-low-code-agents.yaml` (10 questions, English only, 8 single + 2 multi in positions 8 and 10).
Check: `npx tsx factory/check-quiz.ts gcp-paa 11-low-code-agents` → 0 problem(s), 0 warning(s); `npm run content:validate -- --cert gcp-paa` → 0 problem(s).

Objectives: 1.1.1 (Q1, Q2, Q6, Q7, Q10), 1.1.2 (Q4, Q8), 1.2.1 (Q3), 1.2.2 (Q5, Q9). The 82 mock-exam questions of these objectives cover almost every decision in the chapter; the quiz tests decisions they don't (Flash vs Pro, non-consumed condition routes, prompt vs designer for Cloud sources data stores, `primary_goal`, the file types each parser supports, flow-level condition routes evaluated only on the start page, callback vs flow vs LLM split, few-shot overfitting with a price tool, video segment indexing with start times, intent consumption with a route that has no target).

## Pages fetched (2026-12-01)
State handlers (Dialogflow CX); Instructions (CX Agent Studio); Flow-based agents (CX Agent Studio); Parse and chunk documents (Agent Search); Create a chat agent (Gemini Enterprise); Introduction to connectors and data stores; Video understanding (Agent Platform, partial: the excerpt showed limits and a "summary with chapters and timestamps" example, not the offsets/fps section).

## Doubts and unverified points
- Q9 assumes Gemini can return topic segments with start times. The fetched part of the video page shows only an example prompt for a summary with chapters and timestamps. No explicit feature statement was read.
- Q4: the docs define `role` as the core function and `primary_goal` (inside `persona`) as the main objective. The distinction is thin. The stem says that `role` is already written, so the answer can't be confused.
- Q6 distractor d relies on "agent-level route groups disallow routes that transition to a non-symbolic page" (handler page). The chapter does not state this.

## Chapter issues (no edit made)
- The chapter says "routes on the flow's start page are flow-level: their intent routes stay in scope on every page". It should also say plainly that flow-level **condition-only** routes and groups are evaluated only while the start page is the current page. This is a classic trap.
- Not in the chapter: numbered `sys.no-match-N` / `sys.no-input-N` handlers at the flow level apply on every page unless the page defines its own numbered handler (handler page). Also missing: `END_FLOW_WITH_CANCELLATION` / `_FAILURE` / `_HUMAN_ESCALATION`, and the restriction on agent-level route groups.
- Workflow Builder (Create a chat agent page): uploaded knowledge files share a combined 800,000-token limit. Google advises a connected data store for large libraries (for example documents over 100 pages). Starter prompts show at most three at random. The chapter has neither point.
- Federated search: the query is sent to every enabled third-party backend, which "can link the query with your identity" (connectors page). The chapter does not mention this privacy point. The mock bank tests it (`gcppaa-1b-federation-query-privacy`).
- Parse and chunk: the digital parser also accepts TXT, and the layout parser does not. The layout parser has an "exclude HTML content" option. Bring-your-own parsed document and chunks are in Preview. The chapter is correct as written; these are only omissions.
