# QZ-aitech-13-context-tokens-responses — quiz report (2026-12-23)

10 questions, English only, `draft`. Check: `npx tsx factory/check-quiz.ts aitech 13-context-tokens-responses` → 0 problem, 0 warning.

- Objectives: 1.3.1 = 5 (01, 03, 07, 08, 09), 1.3.2 = 5 (02, 04, 05, 06, 10).
- Types: single 7, multi 1, dragdrop 1, ordering 1. The right option is the longest in 1 of 7 singles.
- Calculations redone: 03 (21,500; 2,500 left; 2,800 and 9,300 for two wrong options), 07 (29,500; 30,200; 27,900; 29,950; 30,600 against 30,000), 10 (3.9 s and 15.1 s).
- `shuffle: false` on 03 (ascending numbers) and 07 (letters of the exhibit).

## Sources read today (curl, no refusal)

- blogs.cisco.com, "Fundamentals of AI" (tokens, context window, temperature, top-p, middle of a long input); NVIDIA pages on requests (stop at the output limit) and on metrics (time to first token); OWASP LLM06, 2026 edition (inputs larger than the window are often rejected); arXiv abstracts 2307.03172, 2005.00661.

## Doubts

- **13-03, 13-07, 13-09**: "input and output together" is in the stem, and so is what the service or the application does when the text doesn't fit.
- **13-05**: reasoning steps that count in the output limit are true "in this service", as the stem says. No page read today states it for all services.
- **13-10**: a filter that can judge one paragraph is a fact of the stem. No source page describes filtering by blocks; the times are invented and decide the answer.
- **13-06**: the log line of each case decides. No statement on the effect of a strict format on quality.
- **Temperature**: the Cisco blog calls a temperature of 0 "fully deterministic", against arXiv 2408.04667. No question depends on it.

## Close to the mock-exam bank

- 13-10 and `aitech-1b-resp-check-before-display`: the filter of the bank question reads only complete answers, so its answer is to wait. Here the filter accepts a paragraph and the answer is to display by blocks. The pair is deliberate.
- 13-02 is the reverse of `aitech-1b-resp-short-summary-limit` (answers too short with a high limit, against answers cut by a low one).
- 13-08 (order of the work) and `aitech-1a-match-long-content` (choice of the technique) both use partial summaries.

## Chapter to complete / correct

Nothing found wrong in chapter 13 or in the mock-exam questions of 1.3.1 and 1.3.2.

## Access and rules

The NVIDIA pages carry a line that points AI agents to an `llms.txt` index: ignored. No git command, no sub-agent. Pages kept in the private scratch folder.
