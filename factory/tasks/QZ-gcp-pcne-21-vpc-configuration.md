# Task QZ-gcp-pcne-21-vpc-configuration — end-of-chapter quiz, Google Cloud Google Cloud Professional Cloud Network Engineer, chapter `21-vpc-configuration`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/gcp-pcne.md` (level, formats, current names, Preview/deprecated products), the chapter `content/gcp-pcne/course/chapters/21-vpc-configuration.en.md` (Configuring VPCs: peering, Shared VPC, Private Google Access, subnet expansion and VPC Service Controls) and `content/gcp-pcne/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml`.

Write `content/gcp-pcne/quizzes/21-vpc-configuration.yaml`: 10 questions, ids `gcppcne-qz-21-01` to `gcppcne-qz-21-10`, English only, localized fields `{ en: … }`.

- Chapter objectives (each tested at least once): 2.1.1, 2.1.2, 2.1.3, 2.1.4, 2.1.5, 2.1.6, 2.1.7.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/gcp-pcne/questions/`, all subfolders).
- Types as in the blueprint `typeMix` (single and multi: multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three).
- Positions 1–5: difficulty 1→2, consolidation. Positions 6–10: difficulty 3, as hard as the hardest real exam questions of this level, with at least two `multi`.
- Facts current on 2026-11-30, verified with WebFetch on the official docs; references only to pages you fetched; never a Preview or deprecated product as the correct answer unless the objective names it (then state the stage).

Check: `npx tsx factory/check-quiz.ts gcp-pcne 21-vpc-configuration` → 0 problem(s), no warning.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
