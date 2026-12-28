# Task QZ-snowpro-core-43-querying-transformation — end-of-chapter quiz, SnowPro Core Certification (COF-C03), chapter `43-querying-transformation`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-2027B.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/snowpro-core.md` (level, formats, current names, retired services), the chapter `content/snowpro-core/course/chapters/43-querying-transformation.en.md` (Semi-structured data, SQL techniques, functions, procedures and files) and `content/snowpro-core/objectives.yaml`. Model of a quiz file: `content/gcp-ace/quizzes/41-iam.yaml` (format only).

Write `content/snowpro-core/quizzes/43-querying-transformation.yaml`: 10 questions, ids `snowprocore-qz-43-01` to `snowprocore-qz-43-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 4.3.1, 4.3.2, 4.3.3, 4.3.4, 4.3.5, 4.3.6, 4.3.7.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/snowpro-core/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` and `multi` (multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three); positions 6–10 have at least two `multi`.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-28, verified with WebFetch on docs.snowflake.com only; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.
- Read the doubts and contradictions of `factory/reports/C-snowpro-core-*.md`: no question may depend on them.

Check: `npx tsx factory/check-quiz.ts snowpro-core 43-querying-transformation` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity) and re-run the check.

Write only the quiz file and `factory/reports/QZ-snowpro-core-43-querying-transformation.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
