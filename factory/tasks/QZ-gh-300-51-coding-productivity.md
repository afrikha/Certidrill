# Task QZ-gh-300-51-coding-productivity — end-of-chapter quiz, GitHub Copilot, chapter `51-coding-productivity`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-2027B.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/gh-300.md` (level, formats, current names, retired services), the chapter `content/gh-300/course/chapters/51-coding-productivity.en.md` (Generating, refactoring, documenting and modernizing code) and `content/gh-300/objectives.yaml`. Model of a quiz file: `content/gcp-ace/quizzes/41-iam.yaml` (format only).

Write `content/gh-300/quizzes/51-coding-productivity.yaml`: 10 questions, ids `gh300-qz-51-01` to `gh300-qz-51-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 5.1.1, 5.1.2, 5.1.3, 5.1.4, 5.1.5.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/gh-300/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` and `multi` (multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three); positions 6–10 have at least two `multi`.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-28, verified with WebFetch on docs.github.com first, then the hosts of BRIEF-2027B; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.
- Read the doubts and contradictions of `factory/reports/C-gh-300-*.md`: no question may depend on them.

Check: `npx tsx factory/check-quiz.ts gh-300 51-coding-productivity` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity) and re-run the check.

Write only the quiz file and `factory/reports/QZ-gh-300-51-coding-productivity.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
