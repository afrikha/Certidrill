# QZ-aitech-15-retrieval-augmented-generation — report (2026-12-23)

`content/aitech/quizzes/15-retrieval-augmented-generation.yaml`: 10 questions, all 1.5.1. `check-quiz`: 0 problem, 0 warning.

- Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty 1, 1, 2, 2, 2, then 3 five times.
- Answers of the `single`: b, d, a, c, b, d. The right option is strictly the longest in 2 of 6 (01, 04).

| Position | Decision |
|---|---|
| 01 | what RAG adds to a request |
| 02 | exact count: database query |
| 03 | title and version stored with the passage, to cite |
| 04 | follow-up question rewritten before the search |
| 05 | recurring costs of RAG (index, longer prompts) |
| 06 | two versions that must both stay: filter on the validity dates |
| 07 | order of the preparation of a new version |
| 08 | from the observation to the part at fault |
| 09 | live value from its system, rule from the documents |
| 10 | read retrieval and generation separately in a table |

## Sources read
- www.cisco.com by WebFetch, one per message, extracts only: `ai-security-reference-architecture.html` (cited), `retrieval-augmented-generation-rag.html` (read, not cited: it doesn't describe the steps).
- By `curl`: https://blogs.cisco.com/ai/the-fundamentals-of-ai-making-ai-practical (text); arXiv 2305.14283, 2307.03172, 2309.15217, 2312.05934 (abstracts).

## Figures (invented, recomputed)
- 10: 100 - 70 = 30 wrong, 100 - 72 = 28 without the passage, 2 with it; 91 - 88 = 3; 97 - 76 = 21; 100 - 76 = 24.

## Doubts
- 02, 09: no source page deals with counts or live values. The facts in the stem decide (5 of 7,400 work orders; a state that changes every few minutes).
- 06: the filter on dates is the course's advice. The stem gives the dates of each passage and both needs.
- 07: the check of the tables and the single change of version come from the conditions of the stem, not from an official procedure.
- 08, third observation: "the instructions come first" is the course's order of work. No other item offered fits (no larger model among the items).
- 10: the figures of the table decide. The fall with 25 passages agrees with the paper cited, but isn't a general rule.

## Neighbors in the bank
- 08 is close to `rag-damaged-table` (extraction) and `rag-answer-ignores-passage` (instruction): here, four observations are told apart.
- 10 is close to `rag-measure-two-halves`: other figures and a comparison between settings, not a choice of actions.
- 07 covers the preparation of the documents; `rag-order-one-question` covers the moment of the question.

## Chapter to complete / correct
None. No sentence of the chapter or question of the bank was found wrong.

## Access and rules
No refusal. No instruction addressed to an AI was noticed in the parts read. No git command, no sub-agent. Pages kept in the private scratch folder only.
