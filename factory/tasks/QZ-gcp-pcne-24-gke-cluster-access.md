# Task QZ-gcp-pcne-24-gke-cluster-access — end-of-chapter quiz, Google Cloud Google Cloud Professional Cloud Network Engineer, chapter `24-gke-cluster-access`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/gcp-pcne.md` (level, formats, current names, Preview/deprecated products), the chapter `content/gcp-pcne/course/chapters/24-gke-cluster-access.en.md` (GKE clusters: VPC-native, Shared VPC, private nodes and control plane endpoints) and `content/gcp-pcne/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml`.

Write `content/gcp-pcne/quizzes/24-gke-cluster-access.yaml`: 10 questions, ids `gcppcne-qz-24-01` to `gcppcne-qz-24-10`, English only, localized fields `{ en: … }`.

- Chapter objectives (each tested at least once): 2.4.1, 2.4.2, 2.4.3, 2.4.4, 2.4.5.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/gcp-pcne/questions/`, all subfolders).
- Types as in the blueprint `typeMix` (single and multi: multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three).
- Positions 1–5: difficulty 1→2, consolidation. Positions 6–10: difficulty 3, as hard as the hardest real exam questions of this level, with at least two `multi`.
- Facts current on 2026-11-30, verified with WebFetch on the official docs; references only to pages you fetched; never a Preview or deprecated product as the correct answer unless the objective names it (then state the stage).

Check: `npx tsx factory/check-quiz.ts gcp-pcne 24-gke-cluster-access` → 0 problem(s), no warning.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
