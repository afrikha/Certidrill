# Task QZ-terraform-004-41-resources-dependencies — end-of-chapter quiz, HashiCorp Certified: Terraform Associate (004), chapter `41-resources-dependencies`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-ORIGINAL.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/terraform-004.md` (level, formats, current names, retired services), the chapter `content/terraform-004/course/chapters/41-resources-dependencies.en.md` (Resources, data sources, references and dependencies) and `content/terraform-004/objectives.yaml`. Model of a quiz file: `content/gcp-ace/quizzes/41-iam.yaml` (format only).

Write `content/terraform-004/quizzes/41-resources-dependencies.yaml`: 10 questions, ids `terraform004-qz-41-01` to `terraform004-qz-41-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 4.1.1, 4.1.2, 4.1.3.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/terraform-004/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` and `multi` (multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three); positions 6–10 have at least two `multi`.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on 2026-12-28, verified with WebFetch on developer.hashicorp.com (v1.12.x pages); references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.
- Every behaviour, output or message used as an answer is observed with Terraform 1.12.2 (`export CHECKPOINT_DISABLE=1; /tmp/claude-0/s/941968283309/scratchpad/tf/bin/terraform`), in your own new directory under `/tmp/claude-0/s/941968283309/scratchpad/tf/`, never in the repository; account-free providers only for `plan` and `apply`, no credential.
- No question on: overriding hard mandatory Sentinel policies, options added to `apply` with a saved plan, `apply -input=false`.
- Read the doubts and contradictions of `factory/reports/C-terraform-004-*.md`: no question may depend on them.

Check: `npx tsx factory/check-quiz.ts terraform-004 41-resources-dependencies` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity) and re-run the check.

Write only the quiz file and `factory/reports/QZ-terraform-004-41-resources-dependencies.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- Temporary files only in your own folder `/tmp/claude-0/s/941968283309/scratchpad/work/QZ-terraform-004-41-resources-dependencies/` (create it); other agents work at the same time.
- In every command that downloads or generates files, give absolute paths: a failed `cd` has already written files into the repository root.
- Providers: only `hashicorp/*`, never a community or third-party provider or module. If the permission control refuses a command, drop what it refused, do not try another way, and note it in the report.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
