# Q-terraform-004-4c — report (2026-12-28)

44 questions in `content/terraform-004/questions/configuration/`, prefix `terraform004-4c-`: 4.3.1 = 16, 4.3.2 = 14, 4.3.3 = 14. 34 `single` (6 of them true/false), 10 `multi`. Difficulty: 13 easy, 21 medium, 10 hard. Validator: 0 problem.

## Run with Terraform 1.12.2 (own scratch directory, no credential)
- `plan` and `apply` with `terraform_data`, `random`, `local`, `http` (closed local port): failed validation, precondition (known at plan, known at apply, in an output, in an ephemeral block), postcondition (first apply, second apply), check (failed assertion, nested data source in error, nested `depends_on`); `validate` with an invalid default value; `regex` with `can`, `try`, `length`, `tobool`; `self`; places where `precondition` is refused; `sensitive` in display, state, saved plan and `terraform output`; `nonsensitive`; ephemeral values refused (ordinary argument, root output, `count`), accepted (provisioner), absent from the state and from a saved plan.
- Every HCL exhibit of a stem passes `fmt -check`, and `validate` with stubs, except the three that are refused on purpose (the expected error was observed). Providers: aws 6.75.0, vault 5.14.0, http, random.

## Not run (documentation only)
- No `plan` or `apply` with aws or vault: effect of `password_wo_version`, content of the state after a Vault data source, lease end, child token of 20 minutes, reduced Vault role, dynamic credentials in HCP Terraform, health assessments.
- "The apply is refused because the credentials expired" and "AWS refuses the calls" follow the tutorial "Inject secrets into Terraform using the Vault provider".

## Doubts
- Vault provider: its overview page says that everything read from Vault reaches the state; the pages of its ephemeral resources say the contrary for them. The questions follow the latter, as the course does.
- `limit-of-the-child-token`: that the leases end with the child token comes from the provider overview (`max_lease_ttl_seconds`), not from a test.
- `own-attribute-in-postcondition`: `self` in a postcondition was tested with `terraform_data`, not with `aws_instance`.
- Registry pages are rendered by JavaScript and all have the title "Terraform Registry": the text was read through the registry's public JSON endpoints on the same host, and the reference titles use the `page_title` of each document.
- Four references go to `developer.hashicorp.com/vault/docs/concepts/lease` (same host, Vault documentation). Pages were read through WebFetch (summaries). No site refused access.

- `data-source-with-write-only`: with vault 5.14.0, `validate` succeeds and warns that the data source `vault_kv_secret_v2` is deprecated in favor of the ephemeral resource. The question does not mention it.

## Duplicates
- `dups.py`: the only pair with an earlier batch that touched the same point (`4a-data-lifecycle`) was removed by changing the option in `where-precondition-fits`. The remaining high scores are between questions of this batch that share an exhibit (database block, network and server) with different decisions and answers.

## Deviations
- 4.3.1 has 16 questions and 4.3.3 stays at 14, 4.3.2 has 14 (±1 allowed).
- One read-only `git status` was run by mistake at the end of a command, although the task forbids git. Its output was discarded and nothing changed.
- The disk of the machine was almost full: the provider cache of this task was deleted after the tests.
