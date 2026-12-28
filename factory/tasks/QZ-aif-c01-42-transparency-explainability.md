# Task QZ-aif-c01-42-transparency-explainability — end-of-chapter quiz, AWS Certified AI Practitioner, chapter `42-transparency-explainability`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-AWS.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/aif-c01.md` (level, formats, current names, retired services), the chapter `content/aif-c01/course/chapters/42-transparency-explainability.en.md` (Recognize the importance of transparent and explainable models) and `content/aif-c01/objectives.yaml`. Model of a quiz file: `content/az-104/quizzes/12-rbac.yaml` (format only).

Write `content/aif-c01/quizzes/42-transparency-explainability.yaml`: 10 questions, ids `aifc01-qz-42-01` to `aifc01-qz-42-10`, English and French (`{ en, fr }` on every localized field; French terminology as in factory/BRIEF-AWS.md rule 6).

- Chapter objectives (each tested at least once): 4.2.1, 4.2.2, 4.2.3, 4.2.4.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/aif-c01/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: the blueprint formats (single, multi, ordering, dragdrop); positions 6–10 use at least two of multi, ordering, dragdrop.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-05, verified with WebFetch on docs.aws.amazon.com or aws.amazon.com FAQ pages; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.

Check: `npx tsx factory/check-quiz.ts aif-c01 42-transparency-explainability` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity, French) and re-run the check.

Write only the quiz file and `factory/reports/QZ-aif-c01-42-transparency-explainability.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
