# Q-terraform-004-7a — report (2026-12-28)

43 questions, English only, domain `maintenance`, prefix `terraform004-7a-`: 7.1.1 = 15, 7.1.2 = 14, 7.1.3 = 14. 33 single (4 of them true/false), 10 multi. Difficulty 12 / 22 / 9. `validate.ts`: 0 problem.

## Run with Terraform 1.12.2 (providers random, local, terraform_data; cloud variables of the environment unset)
- **Import block**: missing `resource` block, `-generate-config-out` (new file, existing file, target already written, literal values), replacement (`1 to import, 1 to add, 0 to change, 1 to destroy`), update in place, `for_each` with each of the four targets of the question, block in a child module (refused by `init`, `validate` and `plan`), root block with a module address, block deleted or kept after the apply, both blocks deleted, `id` from a variable and from an attribute unknown at plan, `id` with `identity`, destroy of an imported object.
- **Command**: missing block, empty block, address already used, `state rm` then import, instance of a resource in a module.
- **Inspection**: `state list` (all, resource, module and nested module, `-id`, invalid addresses), `state show` (with `count`, invalid addresses, sensitive attribute), `show` with and without a saved plan, `show -json`, `output` with `-raw`, `-json`, `-no-color`, new output before the apply, `-json` refused by `state list`, `state show` and `graph`, object deleted by hand, resource not applied, `state rm`.
- **Logs**: every level, `off`, empty, `0`, `false`, `verbose`, `JSON`, `TF_LOG_CORE` and `TF_LOG_PROVIDER` alone and together, `TF_LOG_PATH` alone and with two runs, standard output redirected, invalid options of `plan`.
- **aws 6.75.0, `validate` only**: the `for_each` import, the default security group import, the `identity` import.

## Not run
- No `plan`, `apply` or `import` with aws. The scenarios with servers, buckets, databases and VPCs transpose behaviour observed with `random`, `local` and `terraform_data`.
- `hcp-workspace` (no account) and `where-to-report` (no failing provider) rest on the documentation.

## Doubts
- `import-block-in-child`: the v1.12.x pages read show the block in the root module but don't state that it is refused elsewhere. The answer rests on the error message of 1.12.2.
- `unknown-level`: the debugging page says "any value"; the fallback to `TRACE` with a warning was observed.
- The debugging page says that `TF_LOG` must be set for `TF_LOG_PATH` to work. `TF_LOG_CORE` with `TF_LOG_PATH` also writes the file (observed, and shown in the troubleshooting tutorial): `core-log-in-file` relies on it.
- `TF_LOG_CORE=off` together with `TF_LOG=TRACE` didn't silence Terraform's own logs, while `TF_LOG_PROVIDER=off` silenced the plugins. No question on mixing `TF_LOG` with the two others.
- Configuration generation is experimental, and works only for resources of the root module (error message observed); the second point isn't in a question.

## Close pairs
`dups.py` (0.45, then 0.40 on the whole bank): one question of this batch (sensitive output shown by `terraform output`) tested the same decision as `terraform004-4c-raw-output-shows-value` and was replaced by `what-state-show-reveals`. The other pairs share a setting but test different decisions.

## Notes
- The disk of the machine was full for a while: the aws provider was read from the cache of another task (`tf/c004-1/cache`) through `-plugin-dir`, without modifying it.
- Pages of developer.hashicorp.com read as HTML, one by one. No refusal, no sample questions opened. The troubleshooting tutorial and the HCP Terraform page have no v1.12.x address.
- HCL is in `text` fences, as the profile asks.
