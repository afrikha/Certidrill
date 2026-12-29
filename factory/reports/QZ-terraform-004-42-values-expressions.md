# QZ-terraform-004-42-values-expressions — report (2026-12-28)

10 questions, English only: 7 `single`, 3 `multi` (positions 5, 7, 9). Objectives: 4.2.1 × 3, 4.2.2 × 2, 4.2.3 × 5. `check-quiz.ts`: 0 problem, 0 warning.

## Run with Terraform 1.12.2 (no credential)
- `plan`, `apply` or `console`, without provider or with `terraform_data`: local value with `-var`, `.tfvars` and `TF_VAR_` (1), the four name expressions on 12 instances (3), `terraform.tfvars.json` against the other sources (4), map replaced and not merged (6), set of numbers and its refusal by `for_each` (7), the four `for_each` values (8), the five expressions on a null value (9), the output with conversion, default, filter and grouping (10).
- Question 5: `dynamic "lifecycle"` and `dynamic "provisioner"` refused by `validate`; the three other blocks accepted by `validate` with aws 6.75.0 (cache of an earlier batch), not planned.
- Question 2 rests on the documentation.

## Observed, not stated on the pages read
- The variables page doesn't say whether maps from several sources are merged (question 6): the answer is the observed behavior, consistent with "the last value wins".
- The `try` page doesn't describe a first argument that is null (question 9): observed; it follows from the rule "first argument without an error".

## Chapter and mock exam
- No error found in chapter 42 or in the mock-exam questions of 4.2.1, 4.2.2 and 4.2.3. Useful additions to the chapter: a map is replaced as a whole by the stronger source; `try`, `can` and `lookup` don't replace a null value.

## Closest mock-exam questions
- Question 1 and `4b-default-built-from-variable`: opposite direction (local to variable).
- Question 10 and `4b-names-grouped-by-team`: same `...`, here combined with type conversion, a default and a filter.
- Question 9 and `4b-size-missing-from-the-map`: missing key there, null value here.

No decision is shared with the quiz of chapter 41. WebFetch returns summaries, not raw text. No site refused access, no command refused.
