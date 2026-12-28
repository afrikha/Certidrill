# QZ-terraform-004-71-import-inspect-debug — report (2026-12-28)

10 questions, English only: 7.1.1 = 5, 7.1.2 = 2, 7.1.3 = 3. 8 single, 2 multi (positions 7 and 8). `check-quiz.ts`: 0 problem, 0 warning. No decision shared with the quiz of chapter 61.

## Run with Terraform 1.12.2 (`random`, `terraform_data`; AWS variables unset, no credential)
- q3: the four commands on a resource with `count`.
- q4: the same identifier imported at two addresses: both imports succeed.
- q5: the value of a `sensitive` variable appears in clear text in the `TRACE` and `DEBUG` logs.
- q6: `id` from a variable, two blocks with the same `to`, reference to the imported resource, list in `id`.
- q7: the five files, with the password searched in each one.
- q8: the three files after a failed plan. The error is also logged as an `[ERROR]` line in `tf.log`; no option depends on it.
- q9: two directories on one shared state (`http` backend on a local test server): `1 to destroy` from the one without the `resource` block.
- q10: `1 to import, 1 to add, 0 to change, 0 to destroy`, with a map that grows after a first import.

## Not run
- No `plan`, `apply` or `import` with aws. The scenarios with servers, networks and queues transpose what was observed with `random_string`.

## Doubts
- q5: the debugging, troubleshooting and sensitive data pages (as read through WebFetch) don't say that logs can contain secrets. The answer rests on the observation.
- q4: the documentation warns against two addresses for one object, but doesn't say that the command accepts it. Observed.

## Chapter and mock exam
- **Chapter 71, "Exam trap" on `sensitive`, inaccurate**: "Only the general list and the readable display hide it." The readable display of the state doesn't always hide it. When a sensitive variable is given to an ordinary attribute, `terraform show` and `terraform state show` can print the value: seen on the computed `output` attribute of `terraform_data`. Only attributes that the provider marks as sensitive are always masked. No question depends on this: q7 uses `random_password`, and the readable form of a plan.
- No error found in the mock-exam questions read.
- Neighbours, different decision: q3 / `7a-filter-by-module` and `7a-state-show-count`; q7 / `7a-hidden-attribute`; q8 / `7a-redirected-stdout` (here: `TF_LOG_PATH` and the error stream together).
