# Task QZ-cism-32-classification-control-selection — end-of-chapter quiz, Certified Information Security Manager (CISM), chapter `32-classification-control-selection`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-2027B.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/cism.md` (level, formats, current names, retired services), the chapter `content/cism/course/chapters/32-classification-control-selection.en.md` (Information classification and control selection) and `content/cism/objectives.yaml`. Model of a quiz file: `content/gcp-ace/quizzes/41-iam.yaml` (format only).

Write `content/cism/quizzes/32-classification-control-selection.yaml`: 10 questions, ids `cism-qz-32-01` to `cism-qz-32-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 3.2.1, 3.2.2, 3.2.3, 3.2.4, 3.2.5.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/cism/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` only (4 options), as on the real exam: positions 6–10 are hard `single` questions (the checker has no format rule for this certification).
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-28, verified with WebFetch on the public sources of BRIEF-2027B (never fetch isaca.org); references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.
- Judgement questions: argue for the second-best answer before you keep a question; if a professional could defend it, rewrite.
- Read the doubts and contradictions of `factory/reports/C-cism-*.md`: no question may depend on them.

Check: `npx tsx factory/check-quiz.ts cism 32-classification-control-selection` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity) and re-run the check.

Write only the quiz file and `factory/reports/QZ-cism-32-classification-control-selection.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
