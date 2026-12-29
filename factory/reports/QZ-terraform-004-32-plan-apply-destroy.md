# QZ-terraform-004-32-plan-apply-destroy — report (2026-12-28)

10 questions, English only: 3.2.1 = 4, 3.2.2 = 3, 3.2.3 = 3. 8 single, 2 multi (7, 10). `check-quiz.ts`: 0 problem, 0 warning.

## Run with Terraform 1.12.2 (`random`, `local`, `terraform_data`, no credential)
- Q1, Q2: comment in a plan, end of an apply.
- Q3: `-replace` with an index, and without one on a `count` resource (warning, no change); `-target` on an unchanged instance (no change).
- Q4: `destroy` without the variable file (asks for the value, then fails), then with it.
- Q5: warning of a targeted apply.
- Q6: block deleted while another block refers to it: "Reference to undeclared resource", state unchanged.
- Q7: the extract comes from an observed plan, shortened.
- Q8: the four procedures. Also seen: `terraform destroy` run directly after writing the `removed` block, without the apply, deletes the object despite `destroy = false`.
- Q9: observed with `command = "exit 1"` in place of the script.
- Q10: failed creation with `-/+` (old object gone, absent from the state) and `+/-` (old object kept).

## Transpositions
- Servers, subnets and buckets (Q3, Q6, Q8, Q10) were replaced by local resources in the tests. No plan with the `aws` provider.

## Doubts
- The chapter could say that a `removed` block needs an apply before `terraform destroy` (see Q8).
- Near the bank, but a different decision: Q8 and `3b-stop-managing-keep-running`; Q9 and `3b-failed-provisioner-next-plan`; Q4 and `3b-var-not-remembered`.
- No question depends on what a targeted destroy does to the dependents of its target (documentation and observation differ).
- WebFetch returns summaries, not raw text. No site refused access. No error found in the chapter or in the mock-exam questions read.

## Incidents
- The permission control refused an `rm -f` with a shell variable in its path (test state files). Removal dropped; the test was run in a new directory.
- One `random` provider process left over from my own tests was stopped by its process id.
