# QZ-terraform-004-11-infrastructure-as-code — report (2026-12-28)

`check-quiz.ts`: 0 problem, 0 warning. 8 `single`, 2 `multi` (7 and 9). Objectives: 1.1.1 (1, 4, 6, 10), 1.1.2 (3, 7, 9), 1.1.3 (2, 5, 8).

## Observed with Terraform 1.12.2 (`random`, `terraform_data`)
Analogues, not the cloud resources shown in the questions:
- 6: two resources with the same literal text and no reference start together, and the second fails.
- 8: replaced resource whose attribute feeds another: `1 to add, 1 to change, 1 to destroy`, value `(known after apply)`.
- 9: name changed, applied, then changed back: second replacement.
- 10: same block, 3 wanted, 0 / 2 / 5 in the state: 3 add; 1 add and 2 change; 3 change and 2 destroy. The server created in the console was not simulated; that part rests on the documentation and the chapter.

## Not run
- No plan with google, azurerm or aws. The HCL of question 6 passes `fmt`, but was not validated with the google provider (download too large); its arguments come from memory. The behaviour of each argument (in place or replacement) is stated in the stems of 8, 9 and 10.
- 5 (network access of the runner) and 2: documentation only.

## Close to mock-exam questions, kept because the decision differs
- 9 / 1a-revert-the-commit (revert without apply) and 1a-rebuild-after-region-loss (empty database).
- 10 / 1a-count-and-manual-delete and 1a-servers-created-by-hand.

## Chapter and mock exam
No error found. Pages read through WebFetch (summaries); no refusal.
