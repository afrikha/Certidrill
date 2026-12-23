# Q-aitech-6a — questions report (2026-12-23)

34 questions in `content/aitech/questions/agents/`, prefix `aitech-6a-` (`ga-` = 6.1.1, `des-` = 6.2.1).

| | Result |
|---|---|
| Objectives | 6.1.1: 17; 6.2.1: 17 |
| Types | single 25, multi 6, dragdrop 2, ordering 1 |
| Difficulty | easy 10, medium 17, hard 7 |
| Right answers (single) | a 5, b 6, c 8, d 6 |
| Correct option strictly the longest | 4 of 25 single; 8 more share the greatest length with another option |
| Exhibits | 12 |

Check: `CERT=aitech npx tsx factory/validate.ts --prefix aitech-6a-` → `0 problem(s)`.

## Figures recomputed

- `ga-claims-by-group`: 1,000 x 0.01 = 10; 1,000 x 0.08 = 80; 800 x 0.01 + 200 x 0.08 = 24; 800 x 0.08 + 200 x 0.01 = 66.
- `des-exit-for-expensive-case`: 6.10 + 6.40 + 7.20 + 6.30 + 6.90 + 5.10 = 38.00; 220 s = 3:40; 12.50 after step 2.
- `des-test-result-and-path`: 184, 190, 192 and 178 of 200 = 92, 95, 96 and 89 %.
- `des-thirty-five-tools`: 3 % of 1,000 = 30 requests, limit 50.

All measures in the exhibits are invented test results of fictitious companies.

## Sources read

- www.cisco.com, as WebFetch extracts: `what-is-an-ai-agent.html`, `what-is-agentic-ai.html`, `ai-security-reference-architecture.html`, `agent-tokenomics.html`.
- With `curl`: OWASP LLM03, LLM06 and LLM07 (2026), read in full; OWASP AI Agent Security Cheat Sheet, read in large part. OWASP LLM01 and LLM08, the MCP `server/tools` page and arXiv 2210.03629 were downloaded, read at most in part, and are not cited.

## Doubts

- The Cisco pages give no rule for choosing between one model call, fixed steps and an agent. The choice in the `ga-` questions rests on requirements or measures given in the stem.
- `des-slot-lost-between-steps`: the order "book, then cancel" is reasoning. No page read says it; the cited pages only cover rollback and checks of the current state. The stem gives the deciding facts (two slots allowed, cancelled slot taken within seconds).
- `des-five-thousand-lines` and `des-two-booking-tools`: no page read describes the effect of long results or unclear descriptions on the choice of the model. The stem gives the measured result for the first; for the second, the cause is read from the exhibit.
- `des-loan-extension-order`: the order of the events rests on the stem (check before any change, effect seen before going on).
- Near neighbors, with another decision:
  - `ga-five-hundred-identical-runs` and `aitech-6b-orch-same-four-agents-every-time` (fixed order carried out by code: the closest pair, to compare in the correction pass);
  - `des-limit-reached-supplier` and `aitech-6b-auto-forty-pages-updated` (honest final report);
  - `des-rota-board-rights` and `aitech-2b-def-stock-connector` (read-only rights);
  - `des-address-change-pending` and `aitech-2b-err-update-status` (state read in the system).

## Chapter to complete / correct

None.

## Access and rules

- Four WebFetch calls to www.cisco.com, each alone in its message. No refusal on the other sites.
- No instruction addressed to an AI was followed in the pages read.
- No git command, no sub-agent. Pages and scripts are in the private scratch folder.
