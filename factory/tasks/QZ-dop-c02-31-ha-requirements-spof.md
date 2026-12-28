# Task QZ-dop-c02-31-ha-requirements-spof — end-of-chapter quiz, AWS Certified DevOps Engineer – Professional, chapter `31-ha-requirements-spof`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-AWS.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/dop-c02.md` (level, formats, current names, retired services), the chapter `content/dop-c02/course/chapters/31-ha-requirements-spof.en.md` (Implement highly available solutions: requirements, SLAs, single points of failure, and cross-AZ load balancing) and `content/dop-c02/objectives.yaml`. Model of a quiz file: `content/gcp-ace/quizzes/41-iam.yaml` (format only).

Write `content/dop-c02/quizzes/31-ha-requirements-spof.yaml`: 10 questions, ids `dopc02-qz-31-01` to `dopc02-qz-31-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 3.1.2, 3.1.4, 3.1.5, 3.1.6, 3.1.8.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/dop-c02/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` and `multi` (multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three); positions 6–10 have at least two `multi`.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-05, verified with WebFetch on docs.aws.amazon.com or aws.amazon.com FAQ pages; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.

Check: `npx tsx factory/check-quiz.ts dop-c02 31-ha-requirements-spof` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity) and re-run the check.

Write only the quiz file and `factory/reports/QZ-dop-c02-31-ha-requirements-spof.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
