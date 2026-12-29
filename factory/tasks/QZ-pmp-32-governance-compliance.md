# Task QZ-pmp-32-governance-compliance — end-of-chapter quiz, Project Management Professional (PMP), chapter `32-governance-compliance`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-2027B.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/pmp.md` (level, formats, current names, retired services), the chapter `content/pmp/course/chapters/32-governance-compliance.en.md` (Governance, compliance and ethics) and `content/pmp/objectives.yaml`. Model of a quiz file: `content/gcp-ace/quizzes/41-iam.yaml` (format only).

Write `content/pmp/quizzes/32-governance-compliance.yaml`: 10 questions, ids `pmp-qz-32-01` to `pmp-qz-32-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 3.2.1, 3.2.2, 3.2.3, 3.2.4, 3.2.5.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/pmp/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: the blueprint formats (single, multi, dragdrop); positions 6–10 use at least two of multi, dragdrop.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-28, verified with WebFetch on the public sources of BRIEF-2027B (never fetch pmi.org); references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.
- Judgement questions: argue for the second-best answer before you keep a question; if a professional could defend it, rewrite.
- Read the doubts and contradictions of `factory/reports/C-pmp-*.md`: no question may depend on them.

Check: `npx tsx factory/check-quiz.ts pmp 32-governance-compliance` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity) and re-run the check.

Write only the quiz file and `factory/reports/QZ-pmp-32-governance-compliance.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
