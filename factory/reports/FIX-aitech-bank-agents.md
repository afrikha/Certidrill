# FIX-aitech-bank-agents — correction pass, domain `agents` (2026-12-23)

116 questions read in full (6a 34, 6b 49, 6c 33). 7 files changed; types, difficulty, objectives and ids kept. Checks: `factory/validate.ts` for the three prefixes and `content:validate`: 0 problem, 0 warning.

## Changed files

| File | Change | Source |
|---|---|---|
| `aitech-6b-orch-same-four-agents-every-time` | Rewritten. Same decision as `aitech-6a-ga-five-hundred-identical-runs` (fixed order run by code) and also as `aitech-5a-wf-six-checks`. Now: a new version of one agent passes its own test but breaks the chain; which test would have shown it | https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html (tests after a change), https://genai.owasp.org/llm2026/llm072026-misinformation/ (errors passed between agents) |
| `aitech-6c-hitl-ready-for-samples` | Rewritten. Same decision as `aitech-6b-auto-which-action-alone` (apply a rule on reversibility and measured success to a table of four actions), a pair that no report named. Now: what to do when a sample finds errors that share one cause | https://genai.owasp.org/llm2026/llm032026-excessive-agency/ (monitor and respond, thresholds that lead to human review), https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14 |
| `aitech-6b-mcp-bank-key-in-a-form` | The stem names the MCP revision and says that the client supports every mode of elicitation: a server may not send a mode that the client doesn't support. Explanation limited to this revision | https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation |
| `aitech-6b-mcp-order-call-with-approval` | The stem says that the application doesn't know the server's tools yet, because a tool list can be cached | https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture |
| `aitech-6c-hitl-approved-true` | Second reference replaced: this page says that a `user_confirmed` flag is insufficient | https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html |
| `aitech-6c-hitl-corrected-invoice` | First reference replaced: this page says that a change of parameters requires a new approval | same page |
| `aitech-6c-hitl-order-safety-notice` | First reference replaced: this page asks to bind the approval to the exact action | same page |

Figures of the rewritten questions: 750 + 660 + 90 = 1,500; 25 + 22 + 3 = 50; 90 - 3 = 87; 3 of 3 above 2 %.

## Pairs compared

- `ga-five-hundred-identical-runs` / `orch-same-four-agents-every-time`: settled above, the first one is unchanged.
- `des-limit-reached-supplier` / `auto-forty-pages-updated`: kept. The first asks what to do at the limit (partial report, transfer to a person), the second which check makes the report true (read the pages again).
- `mcp-personal-data-in-a-search` / `aitech-3a-priv-taxi-booking`: kept. The first asks for two controls before the call, the second for the line that discloses data.
- `des-thirty-five-tools` / `aitech-5b-tok-thirty-tools`, `des-five-thousand-lines` / `aitech-5b-tok-useless-tool-fields`: kept. Quality of the choice or of the answer here, number of tokens there.
- `orch-gain-two-seconds` / `aitech-5b-tok-steps-side-by-side`: kept. Which task to speed up here, shortest total there.
- `mcp-safety-rules-not-always-read` (resource) / `mcp-price-list-in-each-conversation` (tool): opposite answers, each stem gives the reason (always present; only when needed).
- `map-rejected-date` / `mcp-reply-kept-from-the-model`: kept. Content of the error message; who must receive it.
- `auto-stock-answer-without-call` / `ga-room-booked-in-words`, `orch-bonus-of-a-colleague` / `des-payslip-tool`, `auto-two-runs-two-paths` / `des-test-result-and-path`, `des-address-change-pending` / `aitech-2b-err-update-status`: kept, decisions differ.

## Reference titles

The titles of all the references of the domain were compared with the pages read today: no correction. www.cisco.com: 4 pages, as WebFetch extracts.

## Not confirmed / left as is

- No official page gives a rule for choosing between one model call, fixed steps and an agent (`ga-`), for the organization of agents (`orch-`) or for data mapping (`map-`). The stem gives the deciding facts.
- The Cisco page on agent tokenomics says that tool definitions consume tokens at each use, but has no sentence on tool results or on replacing model calls with code. `des-five-thousand-lines` and `ga-five-hundred-identical-runs` rest on the measures in their stems.
- `des-two-booking-tools`: no page read states the effect of vague descriptions on the choice of a tool; the exhibit shows the cause.
- `des-slot-lost-between-steps`: the order "book, then cancel" is reasoning from the facts of the stem.
- `des-rota-board-rights` / `aitech-2b-def-stock-connector`: both use a read-only account; here a tool without write functions is also required. Kept.
- `hitl-approved-true` / `aitech-2b-def-address-change`: both replace a value written by the model with a look-up in the reference system, in different contexts and domains. Kept.

## Priority for the human review

- `aitech-6b-mcp-bank-key-in-a-form`: the specification says that elicitation by web page may change in future revisions. The question is right for revision 2026-07-28; read the page again before publication.
- `aitech-6b-orch-same-four-agents-every-time` and `aitech-6c-hitl-ready-for-samples`: new text, not yet read by anyone else.

## Chapter to complete / correct

- No false sentence found. Optional, chapter 63, section `error-propagation`: "After a change to one agent, test the whole chain again: a result can be right alone and unusable for the next agent." The rewritten question uses this idea. Source: https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html (section 9 asks for security tests after material changes; the extension to quality is reasoning).

## Access and rules

No refusal. Each www.cisco.com WebFetch was alone in its message. The other sites were read with `curl`. No git command, no sub-agent, pages kept in the private scratch folder.
