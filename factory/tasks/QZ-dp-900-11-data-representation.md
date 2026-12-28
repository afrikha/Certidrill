# Task QZ-dp-900-11-data-representation — end-of-chapter quiz, DP-900, chapter `11-data-representation`

Read `factory/BRIEF.md` (rules for everyone + role QUESTIONS), then `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md` fully, `lib/questions/schema.ts`, the exam profile `factory/profiles/dp-900.md` (exam level, formats, current product names and retirements), the chapter `content/dp-900/course/chapters/11-data-representation.en.md` and `.fr.md`, and the objectives in `content/dp-900/objectives.yaml`. Model of a finished quiz: `content/az-104/quizzes/12-rbac.yaml`.

Write `content/dp-900/quizzes/11-data-representation.yaml`: 10 questions, ids `dp900-qz-11-01` to `dp900-qz-11-10`, English and French.

- Chapter objectives (each tested at least once): 1.1.1, 1.1.2, 1.1.3.
- Mock-exam questions of these objectives, to read first and NOT repeat: grep the objective codes in `content/dp-900/questions/` (all subfolders, case-study and series questions included).
- Positions 1–5: difficulty 1→2, consolidation. Positions 6–10: difficulty 3, as hard as the hardest questions of the real DP-900 exam (at its own level: fundamentals stay fundamentals), at least two formats other than `single`.

Check: `npx tsx factory/check-quiz.ts dp-900 11-data-representation` → `0 problem(s)` and no warning.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
