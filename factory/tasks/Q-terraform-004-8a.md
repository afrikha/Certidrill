# Task Q-terraform-004-8a — role QUESTIONS, certification TERRAFORM-004, domain `hcp`

Read `factory/BRIEF.md` (rules + role QUESTIONS) and `factory/profiles/terraform-004.md`.

Write **34 standalone questions** (no case study, no series) in `content/terraform-004/questions/hcp/`, id prefix **`terraform004-8a-`**:

- `8.1.1`: 17 questions
- `8.1.2`: 17 questions

Type mix for the batch (approximate): single 26, multi 8.
Difficulty mix: easy 30 %, medium 50 %, hard 20 %.
Check: `CERT=terraform-004 npx tsx factory/validate.ts --prefix terraform004-8a-` → `0 problem(s)`.

## Addenda for this batch

- Read also `factory/BRIEF-ORIGINAL.md` (after BRIEF.md).
- The exam is not offered in French: **English only** (`factory/BRIEF-EN-ONLY.md`). This replaces every mention of French, of `.fr.md` files and of EN/FR parity above and in the briefs.
- Facts must be current on 2026-12-28 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations.
- **Run the code.** Terraform 1.12.2 is installed: `export CHECKPOINT_DISABLE=1; /tmp/claude-0/s/941968283309/scratchpad/tf/bin/terraform`. Test in your own new directory under `/tmp/claude-0/s/941968283309/scratchpad/tf/<task id>/`, never in the repository. Every HCL example passes `fmt` and, when it stands alone, `validate`; every CLI output, message or exit code you quote or use as an answer was observed. Use only providers without an account (`random`, `local`, `null`, `tls`, `time`, `terraform_data`) for `plan` and `apply`; with aws, azurerm or google, `validate` only. Never use a credential. Say in the report what was run and what was not.
- Read the "doubts" of the `factory/reports/C-terraform-004-*.md` reports first. A question about a behaviour rests on what version 1.12.2 does, checked with the tool, and on a documentation page.
- No question on who can override a hard mandatory Sentinel policy (HashiCorp pages disagree).
- No question on options added to `apply` with a saved plan, nor on `apply -input=false` (1.12.2 and its documentation differ).
- Temporary files only in your own folder `/tmp/claude-0/s/941968283309/scratchpad/work/Q-terraform-004-8a/` (create it); other agents work at the same time.
- Last step, once your batch is complete and valid: `python3 factory/dups.py terraform-004 0.45 60` lists the close pairs of the whole bank. In each pair where one question is yours and both test the same decision with the same answer, replace yours if the other batch has an earlier task id (a different decision, not a new scenery), then check again.
- In every command that downloads or generates files, give absolute paths: a failed `cd` has already written files into the repository root.
- Providers: only `hashicorp/*`, never a community or third-party provider or module. If the permission control refuses a command, drop what it refused, do not try another way, and note it in the report.
