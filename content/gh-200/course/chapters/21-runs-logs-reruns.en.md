Reading a run is a skill of its own: what started it, which version of the code and of the workflow it used, where it broke, and what can be run again without starting over. Questions often show a fragment of YAML or a log and ask what happened.

<!-- section: trigger-effects | objectives: 2.1.1 -->
## What started the run, and what it affected

Work from the configuration to the evidence. The `on` key lists what **could** have started the run; the run page, the CLI or the `github` context tells what **did**.

| Clue | Where to find it |
| --- | --- |
| Event name | Run summary, `gh run view RUN_ID --json event`, `github.event_name` |
| Activity type, such as `opened` or `labeled` | `github.event.action` |
| Branch, tag or pull request | `github.ref`, `headBranch` in the CLI |
| Commit | `github.sha`, `headSha` in the CLI |
| Who started the first attempt, and who started this one | `github.actor`, `github.triggering_actor` |
| Number of the attempt | `github.run_attempt`; `run_id` and `run_number` don't change on a rerun |

The event also decides which commit is used:

| Event | `GITHUB_REF` | `GITHUB_SHA` |
| --- | --- | --- |
| `push` | The pushed branch or tag | The tip commit that was pushed |
| `pull_request` | `refs/pull/NUMBER/merge` | The test merge commit, not the last commit of the branch |
| `workflow_dispatch` | The branch or tag chosen | The last commit of that ref |
| `schedule`, `issues`, `repository_dispatch` | The default branch | Its last commit |
| `release` | The tag of the release | The tagged commit |
| `workflow_call` | Same as the caller | Same as the caller |

GitHub runs the version of the workflow file found at that ref. This explains a classic surprise: a corrected `schedule` workflow that sits on a feature branch changes nothing until it is merged into the default branch.

When a run you expected is **missing**, check these causes: a branch or path filter that excludes the change, a disabled workflow, a merge conflict in the pull request, a skip instruction such as `[skip ci]` in the commit message (for `push` and `pull_request`), or an event caused by `GITHUB_TOKEN`, which starts new runs only in a few cases such as `workflow_dispatch` and `repository_dispatch`.

To judge the effects, read the jobs rather than the overall status: the environments they reference (each creates a deployment), the artifacts and caches they wrote, the `permissions` they received and the jobs that were skipped.

> **Exam trap.** A job skipped by its `if` reports **success**, even as a required check. A green run doesn't prove that the deployment job ran.

<!-- section: finding-runs | objectives: 2.2.1 -->
## Finding workflows, runs, logs and artifacts

In the web interface, open the **Actions** tab, choose a workflow in the sidebar, then a run, then a job. Reading requires read access to the repository; deleting requires write access. Viewing run information requires being signed in, even for a public repository.

| Goal | GitHub CLI | REST API (under `/repos/{owner}/{repo}/actions`) |
| --- | --- | --- |
| List workflows | `gh workflow list --all` | `GET /workflows` |
| List failed runs of one workflow | `gh run list --workflow ci.yml --status failure` | `GET /workflows/{workflow_id}/runs?status=failure` |
| Show jobs and steps of a run | `gh run view RUN_ID --verbose` | `GET /runs/{run_id}/jobs` |
| Read only the failed steps | `gh run view RUN_ID --log-failed` | |
| Get all logs | `gh run view RUN_ID --log` | `GET /runs/{run_id}/logs` |
| Get the logs of an earlier attempt | `gh run view RUN_ID --attempt 1 --log` | `GET /runs/{run_id}/attempts/{attempt_number}/logs` |
| Download artifacts | `gh run download RUN_ID` | `GET /artifacts/{artifact_id}/zip` |
| Follow a run in progress | `gh run watch RUN_ID` | |

`gh workflow list` hides disabled workflows unless you add `--all`. The log and artifact endpoints don't return the file: they answer with a **redirect** to an address that expires after one minute, so a script must follow it immediately.

In the log viewer, failed steps are already open. The search box looks only in steps that are **expanded**. Clicking a line number gives a link to that line.

> **Exam trap.** After a partial rerun, the downloaded log archive contains only the jobs that ran again. For the others, download the archive of the earlier attempt.

<!-- section: diagnosing-failures | objectives: 2.1.2 -->
## Finding the cause of a failure

A reliable order of work:

1. Open the run and find the **first** job that failed. Later jobs are often only skipped because of it.
2. Read the failed step, then the end of the step before it.
3. Compare with the last successful run: commit, runner image, versions of actions and tools. "Set up job" records the image and links to its list of installed software.
4. Rerun with debug logging if the log says too little.

| Symptom | Likely cause |
| --- | --- |
| The run fails at once, with no job | Invalid workflow file |
| A job is skipped | Its `if` is false, or a job in its `needs` failed or was skipped |
| A step has an empty value | Missing `id`, output, `needs` or secret |
| "Resource not accessible by integration" | `GITHUB_TOKEN` lacks a permission |
| It worked last week, with no change in the repository | A moving action tag, a new runner image or an unpinned dependency |
| It fails only in runs from forks | Secrets other than `GITHUB_TOKEN` aren't passed to them |

Two switches add detail. Set each one to `true` as a **secret or a variable** of the repository; if both exist, the secret wins:

| Name | Adds |
| --- | --- |
| `ACTIONS_STEP_DEBUG` | Debug lines in the log of every step, including the evaluation of step conditions |
| `ACTIONS_RUNNER_DEBUG` | Runner and worker process logs, in the `runner-diagnostic-logs` folder of the log archive |

For a single investigation, don't change any setting: tick **Enable debug logging** when you rerun, or add `--debug` to `gh run rerun`. Your own steps can react with `if: runner.debug == '1'`.

For a **job** condition, download the log archive and open `JOB-NAME/system.txt`. It shows the expression, the same expression with its values, and the result:

```text
Evaluating: (success() && (github.ref == 'refs/heads/main'))
Expanded: (true && ('refs/pull/42/merge' == 'refs/heads/main'))
Result: false
```

Here the job was skipped because the run came from a pull request, whose ref is never `refs/heads/main`.

> **Exam trap.** Setting `ACTIONS_STEP_DEBUG` under `env:` in the workflow isn't the documented way to turn debugging on. It must be a repository secret or variable, or the option of a rerun.

<!-- section: matrix-and-reruns | objectives: 2.1.4 -->
## Matrix failures and reruns

Each combination of a matrix is a separate job. Its default name is the job name followed by its values, in the order of the axes:

```yaml
jobs:
  test:
    strategy:
      fail-fast: false
      matrix:
        os: [ubuntu-latest, windows-latest]
        node: [22, 24]
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v7
        with:
          node-version: ${{ matrix.node }}
      - run: npm ci && npm test
```

This gives `test (ubuntu-latest, 22)`, `test (ubuntu-latest, 24)`, `test (windows-latest, 22)` and `test (windows-latest, 24)`. Compare the failures by axis:

| What failed | Where to look |
| --- | --- |
| Both Windows jobs | Something related to the operating system: paths, shell, line endings |
| Both Node 24 jobs | The version of the tool |
| One combination only | An interaction, or an unstable test: rerun that job |
| All four | The code or the workflow, not the matrix |

With `fail-fast` at its default of `true`, the first failure **cancels** the other variants, so you can't compare them. Set it to `false` to diagnose. A canceled job tells nothing about its variant.

What you can run again:

| Goal | Web interface | CLI |
| --- | --- | --- |
| Everything | Re-run all jobs | `gh run rerun RUN_ID` |
| Only what failed | Re-run failed jobs | `gh run rerun RUN_ID --failed` |
| One variant | The rerun icon beside the job | `gh run rerun --job JOB_ID` |

Rules that decide the answers:

- A rerun uses the **same commit and ref** as the original event. A fix pushed since then isn't included; it needs a new run.
- It uses the rights of the person who started the run **first**, not of the person who reruns it.
- Jobs that **depend on** a rerun job run again too. Jobs that aren't rerun keep their outputs, and the new jobs can read them.
- The limits are 30 days after the first run and 50 reruns, partial ones included.
- A run can't be rerun while its workflow is disabled.

> **Exam trap.** The number shown in a job's web address isn't the ID that `--job` expects. Get it with `gh run view RUN_ID --json jobs --jq '.jobs[] | {name, databaseId}'`.

<!-- section: expanding-yaml | objectives: 2.1.3 -->
## Expanding anchors, aliases and merged mappings

Aliases disappear when YAML is parsed, so the configuration that applies is the expanded one. `&name` marks a node; `*name` repeats that node **as a whole**.

```yaml
jobs:
  unit:
    runs-on: ubuntu-latest
    env: &common
      LOG_LEVEL: warn
      REGION: eu
    steps:
      - run: ./unit.sh
  integration:
    runs-on: ubuntu-latest
    env: *common
    steps:
      - run: ./integration.sh
```

The `integration` job receives `LOG_LEVEL` and `REGION`, exactly as if the two lines were written again. Method for any file:

1. Find the anchor. It must appear **before** the alias, in the same file.
2. Copy the complete node in place of the alias: a mapping, a list or a single value.
3. Apply the usual precedence: a step's `env` wins over the job's, which wins over the workflow's.

An alias can't be completed: `env: *common` followed by extra indented keys is invalid YAML. To combine a shared mapping with local keys, YAML tools offer the **merge key** `<<`. The exam outline mentions it, so be able to expand it by hand:

```text
defaults: &defaults        effective mapping of "job"
  retries: 2                 retries: 5
  region: eu                 region: eu
job:
  <<: *defaults
  retries: 5
```

Keys written directly in the mapping win over merged keys, wherever the `<<` line stands. Merging isn't deep: if both sides have an `env` mapping, the local one replaces the other completely.

> **Exam trap.** GitHub's documentation describes anchors and aliases, not merge keys. Read `<<` as a YAML exercise, and don't rely on it in a workflow: repeat the keys, or use a reusable workflow or a composite action.

<!-- section: managing-artifacts | objectives: 2.2.2 -->
## Downloading, sharing and deleting artifacts

Inside one run, a later job uses `needs` and `actions/download-artifact`. For an artifact of **another run**, the action also needs the run's identifier and a token that can read Actions data:

```yaml
name: Report
on:
  workflow_run:
    workflows: [Build]
    types: [completed]
jobs:
  report:
    if: github.event.workflow_run.conclusion == 'success'
    runs-on: ubuntu-latest
    permissions:
      actions: read
    steps:
      - uses: actions/download-artifact@v5
        with:
          name: test-results
          path: ${{ runner.temp }}/results
          run-id: ${{ github.event.workflow_run.id }}
          github-token: ${{ secrets.GITHUB_TOKEN }}
```

The file of a `workflow_run` workflow must be on the default branch, and it starts whatever the result of the first workflow, hence the condition. Treat the content as untrusted if the first run came from a fork: extract it to a temporary folder and never execute it.

| Task | How | Access |
| --- | --- | --- |
| Download from the run page | Artifacts section of the summary | Read |
| Download with the CLI | `gh run download RUN_ID -n NAME`, straight into the current folder; without `-n`, one folder per artifact | Read |
| See the expiry date | `expires_at` in the artifacts API | Read |
| Delete one artifact | Bin icon on the run page, or `DELETE /artifacts/{artifact_id}` in the API | Write |
| Delete everything a run produced | Delete the run: interface, API or `gh run delete` | Write |

A deleted artifact can't be restored. A run can be deleted once it has finished, or when it is more than two weeks old.

> **Exam tip.** Deleting the **logs** of a run keeps its artifacts. Deleting the **run** removes both.

<!-- section: key-points -->
## Key points

- `on` says what may start a run; `github.event_name`, the run page and `gh run view` say what did.
- `pull_request` runs on the merge ref; `schedule` uses the default branch.
- Use `ACTIONS_STEP_DEBUG` and `ACTIONS_RUNNER_DEBUG`, or a rerun with debug logging.
- A rerun keeps the commit, the ref and the first actor's rights; 30 days, 50 reruns.
- Set `fail-fast: false` to compare the variants of a matrix.
- Expand aliases as whole nodes; don't count on `<<` in a workflow.
- Another run's artifact needs `run-id`, a token and `actions: read`.
