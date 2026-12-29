# Task QZ-mla-c02-31-deployment-infrastructure — end-of-chapter quiz, AWS Certified Machine Learning Engineer – Associate, chapter `31-deployment-infrastructure`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-AWS.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/mla-c02.md` (level, formats, current names, retired services), the chapter `content/mla-c02/course/chapters/31-deployment-infrastructure.en.md` (Manage deployment infrastructure for ML and AI model types) and `content/mla-c02/objectives.yaml`. Model of a quiz file: `content/gcp-ace/quizzes/41-iam.yaml` (format only).

Write `content/mla-c02/quizzes/31-deployment-infrastructure.yaml`: 10 questions, ids `mlac02-qz-31-01` to `mlac02-qz-31-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 3.1.1, 3.1.2, 3.1.3, 3.1.4, 3.1.5, 3.1.6, 3.1.7, 3.1.8.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/mla-c02/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` and `multi` (multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three); positions 6–10 have at least two `multi`.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-28, verified with WebFetch on docs.aws.amazon.com or aws.amazon.com FAQ pages; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.
- Read the doubts and contradictions of `factory/reports/C-mla-c02-*.md`: no question may depend on them.

Check: `npx tsx factory/check-quiz.ts mla-c02 31-deployment-infrastructure` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity) and re-run the check.

Write only the quiz file and `factory/reports/QZ-mla-c02-31-deployment-infrastructure.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- Temporary files only in your own folder `/tmp/claude-0/s/941968283309/scratchpad/work/QZ-mla-c02-31-deployment-infrastructure/` (create it); other agents work at the same time.
- In every command that downloads or generates files, give absolute paths: a failed `cd` has already written files into the repository root.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
