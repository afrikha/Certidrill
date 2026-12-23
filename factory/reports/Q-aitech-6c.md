# Q-aitech-6c — questions for 6.4.1 and 6.5.1 (2026-12-23)

## Result
- 33 files in `content/aitech/questions/agents/`, prefix `aitech-6c-`: 6.4.1 = 18 (`hitl-`), 6.5.1 = 15 (`map-`).
- Types: single 24, multi 6, dragdrop 2, ordering 1. Difficulty: easy 10, medium 17, hard 6. Exhibits: 14 (42 %, above the third asked; kept because they carry the deciding facts).
- Correct positions of the `single`: a 5, b 7, c 6, d 6. The correct option is strictly the longest in 5 of 24.
- `shuffle: false` on 3 questions (steps, rows, times in order).
- `CERT=aitech npx tsx factory/validate.ts --prefix aitech-6c-`: 0 problem. `content:validate`: 0 problem, 0 warning.

## Sources read
| Page | Read as | Used for |
|---|---|---|
| https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/what-is-agentic-ai.html | WebFetch extracts, one call | taking part in decisions against supervising |
| https://genai.owasp.org/llm2026/llm032026-excessive-agency/ | curl, passages by keyword | approval of high-impact actions, reversible ones alone, authorization in logic, escalation |
| https://genai.owasp.org/llm2026/llm012026-prompt-injection/ | curl, passages by keyword | exact action shown, approval fatigue, three abilities, valid schema with harmful content |
| https://genai.owasp.org/llm2026/llm072026-misinformation/ , https://genai.owasp.org/llm2026/llm102026-improper-output-handling/ | curl, passages by keyword | false output trusted, tool calls checked before execution, output validated before the next system |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14 | curl, passages by keyword | automation bias, override, stop |
| https://blogs.cisco.com/learning/beyond-the-chatbot-how-agentic-frameworks-change-network-engineering | curl, passages by keyword | approval before anything is applied |
| https://modelcontextprotocol.io/specification/2026-07-28/server/tools | curl, passages by keyword and the section on errors | input and output schemas, errors that let the model correct its call |
| https://datatracker.ietf.org/doc/html/rfc8259 , https://datatracker.ietf.org/doc/html/rfc3339 | curl, passages by keyword | no leading zeros in a number, `null`; offset and UTC |

## Figures (invented, recomputed)
- `hitl-hundred-minutes`: 18 × 3 = 54; 12 × 3 = 36; total 90 of 100; row C 90 more (180); 300 × 3 = 900.
- `hitl-transfer-rule`: 40 of 51 wrong answers in 90 questions, limit 100; the group "not sure" has 120.
- `hitl-ready-for-samples`: 60/2,400 = 2.5 %; 1/320 = 0.3 %; 9/1,500 = 0.6 %; 2/900 = 0.2 %.
- `hitl-five-minute-cancel`: 1 + 2 = 3 minutes, limit 5.
- `hitl-proposal-first`: 37 of 40 in 3.5 minutes (36 and 4 required).
- `map-berth-utc`: 23:40 + 5 h = 04:40 the next day.
- `map-unanswered-ratings`: 12/3 = 4.0; 12/5 = 2.4; 18/5 = 3.6; 14/5 = 2.8.
- `map-fault-codes`: 0.2 % of 30,000 = 60. `map-dd-operations`: 68 °F = 20 °C.
- `map-tank-quote`: 55 % of 20,000 = 11,000 liters = 11 m3; × 1,150 = 12,650 euros.

## Doubts
1. **6.5.1 has no official definition.** No question asks for the difference between mapping and transformation; each shows a fault or a fixed rule. The references support the principle (schemas, checks before a call, JSON and time formats), not the exact case.
2. **Company rules are in the stem**, because no official page states them: an approval covers only the values shown (`hitl-corrected-invoice`), conditions for leaving approval (`hitl-ready-for-samples`), one ability removed or approval (`hitl-tenant-emails`).
3. **`hitl-transfer-note` and `hitl-dd-correct-control`**: the content of a handover note, the deputy and the trainee are design reasoning. The deciding facts are in the stem or the targets; the references are only near the subject.
4. **Model or program (`map-fault-codes`, `map-container-reference`)**: the observed results in the stem decide.

## Overlap to watch
- `hitl-approved-true` (approval declared by the model) is near `aitech-2b-def-approval-screen` (screen that differs from the call) and `aitech-6a-des-payslip-tool` (value from the sign-in); the decisions differ.
- `hitl-tenant-emails` is near `aitech-2b-def-multi-after-obedience`: same kind of agent, but here a stated rule decides.
- `map-lund-chairs` is near `aitech-1b-resp-valid-record-wrong-date` (content check after a valid format).
- `map-tank-quote` has the same kind of fault as the trace of chapter 66 (unit not converted), with another unit and a second plausible correction.
- `hitl-hundred-minutes` uses the reasoning of the time table of chapter 65 with other figures and another rule.
- No file of `aitech-6b-` existed when this batch was compared: compare its MCP and orchestration questions at the correction pass.

## Chapter to complete / correct
None.

## Access and rules
- One WebFetch call to www.cisco.com, alone in its message. No refusal on any site; the other sites read with `curl` and its own User-Agent.
- No instruction addressed to an AI was noticed in the parts read. Pages kept in the private scratch folder only.
- No git command, no sub-agent.
