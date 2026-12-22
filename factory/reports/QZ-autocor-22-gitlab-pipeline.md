# QZ-autocor-22-gitlab-pipeline — end-of-chapter quiz, AUTOCOR chapter 22

`content/autocor/quizzes/22-gitlab-pipeline.yaml`: 10 questions, `draft`, English only, all for objective 2.3.1. `npx tsx factory/check-quiz.ts autocor 22-gitlab-pipeline` → 0 problem(s), 0 warning(s).

Types: 1–4 single, 5 multi (two) (difficulty 1, 1, 2, 2, 2); 6 dragdrop, 7 single, 8 ordering, 9 multi (two), 10 multi (three), all difficulty 3.

## Decisions tested, compared with the mock-exam questions

- New: masked secret readable in an artifact (3), `dependencies: []` as the answer (4), which post-validation commands fail a job by themselves (5), jobs added for four pipeline events (6), a plan made in the merge request pipeline and missing in the default branch pipeline (7), `allow_failure: true` that keeps a `when: on_failure` rollback from starting (10).
- Closest pairs, to compare in review: 4 and `autocor-2c-dependencies-filter` / `autocor-2c-needs-artifacts-false`; 5 and `autocor-2c-drift-check-stage` / `autocor-2b-match-exit-codes` / `autocor-3d-gate-run-job`; 6 and `autocor-2c-dd-rule-expressions` / `autocor-2c-rules-order-never`; 7 and `autocor-2b-plan-in-cache` / `autocor-2b-needs-not-added`; 8 and `autocor-2c-multi-needs-graph` (8 is a timeline in which the validation ends before the deployment starts); 9 and `autocor-2c-dependencies-filter` (9 asks how to close a bypassed gate; `dependencies: [plan]`, also valid, is not offered).
- Inside the quiz, 8 and 9 both rest on `needs` ignoring the stage order: 8 reads a timeline, 9 repairs a deploy job.

## Verified

- Pages of docs.gitlab.com, developer.hashicorp.com and pubhub.devnetcloud.com fetched on 2026-12-22; reference titles are the page titles.
- YAML exhibits parsed with PyYAML 6.0.3; none is longer than 15 lines. Question 8: render 0–3, toolchain 0–8, verify-production 3–9, dry-run 8–12, deploy-production 12–17.
- Question 5, option a: `ansible-playbook --check --diff` run on localhost with ansible-core 2.22.1 and one pending change (`changed=1`) returns 0. No fetched page states this exit code.

## Not verified by execution

- No GitLab instance was available: job creation, start order, blocking and rollback behaviour rest on the GitLab documentation.
- Question 10, statement c: `rollback-production` runs although the stage between it and the failed job is skipped. This follows from the definition of `on_failure` ("at least one job in an earlier stage fails"); the page does not show this exact case.

## Chapter 22: for FIX-autocor-course

1. Terraform example: `apply` has `needs: [plan]`, so it ignores the other prevalidation jobs and can be started while a check is running or after it has failed. This is the fault that question 9 repairs. Correction: remove `needs`, or list all the prevalidation jobs, and add a sentence on the trap. https://docs.gitlab.com/ci/yaml/needs/
2. Addition in the gating section: a job with `allow_failure: true` is considered successful, so a later `when: on_failure` job does not start (question 10, statement b). https://docs.gitlab.com/ci/yaml/
3. Addition in the post-validation row: an idempotence re-run that shows `changed` tasks still returns 0, so the job does not fail by itself (question 5).
4. The points already listed in `FIX-autocor-bank-iac-1.md` (three-stage pipeline, `after_script`, 30 days by default, "should not combine") still apply; no answer of the quiz depends on them. On the 30 days, the GitLab caching page says "30 days by default", while the YAML reference gives the instance-wide setting.

No error found in the mock-exam questions of objective 2.3.1.
