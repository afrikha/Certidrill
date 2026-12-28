# Task QZ-gh-200-22-templates-reusable-workflows — end-of-chapter quiz, GitHub Actions, chapter `22-templates-reusable-workflows`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-2027B.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/gh-200.md` (level, formats, current names, retired services), the chapter `content/gh-200/course/chapters/22-templates-reusable-workflows.en.md` (Workflow templates, reusable workflows and composite actions) and `content/gh-200/objectives.yaml`. Model of a quiz file: `content/gcp-ace/quizzes/41-iam.yaml` (format only).

Write `content/gh-200/quizzes/22-templates-reusable-workflows.yaml`: 10 questions, ids `gh200-qz-22-01` to `gh200-qz-22-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 2.3.1, 2.3.2, 2.3.3, 2.3.4, 2.3.5.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/gh-200/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` and `multi` (multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three); positions 6–10 have at least two `multi`.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-28, verified with WebFetch on docs.github.com first, then the hosts of BRIEF-2027B; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.
- Read the doubts and contradictions of `factory/reports/C-gh-200-*.md`: no question may depend on them.

Check: `npx tsx factory/check-quiz.ts gh-200 22-templates-reusable-workflows` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity) and re-run the check.

Write only the quiz file and `factory/reports/QZ-gh-200-22-templates-reusable-workflows.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
