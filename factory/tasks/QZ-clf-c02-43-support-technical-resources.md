# Task QZ-clf-c02-43-support-technical-resources — end-of-chapter quiz, AWS Certified Cloud Practitioner, chapter `43-support-technical-resources`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-AWS.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/clf-c02.md` (level, formats, current names, retired services), the chapter `content/clf-c02/course/chapters/43-support-technical-resources.en.md` (AWS Support plans and technical resources) and `content/clf-c02/objectives.yaml`. Model of a quiz file: `content/az-104/quizzes/12-rbac.yaml` (format only).

Write `content/clf-c02/quizzes/43-support-technical-resources.yaml`: 10 questions, ids `clfc02-qz-43-01` to `clfc02-qz-43-10`, English and French (`{ en, fr }` on every localized field; French terminology as in factory/BRIEF-AWS.md rule 6).

- Chapter objectives (each tested at least once): 4.3.1, 4.3.2, 4.3.4, 4.3.5, 4.3.6, 4.3.7, 4.3.8, 4.3.9.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/clf-c02/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` and `multi` (multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three); positions 6–10 have at least two `multi`.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-05, verified with WebFetch on docs.aws.amazon.com or aws.amazon.com FAQ pages; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.

Check: `npx tsx factory/check-quiz.ts clf-c02 43-support-technical-resources` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity, French) and re-run the check.

Write only the quiz file and `factory/reports/QZ-clf-c02-43-support-technical-resources.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
