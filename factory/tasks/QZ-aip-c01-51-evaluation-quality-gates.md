# Task QZ-aip-c01-51-evaluation-quality-gates — end-of-chapter quiz, AWS Certified Generative AI Developer – Professional, chapter `51-evaluation-quality-gates`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-AWS.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/aip-c01.md` (level, formats, current names, retired services), the chapter `content/aip-c01/course/chapters/51-evaluation-quality-gates.en.md` (Implement evaluation systems for GenAI: quality metrics, model comparison, quality gates, and reporting) and `content/aip-c01/objectives.yaml`. Model of a quiz file: `content/gcp-ace/quizzes/41-iam.yaml` (format only).

Write `content/aip-c01/quizzes/51-evaluation-quality-gates.yaml`: 10 questions, ids `aipc01-qz-51-01` to `aipc01-qz-51-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 5.1.1, 5.1.2, 5.1.4, 5.1.8, 5.1.9.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/aip-c01/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` and `multi` (multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three); positions 6–10 have at least two `multi`.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-05, verified with WebFetch on docs.aws.amazon.com or aws.amazon.com FAQ pages; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.

Check: `npx tsx factory/check-quiz.ts aip-c01 51-evaluation-quality-gates` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity) and re-run the check.

Write only the quiz file and `factory/reports/QZ-aip-c01-51-evaluation-quality-gates.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
