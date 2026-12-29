# Q-terraform-004-8b — report (2026-12-28)

33 questions, prefix `terraform004-8b-`, English only: 8.2.1 = 17, 8.2.2 = 16. 25 single (3 of them true/false: 2 true, 1 false), 8 multi. Difficulty 10 / 16 / 7. Validator: 0 problem.

## Run with Terraform 1.12.2 (`tf/Q-terraform-004-8b`)
- `region-in-the-wrong-category`: a variable without default and an environment variable named `region` give "No value for required variable" (exit code 1); `TF_VAR_region` works. Observed locally, not in an HCP Terraform run.
- `read-the-subnet-id`: a configuration with `tfe_outputs` (provider `hashicorp/tfe`) passes `fmt -check` and `validate`. No plan.

## Not run (documentation only)
- Everything else needs an HCP Terraform account: roles, policies, health assessments, change requests, private registry, dynamic credentials, variable precedence, variable sets, run triggers, projects. The Health summary and the tables in the stems are our own illustrations, not copies of the interface.

## Doubts
- `tfe_outputs`: the workspace best practices page says that remote state sharing must be enabled for it; the state page says that the sharing settings don't apply to it. No question depends on this.
- `move-to-another-project`: the settings page says that access can change with the project. The effect on variable sets is deduced from the rule that a project's set applies to the workspaces of the project; no page read describes the move itself.
- `two-sets-same-scope`: the documentation speaks of the lexical order of Unicode code points. The question uses two lowercase names, for which this is the alphabetical order.
- `opa-mandatory-failure`: overriding an OPA mandatory policy is documented on both pages used. No question asks who can override a hard mandatory Sentinel policy; this level appears only as a wrong option in `tagging-rule-first-month`.
- Edition limits are never mentioned: several of these features aren't in every edition.
- The cloud-docs pages aren't versioned. Stacks and Terraform policy (1.17) are left out.

## Close pairs
`dups.py` (threshold 0.45, whole list: with the maximum of 60, the output was cut at 60 of 143 pairs): two pairs, both on different decisions. `partner-calls-private-module` / `recommended-public-modules` (0.49, inside this batch), and `priority-set-against-var` / `8a-variable-changed-before-confirmation` (0.46, same sample values, precedence against values fixed at the start of a run). Batch 8a was present; later batches weren't necessarily complete. Nearest neighbors checked by hand: `4c-evaluated-between-runs`, `4c-hcp-terraform-without-vault-token`, `5a-modules-for-members-only`, `5a-new-release-not-listed`, `8a-auto-apply-and-the-cli`. No question on publishing a module version with a tag, already in 5a.

## Sources
- developer.hashicorp.com only, through WebFetch (summaries, not raw text); page titles from the HTML `<title>`. No refusal. 404: `workspaces/run-triggers`, `policy-enforcement/view-results`, `registry/manage-module-versions`. No practice assessment or sample question opened.

## Deviations
- 3 true/false questions instead of about 4 (one in eight).
