# Q-terraform-004-6b — report (2026-12-28)

36 questions in `content/terraform-004/questions/state/`, prefix `terraform004-6b-`, English only: 18 on 6.1.3, 18 on 6.2.1. 28 single (4 of them true/false), 8 multi. Difficulty 10 / 19 / 7. `validate.ts`: 0 problem.

## Run with Terraform 1.12.2 (`terraform_data`, `random`, `local`; AWS variables unset, no credential)
- Every HCL block of the stems passes `fmt -check`. `validate` was run only on the stand-alone partial `s3` block (`init -backend=false`).
- Backends, with `local` and with `http` against a small server on 127.0.0.1: variable in the block, two `backend` blocks, `backend` with `cloud`, unknown type, partial configuration (file, `KEY=VALUE`, `-var-file`, `TF_VAR_`, `terraform.tfvars`), wrong `.tfbackend` contents, order of the options, first backend with the answers `yes` and `no`, `-reconfigure` to an empty path and its repair, migration of two workspaces, two configurations on one state, password found in `.terraform` and in the saved plan but not in the state, `errored.tfstate` and `state push`.
- Drift, by deleting a `local_file`: ordinary plan (state file unchanged), `plan` and `apply -refresh-only`, `refresh`, new root output.
- Refactoring, with `terraform_data`: `moved` (rename, `for_each` keys, wrong index, module, block in the child, chain, quotes, other type), `removed` (default, `destroy = false`, block still declared, instance key), `state rm`, `state mv` without editing the code, one `for_each` instance forgotten.

## Not run (documentation only)
- Real `s3` and `azurerm` backends. The questions that name them rest on the pages and on the same test with `local` or `http`: `same-key-in-two-projects`, `last-backend-option-wins`, `two-workspaces-migrated`, `separate-access-to-states`. `bucket-that-does-not-exist` and `recover-an-older-state` rest on the s3 page only.
- An attribute changed in place outside Terraform (`plan-after-refresh-only-apply`, `unwanted-manual-change`): no provider without an account shows it. Only the deletion of an object was observed.

## Doubts
- `removed-block-without-lifecycle`: the reference page marks the `lifecycle` block as required, but also says that the object is destroyed by default. 1.12.2 accepts the block without `lifecycle` and plans a destruction.
- `bucket-that-does-not-exist`: the s3 page only says that it assumes an existing bucket.
- `removed-and-still-declared`: the page says to replace the `resource` block; the error itself was only observed.
- Observed, not used: `validate` accepts a variable in a `backend` block (`init` refuses it); after the answer `no`, the old local state file is emptied and its content stays in `terraform.tfstate.backup`.

## Close pairs
`dups.py` (0.45): one question replaced (`terraform_remote_state` and a child output, already in 4a). The other pairs with this batch share words or a setting but test different decisions. `credentials-for-the-backend` is near 2a's `credentials-outside-files` in idea (backend here, provider there): kept.

## Deviations
- HCL in `text` fences, as the profile asks. Pages of developer.hashicorp.com only, no refusal, no sample questions opened.
- `AGENTS.md`, imported by `CLAUDE.md`, doesn't exist in the clone.
- The disk was full for a while during the tests (shared by all agents); one test was run again.
