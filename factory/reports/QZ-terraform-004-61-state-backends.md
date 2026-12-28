# QZ-terraform-004-61-state-backends — report (2026-12-28)

10 questions, English only: 6.1.1 = 1, 6.1.2 = 2, 6.1.3 = 3, 6.2.1 = 4. 8 single (one true/false), 2 multi (positions 7 and 9). `check-quiz.ts`: 0 problem, 0 warning.

## Run with Terraform 1.12.2 (`terraform_data`, `hashicorp/consul`; AWS variables unset, no credential)
Remote state and in-place drift came from a small server written for the test, on 127.0.0.1: the `http` backend, and the key/value calls that the `consul` provider makes. No Consul server or account was used.
- q2: an apply of 12 s with `-lock-timeout=3s` wasn't interrupted; another plan with `-lock-timeout=20s` waited for it.
- q3: the same code in two empty directories: 5 to add each time.
- q4: block removed, then `init -migrate-state` (local file written, no changes in the next plan).
- q5, q8: value changed in place outside Terraform, then the commands of the stems, and the plan after the code was corrected.
- q6: `plan -out` takes and releases the lock (server log); the other apply succeeds; `Saved plan is stale`.
- q7: `removed` on a module with and without `destroy = false`, module still declared, `count = 0`, `moved` without `to`.
- q9: older state copied over the newer one after the answer `yes`; next plan: 2 to add; old state still in place.
- q10: `1 to add, 0 to change, 2 to destroy`, with one move.

## Not run
- The questions name S3 buckets, servers, a disk and queues; the behavior was observed with the resources and backend above, not with a cloud account.

## Doubts
- q7: the v1.12.x `removed` page only speaks of resource addresses. The module address is documented on "Use modules in your configuration", and was observed.
- Observed, not used: after the `backend` block is deleted, `init -reconfigure` reports a success, but the next `plan` still fails with "Backend initialization required" (`Unsetting the previously set backend`). The explanation of q4 only says that nothing is copied.

## Chapter and mock exam
- Chapter 61 says that the `from` address of a `removed` block "designates the whole resource". It could add that a module address is accepted.
- `-migrate-state` when the destination already has a state (q9) isn't in the chapter: one sentence would help.
- No error found in the mock-exam questions read.
- Neighbours, different decision: q6 / `3b-events-that-make-plan-stale` (here: how long the lock lasts); q9 / `3a-reconfigure-backend` (here: the result of the wrong command); q8 / `3b-skip-refresh-misses-deletion` and `6b-plan-after-refresh-only-apply` (here: the sequence of the two).
