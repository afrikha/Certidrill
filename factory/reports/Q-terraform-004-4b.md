# Q-terraform-004-4b — report (2026-12-28)

45 questions, English only: 15 for each of 4.2.1, 4.2.2 and 4.2.3; 36 single (4 of them true/false), 9 multi; difficulty 14 / 23 / 8. Validator: 0 problem.

## Run with Terraform 1.12.2
- Every HCL block shown in a stem: `fmt` clean. AWS fragments: `validate` only, provider 6.75.0, with stub variables; no credential.
- `plan` or `apply` with no provider, `terraform_data`, `local` or `tls`: precedence (default, environment, `terraform.tfvars`, two `.auto.tfvars`, both orders of `-var` and `-var-file`), undeclared names, `nullable`, reserved names, reference in a `default`, two `locals` blocks, child module inputs and outputs, `terraform output` (plain, `-raw`, `-json`, output not yet applied), all type conversions used as answers or distractors, `count` on a string flag, `for_each` from a list of objects, `file()` on a file created by the same run, `dynamic` with a splat on `null`.
- `terraform console`: results and errors of the functions, `for`, splat and conditional expressions, distractors included.

## Not run
- `access_logs` (load balancer) and `ingress` were validated, not planned. The behaviour of the `dynamic` block (no block for `null`, one block with `[var.x]`, refusal of `each.value`, `count.index` and `dynamic.value`) was observed on the `subject` block of `tls_self_signed_cert`.
- The effect of an empty string or `"false"` as `kms_key_id` on the AWS side: reasoning only (the conversion itself was observed).
- `terraform show NAME` was run with the output name `a`; `validate`, `show` and `graph` as distractors of the console question rest on their documentation.

## Doubts
- `each.value`, `count.index` and `dynamic.value` inside a `dynamic` block pass `validate` with a variable `for_each`; the error comes at `plan`. The question doesn't say when.
- The variables page puts HCP Terraform values at the same rank as the command line: not tested here.
- WebFetch returns summaries, not raw text. The page titles were read from the HTML of each page. No site refused access.

## Close pairs
`dups.py`: no pair with another batch tests the same decision. The closest, `output-of-a-child-missing` and 5a `output-of-a-whole-module` (0.57), ask different things.

## Deviations
- 9 multi instead of 10.
