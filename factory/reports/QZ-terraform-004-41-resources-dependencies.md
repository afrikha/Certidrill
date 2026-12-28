# QZ-terraform-004-41-resources-dependencies — report (2026-12-28)

10 questions, English only: 7 `single` (1 true/false), 3 `multi` (positions 5, 7, 9). Objectives: 4.1.1 × 3, 4.1.2 × 3, 4.1.3 × 4. `check-quiz.ts`: 0 problem, 0 warning.

## Run with Terraform 1.12.2 (no credential)
- `plan` or `apply` with `local`, `random`, `terraform_data`: data source on a missing file (1), `count.index` (2), `depends_on` between modules, with and without (3), duplicate in `toset()` (4), renamed map key (6), the five changes, two of which cause a cycle (7), the four forms of `replace_triggered_by` (8), read during the plan or during the apply (9), unknown `for_each` keys caused by `depends_on` (10).
- Question 5 (aws): `validate` and `terraform graph` only, provider 6.75.0 read from the cache of an earlier batch. The order of creation was observed on an equivalent with `terraform_data`.
- Questions 2 and 8 show `aws_instance`: `validate` only; the behavior was observed with `terraform_data` and `random_pet`.

## Documentation and tool
- The data sources page still says that `count` starts at 1 (already reported). Question 2 relies on the `count` page and on the observation: 0.
- The data sources page doesn't say what happens when no object matches. Question 1 only says that nothing is created.

## Chapter and mock exam
- No error found in chapter 41. It doesn't say that `replace_triggered_by` accepts `count.index` and `each.key` (question 8), nor that a postponed data source can make `for_each` fail (question 10; it follows from two rules of the chapter). One sentence on each would help.
- Reference titles: the mock-exam questions that cite the `depends_on` page call it "depends_on reference"; the browser title is now "depends_on meta-argument reference". Minor.

## Closest mock-exam questions
- Question 8 and `4a-trigger-on-attribute` / `4a-trigger-on-variable`: same argument; here the decision is which instance is replaced.
- Question 5 and `1a-independent-resources-parallel`: same rule, applied to an exhibit.

WebFetch returns summaries, not raw text. No site refused access, no command refused.
