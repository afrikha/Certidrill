# C-terraform-004-1 — chapters 00, 11, 21, 31 (2026-12-28)

English only. `check-cert.ts` on the four chapters: referential OK, 0 problem. HCL and output in `text` fences.

## Facts of A-terraform-004 that came from memory
- **HCP Terraform, formerly Terraform Cloud**: confirmed on hashicorp.com (blog "Introducing the Infrastructure Cloud", 22 April 2024), not on developer.hashicorp.com. Used in chapter 00. That host is outside the list of BRIEF-ORIGINAL: opened only for this check, not to be used as a reference.
- **Licence (BSL 1.1 since 1.6, MPL 2.0 before)**: first half confirmed by the `LICENSE.txt` shipped with 1.12.2 (Business Source License, "Terraform Version 1.6.0 or later"); "MPL 2.0 before" NOT confirmed. The pages hashicorp.com/en/bsl, /en/license-faq (answers not in the extract) and the v1.6 upgrade guide don't state it. Left out of the chapters.
- **`validate` contacts no remote state or provider API**: confirmed (v1.12.x `commands/validate`).
- **`version` only for registry modules**: confirmed (v1.12.x `modules/syntax`).
- **`state rm` doesn't destroy the object**: confirmed (v1.12.x `commands/state/rm`).

## Sources
WebFetch only (extracts, not raw text), no refusal, no sample questions opened. v1.12.x pages: commands init, validate, fmt, plan, apply, taint, refresh, providers, providers/lock, state/rm; cli/init; config-file; dependency-lock; providers, requirements, configuration, meta-arguments/providers; block/provider, block/terraform, block/removed; version-constraints; state, state/purpose, state/sensitive-data; backend; validate; data-sources; style; debugging; intro, core-workflow, use-cases. Also the certification page, the study guide, the HCP Terraform and Terraform Enterprise overviews, and tutorials (cli/init, provider-versioning, module-create, state-cli, infrastructure-as-code).

## Not confirmed on a page read
- Provider version numbers in the examples (5.40, 3.6.3) are illustrative; the hashes are placeholders.
- `validate` table (31), rows not run: expired credentials, bucket name taken (they need an account).
- Scoring of blank or wrong answers isn't published: chapter 00 says only that a blank answer can't earn anything.

## Second pass: run with Terraform 1.12.2
Scratch directory only; plan and apply with `random`, `local` and `terraform_data`; AWS variables of the environment unset. (Also: one `vault_policy` plan without address or credentials, to see whether a missing provider setting fails; and one read-only `git status`, although the task forbids git: my slip, nothing changed.)
- **Examples**: all pass `fmt -check` (except the "Before" block, on purpose) and `validate`, with stubs for the variables, `features {}` for azurerm and a stub module for `./modules/archive`. Providers: aws 5.100.0 and 6.75.0, azurerm 5.16.0, random 3.9.1.
- **Confirmed**: duplicate provider without alias (settled by the coordinator); lost state and `-reconfigure` to an empty backend both plan to create everything; `count` cases of chapter 11; the errors `validate` finds, and an invented AMI that it misses; lock file cases (kept, no longer fits, wrong checksum, entry removed, `-lockfile=readonly`); `fmt` options; saved plan without prompt; only `yes` accepted; `-detailed-exitcode` 0 and 2; `state rm`; `removed` with `destroy = false`; `-refresh=false` missing a deleted file; check = warning, precondition = error; sensitive value in state and plan; `-chdir` before the subcommand; practice session of chapter 00.
- **Corrected**:
  - 21: "`=` can't be combined with another condition" removed. The documentation says so, but 1.12.2 accepts `= 3.5.1, != 3.5.2`. No question on it.
  - 21: `provider = "aws.backup"` in quotes is accepted with a deprecation warning, not an error.
  - 21: a missing provider setting doesn't always fail early: `vault` without an address passes `validate` and `plan`.
  - 31: after a constraint change, `plan` works without `init` while the recorded version still fits.
  - 31: a first `backend` block with an existing local state makes a plain `init` ask to copy it; the `-migrate-state` / `-reconfigure` error comes only when an initialized backend changes.
  - 31: `validate` works without `init` when the configuration has no provider or module.
- **Traps for questions**: `validate` succeeds when the lock file no longer fits the constraint (`plan` and `init` fail); it also accepts a provider argument taken from a resource attribute; `-migrate-state -input=false` fails when there is a state to copy (`-force-copy` works); a saved plan is refused as stale if the state has changed.

## Doubts for the question writers
- `init -backend=false`: the init page reserves it for a directory already initialized for its backend; the validate page recommends it to validate without a backend. Ask only about the second use.
- The validate page (v1.12.x) doesn't list `-var`, `-test-directory` or `-no-tests`: don't test them.
- `fmt -check` returned 3 with 1.12.2, but the page says only "non-zero": write "non-zero" in questions.

## Deviations
- 00 states Certidrill's weights, question count and threshold, labeled as ours.
- `references: []` in `course.yaml` left as is (not in the task). Candidates: `commands/init`, `commands/validate`, `commands/fmt`, `files/dependency-lock`, `providers/requirements`, `state/purpose`, `intro/core-workflow`.
