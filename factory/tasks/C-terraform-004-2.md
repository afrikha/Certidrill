# Task C-terraform-004-2 — role COURSE, certification TERRAFORM-004 (associate)

Read `factory/BRIEF.md` (rules + role COURSE), `factory/profiles/terraform-004.md`, `content/terraform-004/objectives.yaml` and `content/terraform-004/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/terraform-004/course/chapters/<id>.en.md` and `.fr.md`):

- `32-plan-apply-destroy` — objectives: 3.2.1, 3.2.2, 3.2.3
- `41-resources-dependencies` — objectives: 4.1.1, 4.1.2, 4.1.3
- `42-values-expressions` — objectives: 4.2.1, 4.2.2, 4.2.3
- `43-conditions-secrets` — objectives: 4.3.1, 4.3.2, 4.3.3

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts terraform-004 32-plan-apply-destroy 41-resources-dependencies 42-values-expressions 43-conditions-secrets`

## Addenda for this batch

- Read also `factory/BRIEF-ORIGINAL.md` (after BRIEF.md).
- The exam is not offered in French: **English only** (`factory/BRIEF-EN-ONLY.md`). This replaces every mention of French, of `.fr.md` files and of EN/FR parity above and in the briefs.
- Facts must be current on 2026-12-28 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations.
- **Run the code.** Terraform 1.12.2 is installed: `export CHECKPOINT_DISABLE=1; /tmp/claude-0/s/941968283309/scratchpad/tf/bin/terraform`. Test in your own new directory under `/tmp/claude-0/s/941968283309/scratchpad/tf/<task id>/`, never in the repository. Every HCL example passes `fmt` and, when it stands alone, `validate`; every CLI output, message or exit code you quote or use as an answer was observed. Use only providers without an account (`random`, `local`, `null`, `tls`, `time`, `terraform_data`) for `plan` and `apply`; with aws, azurerm or google, `validate` only. Never use a credential. Say in the report what was run and what was not.
