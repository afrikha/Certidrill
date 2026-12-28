# Task QZ-ai-103-52-document-extraction — end-of-chapter quiz, AI-103, chapter `52-document-extraction`

Read `factory/BRIEF.md` (rules for everyone + role QUESTIONS), then `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md` fully, `lib/questions/schema.ts`, the exam profile `factory/profiles/ai-103.md` (exam level, formats, current product names and retirements), the chapter `content/ai-103/course/chapters/52-document-extraction.en.md` and `.fr.md`, and the objectives in `content/ai-103/objectives.yaml`. Model of a finished quiz: `content/az-104/quizzes/12-rbac.yaml`.

Write `content/ai-103/quizzes/52-document-extraction.yaml`: 10 questions, ids `ai103-qz-52-01` to `ai103-qz-52-10`, English and French.

- Chapter objectives (each tested at least once): 5.2.1, 5.2.2, 5.2.3.
- Mock-exam questions of these objectives, to read first and NOT repeat: grep the objective codes in `content/ai-103/questions/` (all subfolders, case-study and series questions included).
- Positions 1–5: difficulty 1→2, consolidation. Positions 6–10: difficulty 3, as hard as the hardest questions of the real AI-103 exam (at its own level: fundamentals stay fundamentals), at least two formats other than `single`.

Check: `npx tsx factory/check-quiz.ts ai-103 52-document-extraction` → `0 problem(s)` and no warning.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
