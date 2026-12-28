# QZ-terraform-004-21-providers-state — report (2026-12-28)

`check-quiz.ts`: 0 problem, 0 warning. 7 `single`, 3 `multi` (2, 6 and 9). Objectives: 2.1.1 (1, 4, 6, 7), 2.1.2 (3, 5), 2.1.3 (9), 2.2.1 (2, 8, 10).

## Observed with Terraform 1.12.2
- 4: `~> 3.6.0, != 3.6.3` installs `random` 3.6.2. 5: a variable in `required_providers` stops `init`.
- 6: `random` 2.3.1 to 3.9.1; `init -upgrade` fails while `tokens` keeps `< 3.0`, and stays on 2.3.1 while the root keeps `~> 2.3`.
- 7: `random` served from a local directory under a private address; same failure in the child module, also with a `provider` block in the child; `providers` map alone gives `Provider type mismatch`. The error text is that of `hashicorp/firewall` on the public registry, trimmed.
- 9: aliased `random`, provider recorded in the state for each resource, including the nested module and a root resource that refers to the module's output.
- 10: `terraform_data`, `random_pet` and three `local_file`: `2 to add, 1 to change, 2 to destroy`.

## Not observed as written
- 8: analogue only (two configurations that manage one local file undo each other at each apply). The import of a network and the tags were not run.
- 9: not run with aws.

## Documentation
- The providers pages don't describe inheritance through several levels of modules; question 9 rests on "a child inherits from its parent" and on the observation.
- The version constraints page has no example that combines `!=` with `~>`; question 4 rests on the observation.

## Chapter and mock exam
No error found. Possible addition to the chapter: a `providers` map also decides the default of the modules nested below, and source addresses aren't inherited (it says only that a child must declare its own `required_providers`).

Pages read through WebFetch (summaries); the list of `random` versions came from the registry's public JSON endpoint. No refusal.
