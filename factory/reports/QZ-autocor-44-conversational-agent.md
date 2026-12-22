# QZ-autocor-44-conversational-agent — end-of-chapter quiz, AUTOCOR chapter 44

`content/autocor/quizzes/44-conversational-agent.yaml`: 10 questions, `draft`, English only, all for objective 4.4.1. `npx tsx factory/check-quiz.ts autocor 44-conversational-agent` → 0 problem(s), 0 warning(s).

Types: 1–4 single, 5 multi (two) (difficulty 1, 1, 2, 2, 2); 6 dragdrop, 7 single, 8 single, 9 ordering, 10 multi (three), all difficulty 3.

## Decisions tested, compared with the mock-exam batch 4d

- New: number of model requests for one tool call (1), system prompt sent only once (2), one history shared by several chat rooms (3), a reply that claims a change without a tool call (4), unknown outcome after a timeout on a write (7), history window that separates calls from their results (8).
- Closest pairs, to compare in review:
  - 3 and `autocor-4d-history-reset` (opposite defects: history shared too widely, history lost);
  - 4 and `autocor-4d-grounding-prompt` (4 asks what happened on the switch, not which prompt to write);
  - 5 and `autocor-4d-rag-standards` (5 needs live state and a document together, and excludes stale copies of both kinds);
  - 6 and `autocor-4d-orchestrator-guardrails` (6 adds the adapter and the device account, and a server shared by several agents);
  - 7 and `autocor-4d-call-timeout` (what to do after the timeout, not how to set it);
  - 8 and `autocor-4d-context-remedies-multi` (how to cut the history, not whether to);
  - 9 and `autocor-4d-approval-default` / `autocor-4d-ord-approval` (9 traces a strict `== "y"` test and a rejected call);
  - 10 and `autocor-4d-loop-turn-limit` (10 is about writes executed in the last turn).

## Verified

- Pages of modelcontextprotocol.io, gofastmcp.com and genai.owasp.org fetched on 2026-12-22; titles come from the HTML `<title>`.
- The exhibits of questions 7, 9 and 10 were extracted from the quiz file and run with FastMCP 4.2.10, a scripted model and in-memory tools. The messages, the number of requests and the executed calls match the answer keys. For question 7 the timeout was shortened to 0.5 s: `MCPError` is raised with and without `raise_on_error=False`, and the tool finished its work after each timeout.
- Question 8: the five windows (current one and the four options) were run on 300 random sessions with one to three calls per reply. Only the correct option gives no refused and no incomplete request.
- The other Python exhibits (2 and 3) were parsed only.

## Points to know

- Question 8: the rule of the LLM service (HTTP 400 for a tool result without its call) is a condition given in the stem, not a claim about a provider. The MCP client tutorial says that every requested call needs a matching result.
- Questions 2 and 3 follow from the conditions of the stem. The tutorial they cite shows the message list sent with each request, not these two defects.
- Question 7: `allocate_prefix` and the IPAM are generic. No product behavior is claimed.

## Chapter

- Section "Approval, limits": add that a `call_tool()` timeout raises `MCPError` even with `raise_on_error=False`, so the loop must catch it (https://gofastmcp.com/docs/clients/tools), and that the outcome of a timed-out write is unknown (https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/cancellation). Question 7 relies on both points, and its stem and exhibit show the exception.
- Section "The tool-calling loop": calls of the last turn are executed, but their results are not sent to the model for that question, and the fixed message "Stopped: tool-call limit reached." hides executed writes. Suggested: list the executed calls in the message.
- Section "Memory": "keep the last N turns" should say that the cut falls on a question, never between a tool request and its result.
- The sentence "the model cannot request a tool it was never shown", already listed in `FIX-autocor-bank-ai-2.md`, is unchanged; no answer depends on it.

No error found in the 4d mock-exam questions that were read.
