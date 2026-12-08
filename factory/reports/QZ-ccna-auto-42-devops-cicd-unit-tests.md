# QZ-ccna-auto-42-devops-cicd-unit-tests — report

File written: `content/ccna-auto/quizzes/42-devops-cicd-unit-tests.yaml` (10 questions, `ccnaauto-qz-42-01` to `-10`, English only).
Check: `npx tsx factory/check-quiz.ts ccna-auto 42-devops-cicd-unit-tests` → 0 problem(s), 0 warning(s), run before and after the candidate reread.

## Layout

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 4.12.1 | 1 | single | Blameless postmortem after an outage (failure leads to inquiry) |
| 2 | 4.5.1 | 1 | single | The CI server sees a test failure through the non-zero exit status of unittest |
| 3 | 4.4.1 | 2 | single | Secret and dependency scan stage before the image is published |
| 4 | 4.5.1 | 2 | single | `assertIs(x, True)` and not `assertTrue` / `assertIsNotNone` / `assertNotEqual(x, False)` for a truthy dict |
| 5 | 4.12.1 | 2 | single | Lead time for changes calculated from a timeline (commit to production) |
| 6 | 4.4.1 | 3 | dragdrop | Checks matched to pipeline stages (unit with patched `requests.get`, scan, staging integration, release approval) |
| 7 | 4.12.1 | 3 | multi (2 of 5) | Replace a weekly CAB with peer review + automated tests, keeping an auditor's two-person rule |
| 8 | 4.5.1 | 3 | multi (3 of 6) | Reading a verbose run: FAIL vs ERROR vs skipped, no failfast, non-zero exit |
| 9 | 4.4.1 | 3 | single | Mutable branch tag lets another pipeline overwrite the tested image; tag per commit |
| 10 | 4.5.1 | 3 | single | Alphabetical order + fresh `setUp()` fixture per test → `.F` |

None reuses a mock-exam decision: the bank's 4.4.1/4.5.1/4.12.1 questions (41 files in `questions/deployment/`) were read first. Closest neighbours, with the difference: q9 vs `ccnaauto-4a-cd-registry-artifact` (where to store the image) — here the image is already in a registry and the trap is the mutable tag; q8 vs `ccnaauto-4b-ut-error-not-failure` (one E) — here F, E and skip in one run, plus failfast and exit status; q5 vs `ccnaauto-4c-devops-metrics-calc` (change failure rate and MTTR) — here lead time.

## Sources fetched

- docs.python.org `unittest` page: exit code 0/1 (and 5 when no tests ran), `assertTrue` note (`bool(expr) is True`, use `assertIs(expr, True)`), new `TestCase` instance and `setUp()` per test, alphabetical method order, verbose skip line format, `-f` failfast, discovery defaults.
- dora.dev: metrics guide, Generative organizational culture, Streamlining change approval, Pervasive security.
- docs.docker.com Building best practices ("Image tags are mutable"), docker image tag.
- Cisco "What is DevOps? - Cisco", "What is CI/CD? …", and the Cisco GitLab CI/CD PDF (read through `pdftotext`: stages validate/test/build, registry tags with `$CI_COMMIT_REF_SLUG`, `when: manual`).

## Doubts and unverified points

- q8: the per-test verbose lines and the `skipped '…'` form are from the docs; the rest of the layout (blank line before the `=====` blocks, errors listed before failures, `FAILED (failures=1, errors=1, skipped=1)`) is from knowledge of `TextTestRunner`, not quoted from a fetched page.
- q2 and q8: that a GitLab runner marks a job failed on a non-zero exit status is stated by the chapter and is standard, but docs.gitlab.com is not an accepted host, so no page was fetched for it.
- q9 assumes `deploy.sh` pulls the image named by the tag at deploy time (the stem states the outcome: production runs commit `d4e5f6`).
- q7 relies on DORA's finding that heavyweight external change approval does not lower change fail rate; the chapter does not name CABs, only peer review and automated tests (Second Way), which are the correct answers.

## Chapter and mock exam: possibly out of date

- Chapter `42-devops-cicd-unit-tests.en.md` speaks of "the four widely used DORA metrics" with "time to restore service". The current DORA guide (dora.dev/guides/dora-metrics/, fetched 2026-12-08) lists **five** metrics: change lead time, deployment frequency, **failed deployment recovery time** (the former MTTR / time to restore), change fail rate and **deployment rework rate**, grouped as throughput and instability (recovery time is placed under throughput). The quiz avoids the renamed and new metrics. Cisco's "What is DevOps?" page still lists MTTR, so the mock questions that use MTTR stay consistent with Cisco.
- Mock-exam references: the Cisco DevOps page title is now "What is DevOps? - Cisco" (11 mock references use "What is DevOps?"); 2 mock references to the CI/CD page omit the " - Cisco" suffix of its current title "What is CI/CD? - Continuous Integration and Continuous Delivery - Cisco".
- The chapter's Three Ways and CALMS are not covered by any page on the accepted hosts that I fetched (the Cisco DevOps page mentions neither), so no quiz question tests them.
