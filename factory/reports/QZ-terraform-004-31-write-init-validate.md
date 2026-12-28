# QZ-terraform-004-31-write-init-validate — report (2026-12-28)

10 questions, English only: 3.1.1 = 2, 3.1.2 = 3, 3.1.3 = 2, 3.1.4 = 3. 6 single, 4 multi (4, 6, 8, 10). `check-quiz.ts`: 0 problem, 0 warning.

## Run with Terraform 1.12.2 (`random`, no credential)
- Q2, Q5, Q7: `fmt` alone, `-recursive`, and the four option sets of Q7, with their exit codes.
- Q3: new `random_password` planned without `init`; `local_file` and `http` refused.
- Q4: `validate` and `fmt` without a network, including `validate` with a `backend "s3"` block; `init -upgrade` fails.
- Q8: each of the five mistakes, one by one.
- Q9: `init -backend=false`, `validate`, then `plan`, with a `local` and an `s3` backend: "Backend initialization required".
- Q10: 3.5.1 locked, `~> 3.5.1` changed to `~> 3.5`: `plan` works, plain `init` keeps 3.5.1.

## Documentation only
- Q1 and Q6 (workflow pages and automation tutorial). Q3: a new `module` block needs `init` (observed by batch 3a, not repeated).
- Q4: `plan` and `apply` offline with AWS and S3 weren't run.

## Doubts
- The init page advises `-backend=false` only for a directory already initialized for its backend; the validate page recommends it for validation. Q9 uses it for validation, and its answer rests on the observed error.
- Near the bank, but a different decision: Q9 and `3a-ci-no-backend`; Q6 and `3b-apply-exactly-what-was-reviewed`; Q10 and `2a-clone-uses-recorded-version`.
- WebFetch returns summaries, not raw text. No site refused access. No error found in the chapter or in the mock-exam questions read.
- Titles in `references` are written without the site suffix.
