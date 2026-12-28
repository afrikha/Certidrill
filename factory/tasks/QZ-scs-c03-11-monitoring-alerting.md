# Task QZ-scs-c03-11-monitoring-alerting — end-of-chapter quiz, AWS Certified Security – Specialty, chapter `11-monitoring-alerting`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-AWS.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/scs-c03.md` (level, formats, current names, retired services), the chapter `content/scs-c03/course/chapters/11-monitoring-alerting.en.md` (Design and implement monitoring and alerting solutions for an AWS account or organization) and `content/scs-c03/objectives.yaml`. Model of a quiz file: `content/gcp-ace/quizzes/41-iam.yaml` (format only).

Write `content/scs-c03/quizzes/11-monitoring-alerting.yaml`: 10 questions, ids `scsc03-qz-11-01` to `scsc03-qz-11-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 1.1.1, 1.1.2, 1.1.3, 1.1.4, 1.1.5.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/scs-c03/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: the blueprint formats (single, multi, ordering, dragdrop); positions 6–10 use at least two of multi, ordering, dragdrop.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-05, verified with WebFetch on docs.aws.amazon.com or aws.amazon.com FAQ pages; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.

Check: `npx tsx factory/check-quiz.ts scs-c03 11-monitoring-alerting` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity) and re-run the check.

Write only the quiz file and `factory/reports/QZ-scs-c03-11-monitoring-alerting.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
