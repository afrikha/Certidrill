# Task QZ-gcp-paa-51-security-governance — end-of-chapter quiz, Google Cloud Google Cloud Professional Agentic Architect, chapter `51-security-governance`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/gcp-paa.md` (level, formats, current names, Preview/deprecated products), the chapter `content/gcp-paa/course/chapters/51-security-governance.en.md` (Agent security and governance: OAuth, PAB, Agent Gateway and policies) and `content/gcp-paa/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml`.

Write `content/gcp-paa/quizzes/51-security-governance.yaml`: 10 questions, ids `gcppaa-qz-51-01` to `gcppaa-qz-51-10`, English only, localized fields `{ en: … }`.

- Chapter objectives (each tested at least once): 5.1.1, 5.1.2, 5.1.3, 5.1.4.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/gcp-paa/questions/`, all subfolders).
- Types as in the blueprint `typeMix` (single and multi: multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three).
- Positions 1–5: difficulty 1→2, consolidation. Positions 6–10: difficulty 3, as hard as the hardest real exam questions of this level, with at least two `multi`.
- Facts current on 2026-11-30, verified with WebFetch on the official docs; references only to pages you fetched; never a Preview or deprecated product as the correct answer unless the objective names it (then state the stage).

Check: `npx tsx factory/check-quiz.ts gcp-paa 51-security-governance` → 0 problem(s), no warning.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
