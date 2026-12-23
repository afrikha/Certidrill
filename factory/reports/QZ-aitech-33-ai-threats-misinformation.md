# QZ-aitech-33-ai-threats-misinformation — report (2026-12-23)

10 questions, `content/aitech/quizzes/33-ai-threats-misinformation.yaml`, all draft. Check: 0 problem, 0 warning.

| | |
|---|---|
| Objectives | 3.3.1: 1, 4, 5, 6, 8, 9; 3.3.2: 2, 3, 7, 10 |
| Types | single 6, multi 2, ordering 1, dragdrop 1 |
| Right answer in `single` | a 1, b 1, c 2, d 2; the right option is the only longest one in 0 of 6 |

## Sources read

- With curl, all 200: OWASP 2026 pages LLM01, LLM04, LLM05, LLM06, LLM07, LLM09 (cited), LLM03 and LLM08 (read, not cited); NIST AI 100-2 E2025 and NIST AI 600-1 (by passages, cited).
- www.cisco.com: `ai-application-security.html`, one WebFetch for the three quizzes, alone in its message (extracts, not cited).

## Doubts and choices

- Question 9, recomputed: 12 × 2,900 = 34,800; 12 × 400 = 4,800; 12 × 2,000 = 24,000; ordinary customer 3 × 1,500 = 4,500. The limits are per card because the stem gives one card; the explanation doesn't say that it stops every copy.
- Question 6: the three properties are defined in the stem. The refusal caused by a planted document is an availability attack in OWASP LLM09 ("Retrieval Jamming"); the chapter doesn't give this case, the definition in the stem decides.
- Question 5: false content in the knowledge base is called poisoning, as in the chapter and OWASP LLM05. Each text is quoted, and the stem defines the injection.
- Question 3 gives the intent and avoids the words "misinformation" and "disinformation".
- Question 8 (total per day, review of a series): decided by the case, not by a quoted page; the reference covers evasion only.
- Neighbors in the bank, with another decision: `aitech-1b-hub-altered-behavior` (choose the check) and question 1 (what a signature proves); `aitech-3b-thr-wiki-return-address` (block the way in) and question 4 (what remains after the cleaning); `aitech-3b-thr-harder-to-copy` (limit per account) and question 9 (several accounts); `aitech-3b-thr-four-spellings` (recognize evasion) and question 8 (act against it); `aitech-3b-mis-match-check-failure` (name the check) and question 10 (judge the evidence).

## Chapter to complete / correct

None is wrong. Optional addition, section `attacks-in-use`, paragraph "Exhaustion": a planted document can also make a RAG assistant refuse to answer on a subject (availability). Source: https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses/

## Access and rules

- No refusal. No instruction addressed to an AI noticed in the parts read. No git command, no sub-agent. Pages in the private scratch folder.
