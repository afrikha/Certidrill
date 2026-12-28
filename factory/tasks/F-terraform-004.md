# Task F-terraform-004 — correction pass, certification Terraform Associate 004 (English only)

Read `factory/BRIEF.md` (roles QUESTIONS and COURSE), `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-ORIGINAL.md`, `factory/profiles/terraform-004.md`, and all the reports `factory/reports/C-terraform-004-*.md` and `factory/reports/Q-terraform-004-*.md`.

1. **Same decisions that the script cannot see.** Read the stems and right answers of the whole bank (610 questions), one listing per section. List in the report the pairs that test the same decision with the same answer, and replace the later question of each pair, 15 at most: delete the file and write a new one with a new slug (same prefix, objective, type and difficulty) that tests a decision absent from the bank.
2. **Course chapters.** The Q reports say where a question goes further than the chapter, or where Terraform 1.12.2 differs from the text. For each point that an exam candidate needs, verify it (documentation v1.12.x, then the binary) and add one or two sentences in the right section. Correct any error the reports name. Leave the rest. Do not lengthen a chapter by more than 150 words.
3. **`content/terraform-004/course/course.yaml`**: fill the empty `references` of each chapter with 3 to 6 pages of developer.hashicorp.com that you open (title as on the page), in the format of `content/dea-c01/course/course.yaml`. Change nothing else in that file.
4. No sample question, no practice exam, no third-party question site, no page of another host. If a site or the permission control refuses something, do not work around it: note it.

Terraform 1.12.2: `/tmp/claude-0/s/941968283309/scratchpad/tf/bin/terraform`, with `export CHECKPOINT_DISABLE=1`. Only `hashicorp/*` providers without an account for plan/apply. The disk is limited: one provider cache at most, deleted at the end.

Checks: `npx tsx factory/check-cert.ts terraform-004` and `npm run -s content:validate -- --cert terraform-004` → 0 problem; `python3 factory/dups.py terraform-004 0.5 60`.

Temporary files only in `/tmp/claude-0/s/941968283309/scratchpad/work/F-terraform-004/`, with absolute paths in every command. Everything stays draft. Report: `factory/reports/F-terraform-004.md`.
