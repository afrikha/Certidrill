# Q-terraform-004-2a — report (2026-12-28)

37 questions in `content/terraform-004/questions/fundamentals/`, prefix `terraform004-2a-`: 19 on 2.1.1, 18 on 2.1.2. 28 single (4 of them true/false), 9 multi. Difficulty 11 / 19 / 7. English only. `validate.ts`: 0 problem. `dups.py` 0.45: one pair, inside the batch, with two different decisions (plain `init` / `init -upgrade`): kept.

## Run with Terraform 1.12.2 (AWS variables of the environment unset, no credential used)
- Every HCL block of the stems passes `fmt -check`; the messages quoted were observed.
- Lock file, with `random`, `time`, `null`: recorded version kept, version out of range, `-upgrade`, `-lockfile=readonly` (new provider and version out of range fail; new resource, newer release and missing `.terraform` don't), entry removed at the first `init` after the apply, `providers lock` with several platforms.
- Constraints: `~>`, exclusions and prerelease versions, with a local mirror of dummy packages at `terraform.example.com/platform/inventory`; root and child constraints that conflict; `required_version` not met; `version` in a `provider` block; missing `source`; missing `version`; invalid source strings.
- Installation without network, simulated by an unreachable proxy for the test process only: `filesystem_mirror` and `-plugin-dir` work; `plugin_cache_dir` and `-lockfile=readonly` fail.
- Provider configuration: no `provider` block; misspelled argument and unknown resource type (aws, `validate` only, no connection for the first); module with its own `provider` block and `for_each`, `count`, `alias`, then block moved to the root (aws, `init` and `validate`); module removed with its `provider` block (`tls`); provider function with and without `required_providers` (`time`).

## Not run (documentation only)
- `lock-several-platforms`: the failure on a Mac. The command and the checksums it adds were run on Linux.
- `expired-credentials`, `commands-without-credentials`: no `plan` or `apply` with aws. `init` and `validate` without credentials were run.
- `upgrade-stays-in-constraint`: aws versions as in the registry, but the behaviour was run with `random`.
- `missing-resource-type`: the version that adds the type (5.90) is an illustration.

## Doubts
- `values-known-before-apply`: the documentation forbids computed attributes in a `provider` block, but 1.12.2 accepts one in `validate` and `plan` (seen with `tls`). The stem therefore asks which expressions follow the documented rule, not what Terraform does.
- `source-omitted`: the error message suggests `datadog/datadog`; the explanation says so.
- `partner-badge`: the registry also has a Partner Premier badge; it isn't among the options.
- The claim that `random` calls no remote API isn't on a page that could be read (the registry page needs JavaScript); the providers page only says that some providers offer local utilities such as random numbers.

## Deviations
- HCL in `text` fences, as the profile asks. Pages read through WebFetch (summaries). No site refused access.
