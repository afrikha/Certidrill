# C-terraform-004-3 — course report, HashiCorp Certified: Terraform Associate (004)

Date: 2026-12-28. Files, English only, in `content/terraform-004/course/chapters/`: `51-modules.en.md`, `61-state-backends.en.md`, `71-import-inspect-debug.en.md`, `81-hcp-terraform.en.md`. `check-cert.ts`: 0 problem for the four chapters.

## Facts the architect had from memory
- "HCP Terraform, formerly Terraform Cloud": confirmed (cloud-docs home page, effective April 22, 2024).
- `version` only for registry modules: confirmed (module block page, and `init` error observed).
- `state rm` does not destroy: confirmed (state rm page, and observed).
- Licence, and `validate` without remote API: not used in these chapters, not checked.

## Run with Terraform 1.12.2 (providers random, local, time, terraform_data)
- Modules: `source` without `./`, variable in `source`, `version` on a local or Git source, missing input, `lifecycle` in a `module` block, provider configuration in a child with `count` or `depends_on`, reading a child's resource, editing a local module without `init`. Registry module `hashicorp/dir/template`: version kept by plain `init`, changed by `-upgrade`, constraint no longer satisfied.
- State: backup files, lock error and `-lock-timeout`, `force-unlock` on a local lock, first backend, changed backend, `-migrate-state`, `-force-copy`, `-reconfigure`, partial configuration, CLI workspaces, `state push` refusals (serial, lineage).
- Refactoring and drift: rename with and without `moved`, `count`, `for_each`, move into a module, module rename, `removed` with and without `destroy = false`, instance key refused, `state mv`, `state rm`, `-refresh-only`, `-refresh=false`, `-detailed-exitcode`.
- Import: block, generated configuration, existing file, `id` with `identity`, `for_each`, replacement, command with and without a `resource` block, address already used.
- Inspection and logs: `state list`, `state list -id`, `state show`, `show`, `show -json`, `output` with `-raw` and `-json`, all `TF_LOG` levels, `TF_LOG_CORE`, `TF_LOG_PROVIDER`, `TF_LOG_PATH` alone.
- `cloud` block: `validate`; `init` without a token (stops at the token); `-migrate-state` refused; `-reconfigure` refused; `name` with `tags` refused.
- `fmt -check` on every HCL block of the chapters. `validate` with aws and tfe on the stand-alone examples or an equivalent completed with stub modules. The two `module` blocks with fictional registry or Git addresses were not installed.

## Not run (documentation only)
- Everything that needs an HCP Terraform account: runs, login, migration to a workspace, policies, health assessments, change requests, run triggers, dynamic credentials, variable precedence.
- Remote backends (s3, azurerm, gcs, http), a real `force-unlock` of an abandoned lock, module download from Git, S3 or Cloud Storage. The `aws_instance` listing in chapter 71 and the lock ID in chapter 61 are illustrations.

## Doubts, for reviewers and question writers
- Hard mandatory Sentinel policies: the Sentinel page says they can never be overridden, the HCP Terraform page says a policy set option allows it. The chapter gives both; avoid a question that turns on it.
- The module block page says that `depth` defaults to 1, and gives an odd form for GitHub over SSH: both left out.
- Pages were read through WebFetch (summaries, not raw text). cloud-docs pages are not versioned. Minimal refresh and Terraform policy need 1.17: left out.
- Edition limits left out, as the profile asks.
- 404, not worked around: `meta-arguments/module-providers`, `cli/cloud/migrating`, `cli/cloud/run` in v1.12.x; the content was found on other official pages. No site refused access.
- General knowledge, not checked on a page: the `$env:TF_LOG` syntax of PowerShell; `state list`, `state show`, `show` and `output` not calling the provider's API.

## Deviations
- HCL is in `text` fences (the checker rejects `hcl`). No `.fr.md`. `references` in `course.yaml` left empty: that file is not in this task.
