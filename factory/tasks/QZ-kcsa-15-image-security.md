# Task QZ-kcsa-15-image-security — end-of-chapter quiz, Kubernetes and Cloud Native Security Associate, chapter `15-image-security`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-K8S.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/kcsa.md` (level, formats, current names, retired services), the chapter `content/kcsa/course/chapters/15-image-security.en.md` (Artifact Repository and Image Security) and `content/kcsa/objectives.yaml`. Model of a quiz file: `content/cka/quizzes/11-storage.yaml` (format only; ignore its practical exercises).

Write `content/kcsa/quizzes/15-image-security.yaml`: 10 questions, ids `kcsa-qz-15-01` to `kcsa-qz-15-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 1.5.1, 1.5.2, 1.5.3, 1.5.4.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/kcsa/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` only (4 options), as on the real exam: positions 6–10 are hard `single` questions (the checker has no format rule for this certification).
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-05, verified with WebFetch on kubernetes.io or the official CNCF project documentation; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.

Check: `npx tsx factory/check-quiz.ts kcsa 15-image-security` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity) and re-run the check.

Write only the quiz file and `factory/reports/QZ-kcsa-15-image-security.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
