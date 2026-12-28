# Q-terraform-004-3a — report (2026-12-28)

64 questions, prefix `terraform004-3a-`, English only: 16 each for 3.1.1, 3.1.2, 3.1.3, 3.1.4. 49 single (8 of them true/false), 15 multi. Difficulty 19 / 32 / 13. Validator: 0 problem.

## Run with Terraform 1.12.2 (providers random, local, null, terraform_data; AWS variables unset)
- `init`: new directory (items created, no state file), clone with a lock file and no `.terraform`, repeated run, `.terraform` deleted, new `module` block with a local path, local module edited afterwards, registry module 1.0.0 to 1.0.2 (`hashicorp/dir/template`), directory as argument, `-chdir` before and after the subcommand, syntax error, `-backend=false`, empty `backend "s3" {}` with `-input=false` (stops on the missing values before any call).
- Backend changes, only between `local` backends: first block, changed path, removed block, `-migrate-state`, `-reconfigure`, `-force-copy -input=false`.
- `validate`: every exhibit and every error listed as found or not found locally; default value refused by a `validation` rule (validate succeeds, plan fails); module not called; `-json` with a warning.
- `fmt`: all options used, alignment groups, syntax error, subdirectories, single file, plan without changes after `fmt`.
- Workflow: plan without `-out` followed by an edit and an apply, return to the earlier configuration, `fmt` / `init` / `validate` / `plan` order on a fresh directory.

## Not run (documentation only)
- HCP Terraform (speculative plans, remote plans from the CLI); no account.
- Migration from or to a real remote backend; quotas, permissions, missing image, expired credentials; TFLint; Git hooks; change of `fmt` style between versions.

## Doubts
- The fmt page doesn't say that `fmt` works without `init`: `no-init-needed` rests on the observation.
- The validate page says that variable values aren't considered, without naming `validation` blocks: `validation-rule-not-evaluated` combines this page, the "Validate your configuration" page and the observation.
- The validate page doesn't say that a module without a caller is ignored (`uncalled-module`), or that a cycle is detected (a distractor of `valid-but-apply-fails`): observed.
- `fmt -check` returned 3; the questions say "non-zero", as the page does.
- `fmt` also rewrites `"${var.a}"` and `type = "string"` (observed): it isn't strictly limited to spaces. No question on it.
- For the 6a batch: the `-migrate-state`, `-reconfigure` and `-force-copy` decisions are in `remove-backend-block`, `reconfigure-backend` and `migrate-without-prompt`.

## Close pairs
`dups.py` (0.45): no pair with another batch. The three pairs inside this batch share a setting but test different decisions. Two questions were replaced after a manual comparison with 1a (what to commit, plan in a pull request).

## Sources and deviations
- developer.hashicorp.com only, through WebFetch (summaries, not raw text). No refusal, no sample questions opened. The pages under `tutorials/` and `cloud-docs/` aren't versioned.
- Two exhibits are badly formatted on purpose (`two-problems-exhibit`, `alignment-groups`).
