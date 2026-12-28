# Task QZ-kcna-43-community-collaboration — end-of-chapter quiz, Kubernetes and Cloud Native Associate, chapter `43-community-collaboration`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-K8S.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/kcna.md` (level, formats, current names, retired services), the chapter `content/kcna/course/chapters/43-community-collaboration.en.md` (Cloud Native Community and Collaboration) and `content/kcna/objectives.yaml`. Model of a quiz file: `content/cka/quizzes/11-storage.yaml` (format only; ignore its practical exercises).

Write `content/kcna/quizzes/43-community-collaboration.yaml`: 10 questions, ids `kcna-qz-43-01` to `kcna-qz-43-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 4.3.1, 4.3.2, 4.3.3, 4.3.4, 4.3.5.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/kcna/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` only (4 options), as on the real exam: positions 6–10 are hard `single` questions (the checker has no format rule for this certification).
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-05, verified with WebFetch on kubernetes.io or the official CNCF project documentation; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.

Check: `npx tsx factory/check-quiz.ts kcna 43-community-collaboration` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity) and re-run the check.

Write only the quiz file and `factory/reports/QZ-kcna-43-community-collaboration.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
