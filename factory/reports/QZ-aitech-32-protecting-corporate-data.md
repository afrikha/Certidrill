# QZ-aitech-32-protecting-corporate-data — report (2026-12-23)

10 questions, `content/aitech/quizzes/32-protecting-corporate-data.yaml`, all draft. Check: 0 problem, 0 warning.

| | |
|---|---|
| Objectives | 3.2.1: 1, 5, 6, 8, 9; 3.2.2: 2, 3, 4, 7, 10 |
| Types | single 6, multi 2, ordering 1, dragdrop 1 |
| Right answer in `single` | a 1, b 2, c 2, d 1; longest option in 2 of 6 |

## Sources read

- With curl, all 200: OWASP 2026 pages LLM02, LLM04, LLM09 (cited); NIST SP 800-122 (section 4.2, minimization and retention; cited).
- www.cisco.com: `ai-application-security.html`, one WebFetch, alone in its message (extracts, not cited).

## Doubts and choices

- Company rules, terms of service, periods and designs are invented and shown in the question.
- Question 9, dates recomputed: 28 February + 7 days = 7 March; + 20 days = 20 March; + 90 days = 29 May; last backup 2 March + 14 days = 16 March. The deadline is 1 April.
- Question 3 (train again from the version before the tuning) follows the chapter and OWASP LLM02 (data stays extractable after the source is deleted). OWASP names unlearning as another repair; it is not offered as an option.
- Question 10 rests on the fact that text can be rebuilt from vectors (OWASP LLM02 and LLM09, chapter 32).
- Neighbors in the bank, with another decision: `aitech-1b-emb-stolen-vectors` (treat the loss as a leak) and question 10 (choose a design); `aitech-1b-rag-salaries-visible` (choose the measure) and question 2 (why an output filter fails); `aitech-1b-rag-withdrawn-file` (repair the index job) and question 9 (which copies outlive the date); `aitech-3a-sec-clean-before-tuning` (before the training) and question 3 (after it).

## Chapter to complete / correct

None.

## Access and rules

- No refusal. No instruction addressed to an AI noticed in the parts read. No git command, no sub-agent. Pages in the private scratch folder.
