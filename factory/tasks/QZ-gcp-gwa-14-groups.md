# Task QZ-gcp-gwa-14-groups — end-of-chapter quiz, Google Cloud Google Cloud Associate Google Workspace Administrator, chapter `14-groups`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/gcp-gwa.md` (level, formats, current names, Preview/deprecated products), the chapter `content/gcp-gwa/course/chapters/14-groups.en.md` (Groups: distribution lists, Collaborative Inbox, dynamic and security groups) and `content/gcp-gwa/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml`.

Write `content/gcp-gwa/quizzes/14-groups.yaml`: 10 questions, ids `gcpgwa-qz-14-01` to `gcpgwa-qz-14-10`, English only, localized fields `{ en: … }`.

- Chapter objectives (each tested at least once): 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/gcp-gwa/questions/`, all subfolders).
- Types as in the blueprint `typeMix` (single and multi: multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three).
- Positions 1–5: difficulty 1→2, consolidation. Positions 6–10: difficulty 3, as hard as the hardest real exam questions of this level, with at least two `multi`.
- Facts current on 2026-11-30, verified with WebFetch on the official docs; references only to pages you fetched; never a Preview or deprecated product as the correct answer unless the objective names it (then state the stage).

Check: `npx tsx factory/check-quiz.ts gcp-gwa 14-groups` → 0 problem(s), no warning.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
