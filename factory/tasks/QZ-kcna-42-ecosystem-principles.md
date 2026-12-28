# Task QZ-kcna-42-ecosystem-principles — end-of-chapter quiz, Kubernetes and Cloud Native Associate, chapter `42-ecosystem-principles`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-K8S.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/kcna.md` (level, formats, current names, retired services), the chapter `content/kcna/course/chapters/42-ecosystem-principles.en.md` (Cloud Native Ecosystem and Principles) and `content/kcna/objectives.yaml`. Model of a quiz file: `content/cka/quizzes/11-storage.yaml` (format only; ignore its practical exercises).

Write `content/kcna/quizzes/42-ecosystem-principles.yaml`: 10 questions, ids `kcna-qz-42-01` to `kcna-qz-42-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 4.2.1, 4.2.2, 4.2.3, 4.2.4, 4.2.5.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/kcna/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` only (4 options), as on the real exam: positions 6–10 are hard `single` questions (the checker has no format rule for this certification).
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-05, verified with WebFetch on kubernetes.io or the official CNCF project documentation; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.

Check: `npx tsx factory/check-quiz.ts kcna 42-ecosystem-principles` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity) and re-run the check.

Write only the quiz file and `factory/reports/QZ-kcna-42-ecosystem-principles.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
