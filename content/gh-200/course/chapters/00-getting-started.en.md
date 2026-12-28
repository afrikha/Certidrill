GH-200 checks that you can automate work with GitHub Actions and keep that automation under control: write a workflow, explain why a run failed, publish an action, run Actions for a whole organization and secure the result. You are expected to read YAML fluently. A single key, context or policy often decides the answer.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 100 minutes, proctored |
| Questions | Not published for this exam; Microsoft says that most of its exams have 40 to 60 |
| Question types | Not published; the exam page says that there may be interactive components |
| Passing score | 700 on a scale of 1 to 1,000. It's a scaled score, not 70 % of the points |
| Wrong answers | No points deducted: always answer |
| Documentation | Closed book: Microsoft Learn can't be opened during GitHub exams |
| Languages | English, Spanish, Brazilian Portuguese, Korean and Japanese |
| Level | Intermediate |
| Retake | 24 hours after a first failure, then longer waits |
| Renewal | On Microsoft Learn, during the six months before the expiry date shown in your profile |

The skills measured are those of January 2026. The titles below are ours:

| Domain | Weight | Chapters |
| --- | --- | --- |
| Writing and running workflows | 20 to 25 % | 11 to 15 |
| Reading, troubleshooting and reusing workflows | 15 to 20 % | 21 and 22 |
| Building and publishing custom actions | 15 to 20 % | 31 and 32 |
| Running GitHub Actions across an organization | 20 to 25 % | 41 to 43 |
| Hardening and tuning automation | 10 to 15 % | 51 and 52 |

Our mock exams have 50 to 60 questions of two types: one answer, or several answers when the stem says how many to choose. About half of them show YAML. These choices are ours, because the official format isn't published.

> **Exam tip.** If the exam isn't offered in your preferred language, you can ask for 30 extra minutes.

<!-- section: reading-questions -->
## Reading a question

When a stem shows a workflow, read it in the same order every time:

1. **`on`**: which event, which activity types, which filters? Would this run start at all?
2. **`permissions`**: once one permission is listed, the others are `none`.
3. **Jobs**: which `needs`, which `if`, which matrix? Jobs without `needs` run in parallel.
4. **Steps**: which shell, which `env` level, which `id` is referenced later?
5. **Expressions**: is the context available at that key?

When a stem describes a need without YAML, turn it into a keyword:

| Words in the question | Think of |
| --- | --- |
| "started by an external system" | `repository_dispatch` |
| "started by hand, with a choice of values" | `workflow_dispatch` with `inputs` |
| "the same job for several versions" | `strategy.matrix` |
| "a database during the tests" | `services` |
| "even if an earlier step failed" | `always()`, `failure()`, `!cancelled()` |
| "one definition, called by many repositories" | Reusable workflow (`workflow_call`) |
| "group several steps into one" | Composite action |
| "a starting point that each team then edits" | Workflow template |
| "speed up dependency installation" | Cache |
| "keep the build result", "pass a file to another job" | Artifact |
| "wait for a person before production" | Environment with required reviewers |
| "no long-lived cloud credential" | OpenID Connect and `id-token: write` |
| "prove where this binary was built" | Artifact attestation |
| "always the same code of this action" | Full commit SHA |
| "only some repositories may use these runners" | Runner group |

> **Exam trap.** Look for the constraint that eliminates the attractive answer: "without storing a secret", "from a fork", "on the default branch", "without editing every repository", "with the fewest permissions".

<!-- section: confusing-pairs -->
## Features that are easy to confuse

| Don't confuse | With | Difference |
| --- | --- | --- |
| `workflow_dispatch` | `repository_dispatch` | The first starts one chosen workflow with declared inputs; the second sends a custom event to the repository, and every workflow listening for that type runs |
| `workflow_call` | `workflow_run` | The first makes a workflow callable inside another run; the second starts a separate run after another workflow |
| `pull_request` | `pull_request_target` | The first works on the merge result with limited rights for forks; the second runs in the context of the default branch, with access to secrets |
| Reusable workflow | Composite action | The first is called at job level and contains jobs; the second is called as a step and contains steps |
| Reusable workflow | Workflow template | A central definition that callers follow; a copy that is independent once created |
| Cache | Artifact | A cache saves time and can be rebuilt; an artifact is a result you keep or hand over |
| `GITHUB_ENV` | `GITHUB_OUTPUT` | An environment variable for the later steps of the job; a named output of one step, which can leave the job |
| `env` | `vars` | Variables written in the workflow file; configuration variables defined in the settings |
| `always()` | `!cancelled()` | Both ignore failures, but only `always()` also runs after a cancellation |
| `fail-fast` | `continue-on-error` | The first decides whether one failure stops the whole matrix; the second lets one job or step fail without failing the rest |
| `GITHUB_TOKEN` | Personal access token | A short-lived token for one job and one repository; a user's credential that you store and renew |
| Disable a workflow | Delete its file | Disabling is reversible and leaves the file; deleting changes the repository |

<!-- section: old-and-new -->
## Old names and recent changes

GitHub Actions changes faster than its exam. Learn the current behavior, and recognize the old one in a wrong answer:

| Old | Current |
| --- | --- |
| `::set-output` and `::save-state` | Deprecated: write to `GITHUB_OUTPUT` and `GITHUB_STATE` |
| `ubuntu-20.04` | Image retired: move to a supported label |
| `windows-latest` on Windows Server 2022 | Moved to Windows Server 2025 |
| "Starter workflow" | Workflow template; the exam outline uses both names |

Some features are more recent than the outline, for example steps that run in parallel, or the default block of `pull_request_target` in public repositories. Know that they exist, but build your reasoning on the stable rules of the chapters.

> **Exam tip.** The outline lists the YAML merge key `<<`, while GitHub documents only anchors and aliases. Learn to expand all three by hand; don't assume that GitHub accepts a workflow with `<<`.

<!-- section: study-plan -->
## A study plan that works

1. Read chapters 11 to 15 first. Every other domain assumes that you can read a workflow.
2. Create a practice repository. Write a workflow with `push` and `workflow_dispatch`, add a matrix, a service container and an artifact, then break it on purpose and find the cause in the logs.
3. Write one small action of each type, then call a reusable workflow from a second repository.
4. If you can use a free organization, open its Actions settings: policies, runner groups, secrets and variables are easier to remember once you have seen the pages.
5. Replace one tag in a `uses:` line with a full commit SHA, reduce `permissions` to the minimum and check that the run still passes.
6. After each domain, take a mock exam and reread the sections linked to your mistakes.
7. Book the exam when three mock exams in a row are at 800 or more on questions you haven't seen before.

<!-- section: key-points -->
## Key points

- 100 minutes, 700 out of 1,000, closed book, no penalty for a wrong answer.
- Two domains count for up to half of the exam: writing workflows, and running Actions across an organization.
- Read a workflow from top to bottom: event, permissions, dependencies, conditions, steps, contexts.
- For each pair in the table, be able to say in one sentence what separates the two features.
