# QZ-autocor-23-pipeline-failures — end-of-chapter quiz, AUTOCOR chapter 23

`content/autocor/quizzes/23-pipeline-failures.yaml`: 10 questions, `draft`, English only, all for objective 2.2.1. `npx tsx factory/check-quiz.ts autocor 23-pipeline-failures` → 0 problem(s), 0 warning(s).

Types: single 6, multi 2 (one "Choose two", one "Choose three"), ordering 1, dragdrop 1. Difficulty: 1, 1, 2, 2, 2, then 3 for positions 6 to 10.

## Decisions tested, compared with the mock-exam batch 2b

- New: wrong image tag (1), `unreachable` against `failed` in the recap (2), file hidden by `.gitignore` (3), failures worth a retry (4), two Python images giving two ansible-core releases (5), order in which five defects appear (6), four causes behind pytest errors (7), saved exit code never returned (8).
- Closest pairs, to compare in review: 9 and `autocor-2b-drift-check` (9 adds `allow_failure:exit_codes` and an error night); 10 and `autocor-2b-virl2-window-multi` / `autocor-2b-virl2-old-controller` (10 looks for one client for two controllers); 7 and `autocor-2b-match-failure-family`.

## Verified on 2026-12-22

- Pages fetched: docs.gitlab.com (debugging, YAML reference, scripts and job logs, unit test reports), developer.hashicorp.com (`terraform plan`), docs.ansible.com (playbooks, error handling, support matrix), git-scm.com (gitignore), urllib3.readthedocs.io (1.26.x utilities), pubhub.devnetcloud.com (virl2_client).
- Run in the scratch folder: the pip error of question 3 and the `.gitignore` behaviour (throwaway Git repository), the four pytest error lines of question 7 (urllib3 2.8.0, pytest 9.1.1; a dummy module name was used for `ModuleNotFoundError`), and the exit codes of the question 8 script in bash with and without `exit $exit_code`.
- `pip download` for Python 3.10 and 3.12: ansible-core 2.17.14 and 2.21.7 (question 5); `virl2-client<2.10.0` selects 2.9.1 (question 10).

## Not verified by execution

- No GitLab instance, Terraform, Ansible or CML controller was used. Questions 1, 2, 6 and 9 rest on the documentation. The recap of question 2 follows the layout of `autocor-2b-recap-failed-host`.
- Question 6: no single page gives the complete order. It follows from the documented steps (pipeline creation, runner tags, image, `before_script`, `script`).

## Chapter and mock-exam questions

- No error that changes an answer.
- Precision, no correction needed: the rule of the last 3 minor versions is written as such in the code of virl2-client 2.10.1 and 2.11.0. Client 2.9.1 uses an explicit list of refused controllers (2.0.0 to 2.6.1) instead, which gives the same result for question 10: it accepts 2.7.2 and only warns on 2.11.0. Question 10 depends on this code, read in the packages; the published API page only gives the general rule.
- The chapter says that `ansible-playbook` exits non-zero for an unreachable host. Not contradicted, but no exit code was confirmed on a fetched page; question 2 gives the job status in the stem.
