# Task QZ-pl-300-34-report-usability — end-of-chapter quiz, Microsoft Power BI Data Analyst, chapter `34-report-usability`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/pl-300.md` (level, formats, current names, retired services), the chapter `content/pl-300/course/chapters/34-report-usability.en.md` (Enhance reports: layout, accessibility, mobile, and settings) and `content/pl-300/objectives.yaml`. Model of a quiz file: `content/az-104/quizzes/12-rbac.yaml` (format only).

Write `content/pl-300/quizzes/34-report-usability.yaml`: 10 questions, ids `pl300-qz-34-01` to `pl300-qz-34-10`, English and French (`{ en, fr }` on every localized field).

- Chapter objectives (each tested at least once): 3.2.5, 3.2.7, 3.2.9, 3.2.10, 3.2.11, 3.2.12, 3.2.13.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/pl-300/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: the blueprint formats (single, multi, yesno_statements, dropdown, dragdrop, ordering, hotarea); positions 6–10 use at least two of multi, yesno_statements, dropdown, dragdrop, ordering, hotarea.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-28, verified with WebFetch on learn.microsoft.com; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.
- French terminology: the French chapter and the "French terms" of `factory/reports/C-pl-300-*.md`.
- Read the doubts and contradictions of `factory/reports/C-pl-300-*.md`: no question may depend on them.

Check: `npx tsx factory/check-quiz.ts pl-300 34-report-usability` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity, French) and re-run the check.

Write only the quiz file and `factory/reports/QZ-pl-300-34-report-usability.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- Temporary files only in your own folder `/tmp/claude-0/s/941968283309/scratchpad/work/QZ-pl-300-34-report-usability/` (create it); other agents work at the same time.
- In every command that downloads or generates files, give absolute paths: a failed `cd` has already written files into the repository root.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
- Settled French terms: « direction du filtrage croisé » (Cross-filter direction), « Prendre en charge » (Take over), « Supprimer les espaces » (Trim), « Données de référence (Master data) ».
