# Task QZ-saa-c03-22-scalable-architectures — end-of-chapter quiz, AWS Certified Solutions Architect – Associate, chapter `22-scalable-architectures`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-AWS.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/saa-c03.md` (level, formats, current names, retired services), the chapter `content/saa-c03/course/chapters/22-scalable-architectures.en.md` (Design scalable architectures: containers, serverless and caching) and `content/saa-c03/objectives.yaml`. Model of a quiz file: `content/az-104/quizzes/12-rbac.yaml` (format only).

Write `content/saa-c03/quizzes/22-scalable-architectures.yaml`: 10 questions, ids `saac03-qz-22-01` to `saac03-qz-22-10`, English and French (`{ en, fr }` on every localized field; French terminology as in factory/BRIEF-AWS.md rule 6).

- Chapter objectives (each tested at least once): 2.1.3, 2.1.6, 2.1.7, 2.1.8, 2.1.12, 2.1.13, 2.1.14, 2.1.15, 2.1.18, 2.1.20, 2.1.21, 2.1.22, 2.1.23.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/saa-c03/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` and `multi` (multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three); positions 6–10 have at least two `multi`.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-05, verified with WebFetch on docs.aws.amazon.com or aws.amazon.com FAQ pages; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.

Check: `npx tsx factory/check-quiz.ts saa-c03 22-scalable-architectures` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity, French) and re-run the check.

Write only the quiz file and `factory/reports/QZ-saa-c03-22-scalable-architectures.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
