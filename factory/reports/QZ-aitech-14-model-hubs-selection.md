# QZ-aitech-14-model-hubs-selection — quiz report (2026-12-23)

10 questions, English only, `draft`. Check: `npx tsx factory/check-quiz.ts aitech 14-model-hubs-selection` → 0 problem, 0 warning.

- Objectives: 1.4.1 = 6 (01, 03, 04, 06, 07, 08), 1.4.2 = 4 (02, 05, 09, 10).
- Types: single 7, multi 1, dragdrop 1, ordering 1. The right option is the longest in none of the 7 singles.
- Calculations redone: 09 (6,000 + 500 = 6,500 in 8,000), 10 (0.32 and 40 s against 0.18 and 21.6 s).

## Sources read today

- www.cisco.com, WebFetch, each alone in its message: `agent-tokenomics.html` (a more expensive reasoning model can be more cost-effective when it needs fewer steps) and `ai-stack.html` (own test set, smaller model for routine work). The tool returns extracts, not the full pages.
- With curl, no refusal: hub documentation (model cards, licences, pickle scanning, gated models, model hub); OWASP LLM04, 2026 edition (model card and origin, signature, scan limits, pickle, "latest" reference, licences); arXiv abstracts 1810.03993, 1908.10084; the Cisco blog "Making AI practical" (adapters, quantization).

## Doubts

- **14-03**: the source says only to seek out and respect the licence. That a missing licence isn't a permission comes from the chapter; the explanation gives no rule of law. The wrong options state a permission, which no source supports.
- **14-04**: a format that stores only weights reduces the risk and doesn't end it (OWASP names memory faults in some parsers). The explanation says so.
- **14-07**: no source page gives the five steps as a procedure. The order rests on conditions of the stem (no loading before the checks, private hub last) and on the dependence between the steps.
- **14-10**: the measures decide. The explanation adds that a simple task can give the reverse result.
- All models, publishers, cards, prices and measures are invented.

## Close to the mock-exam bank

- 14-10 (cost of the attempts until a valid plan) and `aitech-1b-sel-cost-with-engineer` (one attempt, then an engineer): same family, different calculation and a time limit.
- 14-08 and `aitech-1b-hub-quantized-tablet` both contain a quantized version for a small memory, in one of the four rows only.

## Chapter to complete / correct

Nothing found wrong in chapter 14 or in the mock-exam questions of 1.4.1 and 1.4.2.

## Access and rules

No git command, no sub-agent. Pages kept in the private scratch folder.
