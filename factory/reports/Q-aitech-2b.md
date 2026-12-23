# Q-aitech-2b — questions report (2026-12-23)

44 questions in `content/aitech/questions/prompting/`, prefix `aitech-2b-`, English only, all draft.

- 2.3.1: 16; 2.4.1: 13; 2.4.2: 15.
- Types: single 32, multi 7, dragdrop 3, ordering 2. Difficulty: 13 easy, 22 medium, 9 hard. Exhibits: 16.
- Correct answers of the `single` questions: a 8, b 8, c 9, d 7. The correct option is the only longest one in 6 of 32.
- Check: `CERT=aitech npx tsx factory/validate.ts --prefix aitech-2b-` → `44 files, 0 problem(s)`.

## Figures recomputed

- `def-version-table`: 5% of 200 = 10; attacks 18, 6, 11, 3 of 60; refusals 2, 8, 9, 31 of 200 (31 = 15.5%).
- `err-expense-total`: 214.50 + 89.90 + 1,320.00 + 47.25 = 1,671.65 (the exhibit shows 1,761.65, the error to find).
- `err-cost-of-errors`: 732, 445, 360 and 390 euros.
- `err-empty-search`: 51 + 9 = 60.

## Sources read

- OWASP LLM01, LLM03, LLM07, LLM08, LLM10 (2026) and the cheat sheet on prompt injection, with `curl`.
- NIST AI 100-2 E2025 (3.3, 3.4) and AI 600-1 (2.2, MS-2.5-003), by passages.
- arXiv abstract pages only: 2203.11171, 2211.08411, 2310.01798, 2310.03214, 2509.04664.
- Two www.cisco.com pages, read as WebFetch extracts: `ai-security-reference-architecture.html`, `retrieval-augmented-generation-rag.html`.

## Doubts

- `inj-tuned-classifier` opposes poisoned training data and injection. It must stay consistent with the questions on 3.3.1 (other batch): the stem gives the content of the context and the version of the model.
- `err-expense-total`: "a program calculates" has no source page that says it in these words (doubt 10 of C-aitech-3). The exhibit shows the wrong total and the stem says that the amounts are right.
- `err-dd-checks`: the match between check and harm is reasoning. The hospital's rule is in the stem and excludes the second question to the model.
- `inj-pasted-thread`: the thread was written by a third party and pasted by the user, so the question never asks "direct or indirect".
- Near neighbors, with another decision: `aitech-2a-rule-never-broken` and `err-empty-search` (control outside the prompt), `aitech-1a-pump-warranty-invented` and `err-multi-five-penalties` (allow a missing fact).

## Chapter to complete / correct

None.

## Access and rules

- Two WebFetch calls to www.cisco.com, each alone in its message. No refusal on the other sites.
- The OWASP pages quote attack sentences as examples; no instruction addressed to the reader's AI was followed.
- No git command, no sub-agent. Pages and scripts are in the private scratch folder.
