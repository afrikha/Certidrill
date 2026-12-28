# Task QZ-gcp-psoe-52-response-playbooks — end-of-chapter quiz, Google Cloud Google Cloud Professional Security Operations Engineer, chapter `52-response-playbooks`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/gcp-psoe.md` (level, formats, current names, Preview/deprecated products), the chapter `content/gcp-psoe/course/chapters/52-response-playbooks.en.md` (SOAR playbooks: automation steps, integrations, enrichment and notifications) and `content/gcp-psoe/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml`.

Write `content/gcp-psoe/quizzes/52-response-playbooks.yaml`: 10 questions, ids `gcppsoe-qz-52-01` to `gcppsoe-qz-52-10`, English only, localized fields `{ en: … }`.

- Chapter objectives (each tested at least once): 5.2.1, 5.2.2, 5.2.3, 5.2.4, 5.2.5, 5.2.6, 5.2.7, 5.2.8, 5.2.9.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/gcp-psoe/questions/`, all subfolders).
- Types as in the blueprint `typeMix` (single and multi: multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three).
- Positions 1–5: difficulty 1→2, consolidation. Positions 6–10: difficulty 3, as hard as the hardest real exam questions of this level, with at least two `multi`.
- Facts current on 2026-11-30, verified with WebFetch on the official docs; references only to pages you fetched; never a Preview or deprecated product as the correct answer unless the objective names it (then state the stage).

Check: `npx tsx factory/check-quiz.ts gcp-psoe 52-response-playbooks` → 0 problem(s), no warning.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
