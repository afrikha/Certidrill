# QZ-aitech-21-prompt-structure — report (2026-12-23)

`content/aitech/quizzes/21-prompt-structure.yaml`: 10 questions. 2.1.1: 6 (01, 03, 05, 07, 08, 09); 2.2.2: 4 (02, 04, 06, 10). `check-quiz`: 0 problem, 0 warning.

- Types: single 6, multi 2, ordering 1, dragdrop 1. Difficulty 1, 1, 2, 2, 2, then 3 five times.
- Answers of the `single`: b, d, a, c, b, d. The right option is strictly the longest in 2 of 6 (03, 07).

| Position | Decision |
|---|---|
| 01 | general answer: add the facts of the case |
| 02 | image too full for a title: composition |
| 03 | one success isn't a test: varied cases |
| 04 | ambiguous date in a script |
| 05 | what a role brings |
| 06 | field read by a program: closed list of values |
| 07 | two rules that clash in some cases: say which one wins |
| 08 | order of a comparison between two prompts |
| 09 | system prompt, user prompt, or outside the prompt |
| 10 | two spoken faults corrected without touching the script |

## Sources read
- `ai-security-reference-architecture.html` of cisco.com: WebFetch extracts, one call for the group (role, instructions, output format, test and iterate, limits of a prompt).
- https://genai.owasp.org/llm2026/llm082026-hidden-context-exposure/ (text): no credentials in the context, critical rules enforced outside the model.
- https://www.w3.org/TR/speech-synthesis11/ (parts): "2/1/2000" read in two ways, pause, pronunciation.
- https://arxiv.org/abs/2406.06608 (abstract only today; C-aitech-2 and Q-aitech-2a read the PDF).

## Figures (invented, recomputed)
- 10: 11 + 0.5 = 11.5 s, under 12; 14 s is over.

## Doubts
- 02, 10: no official page gives a structure for an image or audio prompt. The questions show a fault and ask what to add. No list, order or official name is asked.
- 04: the stem shows the two readings, so the answer doesn't rest on the behavior of a given tool.
- 06: no statement on the effect of a strict format on quality. The explanation says that the program must still reject other values.
- 07: "say which rule prevails" is the course's advice; the facts of the stem exclude the other options. The explanation adds that a check of the texts is still needed.
- 10: the pace needed to reach 14 seconds is given in the option.

## Neighbors in the bank
- 09 groups `permanent-rules-place`, `rule-never-broken` (2a) and `def-key-in-prompt` (2b) in one matching question; the case and the work asked (sort four elements) are new.
- 07 / `contradictory-limits`: there, the limit is removed; here, it must stay for most of the products.
- 08 / `three-changes-at-once`: there, a decision after a badly built test; here, the order of a sound one.

## Chapter to complete / correct
None. No sentence of the chapter or question of the bank was found wrong.

## Access and rules
No refusal. No instruction addressed to an AI was noticed in the parts read. No git command, no sub-agent. Pages kept in the private scratch folder only.
