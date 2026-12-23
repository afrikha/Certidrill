# QZ-aitech-12-hosting-options — quiz report (2026-12-23)

10 questions, English only, `draft`. Check: `npx tsx factory/check-quiz.ts aitech 12-hosting-options` → 0 problem, 0 warning.

- Objectives: 1.2.1 = 5 (01, 03, 05, 06, 10), 1.2.2 = 5 (02, 04, 07, 08, 09).
- Types: single 6, multi 2, dragdrop 1, ordering 1. The right option is the longest in 1 of 6 singles.
- Calculations redone by script: 05 (4,800 / 1,200 = 4; 24 and 24 for two wrong options), 06 (13,000; 14,000; 10,000), 08 (3,500, 4,200, 5,300, 6,305 and 2,400 ms), 10 (48,000; 72,000; 75,000).

## Sources read today

- www.cisco.com, WebFetch, alone in its message: `ai-stack.html` (hosted model behind an API, own hosting to control cost and data location, cloud inference that scales without a purchase, edge inference). The tool returns extracts, not the full page.
- With curl, no refusal: NVIDIA pages on metrics (time to first token, end-to-end latency) and on deployment (quantization, memory against accuracy); OWASP LLM01 and LLM02, 2026 edition; arXiv 2005.00661 (abstract); the Cisco blog "Making AI practical".

## Doubts

- All prices, speeds, volumes and capacities are invented and differ from those of the course and of the bank.
- **12-05, 12-06, 12-10**: no source page gives a calculation of a break-even or of a commitment. The stem or the exhibit gives every rule (fixed cost, capacity, minimum billed each month).
- **12-08**: NVIDIA includes the network in the time to first token. The stem says that the wait shown doesn't include it.
- **12-07**: "own model on rented servers" sits between cloud and local hosting; the stem says who operates the model and where the data may go.
- **12-09**: the rule on the data is given in the stem; no question on what a law requires.

## Close to the mock-exam bank

- 12-09 (which flows break a rule) and `aitech-1a-consultation-recordings` (which solution respects a policy) share the idea that logs count; the decision and the search tool are new.
- 12-06 (cheapest mix) and `aitech-1a-break-even-volume` (break-even volume): different calculations.

## Chapter to complete / correct

Nothing found wrong in chapter 12 or in the mock-exam questions of 1.2.1 and 1.2.2.

- Optional addition, not needed by the quiz: chapter 12 mentions "any minimum commitment" without explaining it. One sentence could say that a commitment is billed even in quiet months.

## Access and rules

The NVIDIA pages carry a line that points AI agents to an `llms.txt` index: ignored. No git command, no sub-agent. Pages kept in the private scratch folder.
