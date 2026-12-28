# Task QZ-gcp-pcse-13-authentication-hierarchy — end-of-chapter quiz, Google Cloud Google Cloud Professional Cloud Security Engineer, chapter `13-authentication-hierarchy`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/gcp-pcse.md` (level, formats, current names, Preview/deprecated products), the chapter `content/gcp-pcse/course/chapters/13-authentication-hierarchy.en.md` (Authentication policies, SAML, 2-step verification and the resource hierarchy) and `content/gcp-pcse/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml`.

Write `content/gcp-pcse/quizzes/13-authentication-hierarchy.yaml`: 10 questions, ids `gcppcse-qz-13-01` to `gcppcse-qz-13-10`, English only, localized fields `{ en: … }`.

- Chapter objectives (each tested at least once): 1.3.1, 1.3.2, 1.3.3, 1.5.1, 1.5.2, 1.5.3.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/gcp-pcse/questions/`, all subfolders).
- Types as in the blueprint `typeMix` (single and multi: multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three).
- Positions 1–5: difficulty 1→2, consolidation. Positions 6–10: difficulty 3, as hard as the hardest real exam questions of this level, with at least two `multi`.
- Facts current on 2026-11-30, verified with WebFetch on the official docs; references only to pages you fetched; never a Preview or deprecated product as the correct answer unless the objective names it (then state the stage).

Check: `npx tsx factory/check-quiz.ts gcp-pcse 13-authentication-hierarchy` → 0 problem(s), no warning.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
