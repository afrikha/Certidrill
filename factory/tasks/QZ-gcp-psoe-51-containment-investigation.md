# Task QZ-gcp-psoe-51-containment-investigation — end-of-chapter quiz, Google Cloud Google Cloud Professional Security Operations Engineer, chapter `51-containment-investigation`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/gcp-psoe.md` (level, formats, current names, Preview/deprecated products), the chapter `content/gcp-psoe/course/chapters/51-containment-investigation.en.md` (Containing and investigating incidents: evidence, scope, isolation and root cause) and `content/gcp-psoe/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml`.

Write `content/gcp-psoe/quizzes/51-containment-investigation.yaml`: 10 questions, ids `gcppsoe-qz-51-01` to `gcppsoe-qz-51-10`, English only, localized fields `{ en: … }`.

- Chapter objectives (each tested at least once): 5.1.1, 5.1.2, 5.1.3, 5.1.4, 5.1.5, 5.1.6, 5.1.7, 5.1.8, 5.1.9.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/gcp-psoe/questions/`, all subfolders).
- Types as in the blueprint `typeMix` (single and multi: multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three).
- Positions 1–5: difficulty 1→2, consolidation. Positions 6–10: difficulty 3, as hard as the hardest real exam questions of this level, with at least two `multi`.
- Facts current on 2026-11-30, verified with WebFetch on the official docs; references only to pages you fetched; never a Preview or deprecated product as the correct answer unless the objective names it (then state the stage).

Check: `npx tsx factory/check-quiz.ts gcp-psoe 51-containment-investigation` → 0 problem(s), no warning.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
