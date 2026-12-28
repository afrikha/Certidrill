# QZ-terraform-004-81-hcp-terraform — report (2026-12-28)

10 questions, English only: 8.1.1 = 2, 8.1.2 = 2, 8.2.1 = 3, 8.2.2 = 3. 7 `single` (one true/false), 3 `multi` (positions 6, 7, 10). `check-quiz.ts`: 0 problem, 0 warning.

## Observed with Terraform 1.12.2 (`tf/QZ-terraform-004-81`, deleted)
- 04: a list written as a string gives `list of string required`; the same value as an HCL expression is accepted. Observed with `-var-file`, not in an HCP Terraform workspace.
- 05: with a token in `credentials.tfrc.json` and another in `TF_TOKEN_...`, `init` sends the one of the variable, and prints `unauthorized` when it is refused. Observed against a small HTTPS server on localhost with invented tokens. Also: one `terraform login` canceled at its confirmation, with the invented value `dummy` in `TF_TOKEN_app_terraform_io`; its discovery request to app.terraform.io may have carried this value (no real credential).
- 06: an object created outside Terraform gives no change in a plan, an altered managed object does; a failed `check` is a warning, a failed `postcondition` an error. Observed with a local plan, not with a real health assessment.

## Not run (documentation only, needs an account)
- 02, 03, 07, 08, 09, 10, the HCL box (04) and the health assessments (06).

## Doubts
- 06: the health page doesn't say in so many words that unmanaged objects are ignored, nor that policies aren't evaluated. The first rests on its definition of drift and on the local plan, the second on the run stages page.
- 09: the settings page says only that a move "can change" permissions. The answer is deduced from the additive model. The project permissions page speaks of all the workspaces of the project, without the word "future"; the chapter and `8b-project-role-future-workspaces` say so.
- 09 is the remedy to the situation that `8b-role-on-project-and-workspace` asks to diagnose; 08 combines rules that three mock-exam questions test one at a time.

## Chapter 81: points to complete (nothing changed)
- "Provider credentials must be in the workspace: those of your shell do not follow" is right for credentials, but the CLI workflow and variables pages say that the `TF_VAR_` variables of the local shell are used by a CLI run, above the workspace variables. The chapter doesn't mention this exception. No question depends on it.
- The cost estimation page ties cost data to Sentinel policy checks, which it calls the legacy execution mode. The table of stages doesn't say so. A question on this point was dropped.
- The stages table leaves out fetching and the pre-plan, post-plan, pre-apply and post-apply stages, covered only by the sentence on run tasks.
- No error found in the mock-exam questions of the four objectives (stems and options read; explanations read for a few only).

## Sources
WebFetch on developer.hashicorp.com only (summaries, not raw text; cloud-docs pages aren't versioned). `language/v1.12.x/terraform/cloud` answers 500: not used, not tried again.
