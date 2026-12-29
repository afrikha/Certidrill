# QZ-terraform-004-51-modules — report (2026-12-28)

10 questions: 5.1.1 = 3, 5.1.2 = 3, 5.1.3 = 2, 5.2.1 = 2; 7 single (1 true/false), 3 multi. `check-quiz.ts`: 0 problem, 0 warning.

## Observed with Terraform 1.12.2 (own directory, no credential)
- 04, 05: `terraform get` with the public module `hashicorp/consul/aws`: `//` with `version`, address without the double slash (refused), `?ref=` on a registry address (refused), `~>` with two and three numbers, explicit range.
- 06: registry module replaced with a local copy (`version` kept: refused; removed: accepted) with `hashicorp/dir/template`; "no changes" after a change of source with the same label, with two identical local modules made of `terraform_data`.
- 07: the four expressions. 08: 1.0.0 kept by a wider constraint, replaced by a plain `init` with an exact one; no lock file entry for a module (`hashicorp/dir/template`).
- 09: each missing element, `-var` and `TF_VAR_`. 10: apply without `depends_on`, then `Error: Cycle` with it, using `terraform_data`.

## Not observed
- 02: documentation page only (same rule in the chapter).
- 03: the publication on the registry; 04: the HCP Terraform private registry. The addresses with `example-org` are fictional.
- 09: `terraform.tfvars` in a child directory was tested by batch 4b, not again here.

## Doubts
- 03: the publish page doesn't say how the namespace is chosen, so the stem gives it.
- 10: the `depends_on` page doesn't mention cycles; the graph page says that the graph is checked for cycles. The answer rests on the observed error.
- `depends_on = [var.x]` in a `module` block passes `validate` in 1.12.2: the explanation of 09 says only that it carries no value.
- Pages were read as WebFetch summaries. No site refused access.

## Chapter and bank
- No error found in the chapter or in the mock-exam questions of these objectives.

## Deviation
- One read-only `git status` was run by mistake at the end of a command, although the task forbids git. Its output was discarded and nothing changed.
