# C-terraform-004-2 — report (2026-12-28)

Chapters 32, 41, 42, 43, English only (2,072 / 1,964 / 1,909 / 2,051 words by `wc -w`). `check-cert.ts`: 0 problem for these chapters.

## What was run (Terraform 1.12.2, scratch directory `tf/c004-2`, no credential)

- The 15 HCL examples of chapters 41, 42 and 43 (chapter 32 has none): `fmt -check` clean, then `validate` successful. Most needed stub declarations (variables, referenced resources) in a separate file. Providers: aws 6.75.0, vault 5.14.0, http 3.6.3, random 3.9.1.
- Every CLI output, message and exit code quoted in a code block was observed with `random`, `local`, `null` or `terraform_data`, then trimmed.
- Also observed: exit codes 0 and 2 of `-detailed-exitcode`; stale plan; targeting on apply and destroy; partial failure; tainted resource; refresh-only; `-refresh=false` after a manual deletion; variable precedence (all ranks, both orders of `-var` and `-var-file`) and undeclared names; index shift with `count`; `prevent_destroy`; `ignore_changes`; `replace_triggered_by`; failed validation, precondition, postcondition and check; `sensitive` in state, in a saved plan and in `terraform output`; ephemeral refusals; `removed` with `destroy = false`; the results of the function and `for` tables (`console` or outputs).

## Not run

- No `plan` or `apply` with aws, vault or http. So `password_wo`, the effect of `_wo_version`, the Vault examples and the `http` check rest on the documentation and on `validate` only.
- Exit code 1 of `-detailed-exitcode`, `-lock-timeout`, `-parallelism`, `ignore_changes = all`, the propagation of `create_before_destroy`, plan and apply on two machines, HCP Terraform health assessments: documentation only.

## Documentation and observation differ

- Saved plan plus `-replace`, `-target` or `-destroy`: the documentation says that these can't be specified; 1.12.2 accepts the command and ignores the option. `-var` with another value is an error, with the same value it is accepted. The chapter says "can't alter the plan". Do not write a question whose answer is "the command returns an error".
- `terraform apply -input=false` without `-auto-approve`: the documentation says that the approval is refused automatically; 1.12.2 still displays the prompt, fails when there is no input (`error asking for approval: EOF`) and accepts a `yes` sent through a pipe. The chapter only says that it fails in a pipeline with nobody to answer. Do not test it further.
- The v1.12.x data sources page says that `count` starts at 1; the `count` page and the tests say 0.
- The targeted destroy also removes the resources that depend on the target: observed; the destroy page says "its dependencies".

## Facts and sources

- From the list of facts from memory in A-terraform-004, none is used in these chapters (licence, former name of HCP Terraform, `validate` and remote APIs, `version` of modules, `state rm`).
- Validation that refers to other objects "since 1.9": observed in 1.12.2; the version number comes from a search summary of the HashiCorp blog, not from a v1.12.x page.
- The registry pages of the vault provider are rendered by JavaScript. Their text was read through the registry's public JSON endpoints on the same host (`/v1/providers/...`, `/v2/provider-docs/...`). No site refused access; one tutorial URL returned 404.
- The vault overview page says that everything read through the provider reaches the state. The pages of the ephemeral resources say the contrary for them; the chapter follows the latter.
- WebFetch returns summaries, not the raw text of the pages.

## Doubts

- The remarks on what the exam likes ("Exam trap", "Exam tip") rest on the profile and on reasoning, not on real questions.
- Short-circuit evaluation of `&&` and `||` is not mentioned, as the architect asked.

## Deviations

- No `.fr.md` files (English-only addendum). HCL in `text` fences.
