# Task QZ-dp-600-23-query-analyze-data — end-of-chapter quiz, DP-600, chapter `23-query-analyze-data`

Read `factory/BRIEF.md` (rules for everyone + role QUESTIONS), then `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md` fully, `lib/questions/schema.ts`, the exam profile `factory/profiles/dp-600.md` (exam level, formats, current product names and retirements), the chapter `content/dp-600/course/chapters/23-query-analyze-data.en.md` and `.fr.md`, and the objectives in `content/dp-600/objectives.yaml`. Model of a finished quiz: `content/az-104/quizzes/12-rbac.yaml`.

Write `content/dp-600/quizzes/23-query-analyze-data.yaml`: 10 questions, ids `dp600-qz-23-01` to `dp600-qz-23-10`, English and French.

- Chapter objectives (each tested at least once): 2.3.1, 2.3.2, 2.3.3, 2.3.4.
- Mock-exam questions of these objectives, to read first and NOT repeat: grep the objective codes in `content/dp-600/questions/` (all subfolders, case-study and series questions included).
- Positions 1–5: difficulty 1→2, consolidation. Positions 6–10: difficulty 3, as hard as the hardest questions of the real DP-600 exam (at its own level: fundamentals stay fundamentals), at least two formats other than `single`.

Check: `npx tsx factory/check-quiz.ts dp-600 23-query-analyze-data` → `0 problem(s)` and no warning.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
