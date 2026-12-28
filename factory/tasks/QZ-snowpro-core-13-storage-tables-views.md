# Task QZ-snowpro-core-13-storage-tables-views — end-of-chapter quiz, SnowPro Core Certification (COF-C03), chapter `13-storage-tables-views`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-2027B.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/snowpro-core.md` (level, formats, current names, retired services), the chapter `content/snowpro-core/course/chapters/13-storage-tables-views.en.md` (Micro-partitions, table types, data types and views) and `content/snowpro-core/objectives.yaml`. Model of a quiz file: `content/gcp-ace/quizzes/41-iam.yaml` (format only).

Write `content/snowpro-core/quizzes/13-storage-tables-views.yaml`: 10 questions, ids `snowprocore-qz-13-01` to `snowprocore-qz-13-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5, 1.3.6, 1.3.7.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/snowpro-core/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` and `multi` (multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three); positions 6–10 have at least two `multi`.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-28, verified with WebFetch on docs.snowflake.com only; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.
- Read the doubts and contradictions of `factory/reports/C-snowpro-core-*.md`: no question may depend on them.

Check: `npx tsx factory/check-quiz.ts snowpro-core 13-storage-tables-views` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity) and re-run the check.

Write only the quiz file and `factory/reports/QZ-snowpro-core-13-storage-tables-views.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
