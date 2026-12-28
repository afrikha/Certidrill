# Task QZ-saa-c03-23-high-availability — end-of-chapter quiz, AWS Certified Solutions Architect – Associate, chapter `23-high-availability`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-AWS.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/saa-c03.md` (level, formats, current names, retired services), the chapter `content/saa-c03/course/chapters/23-high-availability.en.md` (Design highly available architectures across Availability Zones) and `content/saa-c03/objectives.yaml`. Model of a quiz file: `content/az-104/quizzes/12-rbac.yaml` (format only).

Write `content/saa-c03/quizzes/23-high-availability.yaml`: 10 questions, ids `saac03-qz-23-01` to `saac03-qz-23-10`, English and French (`{ en, fr }` on every localized field; French terminology as in factory/BRIEF-AWS.md rule 6).

- Chapter objectives (each tested at least once): 2.2.2, 2.2.3, 2.2.5, 2.2.7, 2.2.8, 2.2.9, 2.2.12, 2.2.13, 2.2.15, 2.2.16, 2.2.19, 2.2.20.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/saa-c03/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` and `multi` (multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three); positions 6–10 have at least two `multi`.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-05, verified with WebFetch on docs.aws.amazon.com or aws.amazon.com FAQ pages; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.

Check: `npx tsx factory/check-quiz.ts saa-c03 23-high-availability` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity, French) and re-run the check.

Write only the quiz file and `factory/reports/QZ-saa-c03-23-high-availability.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
