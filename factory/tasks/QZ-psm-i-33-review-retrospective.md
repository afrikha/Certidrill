# Task QZ-psm-i-33-review-retrospective — end-of-chapter quiz, Professional Scrum Master I (PSM I), chapter `33-review-retrospective`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-ORIGINAL.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/psm-i.md` (level, formats, current names, retired services), the chapter `content/psm-i/course/chapters/33-review-retrospective.en.md` (Sprint Review, Sprint Retrospective and timeboxes) and `content/psm-i/objectives.yaml`. Model of a quiz file: `content/gcp-ace/quizzes/41-iam.yaml` (format only).

Write `content/psm-i/quizzes/33-review-retrospective.yaml`: 10 questions, ids `psmi-qz-33-01` to `psmi-qz-33-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 3.3.1, 3.3.2, 3.3.3, 3.3.4.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/psm-i/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` and `multi` (multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three); positions 6–10 have at least two `multi`.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-28, verified with WebFetch on https://scrumguides.org/scrum-guide.html only (never fetch scrum.org); references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.
- The right answer follows from a sentence of the Scrum Guide that the explanation names. Read the "beyond the Guide" lists of `factory/reports/C-psm-i-*.md`: no question on those points.
- The mock-exam bank already covers the Guide closely: compare every stem with it, and prefer situations that combine two rules.
- Read the doubts and contradictions of `factory/reports/C-psm-i-*.md`: no question may depend on them.

Check: `npx tsx factory/check-quiz.ts psm-i 33-review-retrospective` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity) and re-run the check.

Write only the quiz file and `factory/reports/QZ-psm-i-33-review-retrospective.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- Temporary files only in your own folder `/tmp/claude-0/s/941968283309/scratchpad/work/QZ-psm-i-33-review-retrospective/` (create it); other agents work at the same time.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
