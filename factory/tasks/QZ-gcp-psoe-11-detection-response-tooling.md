# Task QZ-gcp-psoe-11-detection-response-tooling — end-of-chapter quiz, Google Cloud Google Cloud Professional Security Operations Engineer, chapter `11-detection-response-tooling`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/gcp-psoe.md` (level, formats, current names, Preview/deprecated products), the chapter `content/gcp-psoe/course/chapters/11-detection-response-tooling.en.md` (Telemetry sources, Content Hub, UDM search and threat intelligence in SecOps) and `content/gcp-psoe/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml`.

Write `content/gcp-psoe/quizzes/11-detection-response-tooling.yaml`: 10 questions, ids `gcppsoe-qz-11-01` to `gcppsoe-qz-11-10`, English only, localized fields `{ en: … }`.

- Chapter objectives (each tested at least once): 1.1.1, 1.1.2, 1.1.3, 1.1.4, 1.1.5, 1.1.6, 1.1.7, 1.1.8.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/gcp-psoe/questions/`, all subfolders).
- Types as in the blueprint `typeMix` (single and multi: multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three).
- Positions 1–5: difficulty 1→2, consolidation. Positions 6–10: difficulty 3, as hard as the hardest real exam questions of this level, with at least two `multi`.
- Facts current on 2026-11-30, verified with WebFetch on the official docs; references only to pages you fetched; never a Preview or deprecated product as the correct answer unless the objective names it (then state the stage).

Check: `npx tsx factory/check-quiz.ts gcp-psoe 11-detection-response-tooling` → 0 problem(s), no warning.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
