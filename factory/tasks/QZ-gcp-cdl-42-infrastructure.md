# Task QZ-gcp-cdl-42-infrastructure — end-of-chapter quiz, Google Cloud Google Cloud Digital Leader, chapter `42-infrastructure`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-GCP.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/gcp-cdl.md` (level, formats, current names, Preview/deprecated products), the chapter `content/gcp-cdl/course/chapters/42-infrastructure.en.md` (Compute Engine, GKE, serverless and hybrid or multicloud offerings) and `content/gcp-cdl/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml`.

Write `content/gcp-cdl/quizzes/42-infrastructure.yaml`: 10 questions, ids `gcpcdl-qz-42-01` to `gcpcdl-qz-42-10`, English and French.

- Chapter objectives (each tested at least once): 4.2.1, 4.2.2, 4.2.3, 4.2.4, 4.2.5.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/gcp-cdl/questions/`, all subfolders).
- Types as in the blueprint `typeMix` (single and multi: multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three).
- Positions 1–5: difficulty 1→2, consolidation. Positions 6–10: difficulty 3, as hard as the hardest real exam questions of this level, with at least two `multi`.
- Facts current on 2026-11-30, verified with WebFetch on the official docs; references only to pages you fetched; never a Preview or deprecated product as the correct answer unless the objective names it (then state the stage).

Check: `npx tsx factory/check-quiz.ts gcp-cdl 42-infrastructure` → 0 problem(s), no warning.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
