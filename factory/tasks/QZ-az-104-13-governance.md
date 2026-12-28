# Task QZ-az-104-13-governance — end-of-chapter quiz, AZ-104, chapter `13-governance`

Read `factory/BRIEF.md` (rules for everyone + role QUESTIONS), then `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md` fully, `lib/questions/schema.ts`, the chapter `content/az-104/course/chapters/13-governance.en.md` and `.fr.md`, and the objectives in `content/az-104/objectives.yaml`.

Write `content/az-104/quizzes/13-governance.yaml`: 10 questions, ids `az104-qz-13-01` to `az104-qz-13-10`, English and French (AZ-104 is offered in both).

- Chapter objectives (each tested at least once): 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5, 1.3.6, 1.3.7.
- Mock-exam questions of these objectives, to read first and NOT repeat: `content/az-104/questions/identities/` (grep the objective codes), plus case-study and series questions in the same folder.
- Positions 1–5: difficulty 1→2, consolidation. Positions 6–10: difficulty 3, as hard as the real AZ-104 exam, at least two formats other than `single`.

Check: `npx tsx factory/check-quiz.ts az-104 13-governance` → `0 problem(s)` and no warning.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
