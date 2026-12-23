# QZ-aitech-16-embeddings-vector-databases — report (2026-12-23)

`content/aitech/quizzes/16-embeddings-vector-databases.yaml`: 10 questions, all 1.5.2. `check-quiz`: 0 problem, 0 warning.

- Types: single 7, multi 2, dragdrop 1. Difficulty 1, 1, 2, 2, 2, then 3 five times.
- Answers of the `single`: c, a, d, b, d, a, c. The right option is strictly the longest in 1 of 7 (01).

| Position | Decision |
|---|---|
| 01 | what an embedding model returns |
| 02 | why two texts without a common word are close |
| 03 | text and images in one space |
| 04 | complete reference only: exact lookup, not hybrid |
| 05 | what a similarity score doesn't prove |
| 06 | passages that don't name their procedure: add the title |
| 07 | smallest action on the index for each event |
| 08 | shared index filtered after the search: two weaknesses |
| 09 | old passages and new embedding model in one list |
| 10 | ceiling of a re-ranking |

## Sources read
- https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses/ (text): one space for text and images, tenant filter inside the query and checked by the server, clues from counts and times, whole collection computed again with a new model.
- https://blogs.cisco.com/ai/the-fundamentals-of-ai-making-ai-practical (text); `ai-security-reference-architecture.html` of cisco.com (WebFetch extracts, one call for the group of quizzes).
- arXiv abstracts: 1908.10084, 2104.08663, 2109.08535, 2210.11934; 1603.09320 and 2505.21700 read, not cited.

## Figures (invented, recomputed)
- 10: ceilings 74, 69 and 93 against a target of 85; 93 is below 74 + 69, so the hybrid value is possible.

## Doubts
- 04: the paper cited deals with entity names. The trace shows the neighboring references and the stem says that nobody types a free question.
- 06: adding the title to the passage is the course's advice; the pages cited only say that the cut and the metadata count. The exhibit shows that the passages don't name their procedure.
- 07: "smallest sufficient action" is deduced from the stem, which says what an entry holds and that the vector comes from the text only.
- 09: the stem says that the new model handles both languages and the old one doesn't handle Polish.
- 10: the explanation says that reaching 85 isn't certain and must be tested.

## Neighbors in the bank
- 10 / `emb-rerank-first-fifty`: there, re-ranking is the answer; here, re-ranking the current search can't be enough.
- 04 / `emb-hybrid-codes-symptoms`: there, two uses need a hybrid search; here, one use excludes it.
- 08 / `rag-salaries-visible`: there, the measure to choose; here, the weaknesses of a late filter.
- 09 / `emb-order-change-of-model`: there, the order of a change; here, the repair of a mixed index.

## Chapter to complete / correct
None. No sentence of the chapter or question of the bank was found wrong.

## Access and rules
No refusal. No instruction addressed to an AI was noticed in the parts read. No git command, no sub-agent. Pages kept in the private scratch folder only.
