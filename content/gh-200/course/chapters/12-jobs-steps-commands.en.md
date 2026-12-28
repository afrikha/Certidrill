A workflow is a graph of jobs, and each job is a list of steps. Exam questions give a graph, make one element fail or skip, and ask what still runs. They also test where a variable is visible and how a script talks to the runner.

<!-- section: jobs-and-steps | objectives: 1.2.1 -->
## Jobs and steps

| | Jobs | Steps |
| --- | --- | --- |
| Order | In parallel, unless `needs` orders them | One after the other, in file order |
| Machine | Each job has its own runner | All the steps of a job share the runner |
| Files | Not shared: pass artifacts | Shared through the workspace |
| Shell variables | Not shared: pass outputs | Lost after each step, because each `run` is a new process |
| Identifier | The key under `jobs` (letters, digits, `-`, `_`; starts with a letter or `_`) | The optional `id`, needed to read outputs and results |
| Content | `runs-on` and `steps`, or `uses` for a reusable workflow | `run` for commands, or `uses` for an action |

Useful settings:

| Key | Effect |
| --- | --- |
| `timeout-minutes` | Stops a job (360 minutes by default) or a step. On a GitHub-hosted runner, a job can't exceed 6 hours; on a self-hosted runner, 5 days |
| `continue-on-error` on a step | The job continues and can succeed although this step failed |
| `continue-on-error` on a job | The run can succeed although this job failed |
| `defaults.run` | Default `shell` and `working-directory` for `run` steps; the job level wins over the workflow level |
| `working-directory` | Folder of one `run` step |

The default shell is Bash on Linux and macOS, and PowerShell (`pwsh`) on Windows. On Linux, a step without `shell` runs `bash -e`: the script stops at the first command that fails, but in a pipeline only the last command counts. With an explicit `shell: bash`, GitHub adds `-o pipefail`, and a failure anywhere in the pipeline fails the step.

> **Exam trap.** `./test.sh | tee result.log` can be green although the tests failed: the exit code is that of `tee`. Write `shell: bash` to get `pipefail`.

<!-- section: conditions | objectives: 1.2.1 -->
## Conditions and status functions

`if` accepts an expression on a job or on a step. The `${{ }}` markers are optional there, except when the expression starts with `!`, a reserved character in YAML.

GitHub adds `success() &&` in front of every condition that contains no status function. This rule explains most of the exam's surprises:

| Function | On a step, true when | Typical use |
| --- | --- | --- |
| `success()` | All previous steps succeeded (default) | Implicit |
| `failure()` | A previous step failed | Send an alert, collect diagnostics |
| `cancelled()` | The run was cancelled | Clean up after a cancellation |
| `always()` | Always, even after a cancellation | Upload logs |
| `!cancelled()` | Success or failure, but no cancellation | Recommended to run regardless of the result |

On a job, `success()` and `failure()` look at the jobs it depends on; `failure()` is true if **any ancestor** failed.

```yaml
steps:
  - uses: actions/checkout@v6
  - id: tests
    run: ./test.sh
  - name: Upload the report in every case
    if: ${{ !cancelled() }}
    uses: actions/upload-artifact@v4
    with:
      name: report
      path: report/
  - name: Explain the test failure
    if: failure() && steps.tests.outcome == 'failure'
    run: ./explain.sh
```

> **Exam trap.** `if: steps.tests.outcome == 'failure'` never runs when the step fails normally: the implicit `success()` makes the condition false. Add `failure() &&`.

With `continue-on-error: true`, two properties of a failed step differ:

| Property | Value | Meaning |
| --- | --- | --- |
| `steps.ID.outcome` | `failure` | Result **before** `continue-on-error` |
| `steps.ID.conclusion` | `success` | Result **after** `continue-on-error` |

As the job isn't failing, `failure()` is false in the next step: test `steps.ID.outcome == 'failure'` alone.

What a condition can read depends on its level:

| Context | Job `if` | Step `if` |
| --- | --- | --- |
| `github`, `needs`, `vars`, `inputs` | Yes | Yes |
| `env`, `steps`, `matrix`, `runner`, `job` | No | Yes |
| `secrets` | No | No |

To run a step only if a secret exists, copy the secret to a job-level `env` variable and test `env.NAME != ''`. A job `if` is evaluated before the matrix is expanded, so it can't select one variant. When a job is skipped without an obvious reason, its log archive shows how the condition was evaluated, in `system.txt`.

<!-- section: needs | objectives: 1.2.2 -->
## Ordering jobs with needs

`needs` takes one job or a list. The dependent job waits for all of them and, by default, starts only if **all succeeded**. A failure or a skip spreads down the whole chain.

```yaml
name: Pipeline
on:
  push:
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - run: ./build.sh
  test:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - run: ./test.sh
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - run: ./lint.sh
  deploy:
    needs: [test, lint]
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - run: ./deploy.sh
  report:
    needs: [build, test, lint, deploy]
    if: ${{ always() }}
    runs-on: ubuntu-latest
    steps:
      - run: echo "Tests ended with ${{ needs.test.result }}"
```

| Situation | `build` | `test` | `lint` | `deploy` | `report` |
| --- | --- | --- | --- | --- | --- |
| Push to `main`, everything passes | Success | Success | Success | Runs | Runs |
| Push to `main`, `build` fails | Failure | Skipped | Success | Skipped | Runs |
| Push to `main`, `test` fails | Success | Failure | Success | Skipped | Runs |
| Push to `main`, `lint` fails | Success | Success | Failure | Skipped | Runs |
| Push to another branch, everything passes | Success | Success | Success | Skipped | Runs |

`lint` has no `needs`: it starts at the same time as `build`, and nothing that happens to `build` changes its result.

The `needs` context gives `needs.JOB.result` (`success`, `failure`, `cancelled` or `skipped`) and `needs.JOB.outputs`. It contains only **direct** dependencies: if `deploy` reads `needs.build.outputs.version`, then `build` must be in its own `needs` list, not only in that of `test`.

To choose the condition of a job placed after others:

| Need | Condition |
| --- | --- |
| Run only if everything before succeeded | None |
| Alert when something failed | `failure()` |
| Run after success or failure, not after a cancellation | `${{ !cancelled() }}` |
| Run even if an **optional** job was skipped, but never after a failure | `${{ !failure() && !cancelled() }}` |
| Run if one precise job failed | `failure() && needs.test.result == 'failure'` |

> **Exam trap.** `if: needs.test.result == 'failure'` without a status function never lets the job run: the implicit `success()` is false when `test` has failed. The same goes for a condition on the branch: it doesn't free a job from a skipped dependency.

> **Exam tip.** `needs` orders the jobs of one run. To order separate workflows, use `workflow_run`; to prevent two deployments at the same time, use `concurrency`.

<!-- section: variables | objectives: 1.2.3 -->
## Environment variables at the right level

`env` exists at three levels. The most specific one wins, and only for its own duration:

```yaml
name: Levels
on: workflow_dispatch
env:
  REGION: north
jobs:
  show:
    runs-on: ubuntu-latest
    env:
      REGION: south
    steps:
      - run: echo "$REGION"
      - run: echo "$REGION"
        env:
          REGION: west
      - run: echo "$REGION"
```

The three steps print `south`, `west`, then `south`.

| Need | Solution |
| --- | --- |
| Same value in every job of this file | `env` at the workflow level |
| Value for one step only | `env` on the step |
| Value computed in a step, for the later steps | Write to `GITHUB_ENV` |
| Value computed in a job, for another job | Step output, then job output |
| Same value in several workflows | Configuration variable, read with `vars` |
| Password or token | Secret, passed to the step with `env` |

Details that decide a question:

- An `env` block can't define one of its variables from another variable of the same block.
- `$REGION` is read by the shell on the runner; `${{ env.REGION }}` is replaced before the shell starts. In PowerShell, the first form is `$env:REGION`.
- `env` isn't available in `runs-on` or in a job `if`: use `vars`, `inputs` or the output of a previous job.
- Default variables such as `GITHUB_REF`, `GITHUB_SHA` or `RUNNER_OS` are set on every runner. Those named `GITHUB_*` and `RUNNER_*` can't be overwritten, and they aren't in the `env` context: use `github.ref` or `runner.os` in expressions.

<!-- section: workflow-commands | objectives: 1.2.3 -->
## Workflow commands

A step sends instructions to the runner in two ways: a line in a special format on the standard output, or a line added to an **environment file**.

| Command on the output | Effect |
| --- | --- |
| `::notice file=app.js,line=4::Message` | Annotation, information |
| `::warning file=app.js,line=4::Message` | Annotation, warning |
| `::error file=app.js,line=4::Message` | Annotation, error. It doesn't fail the step |
| `::debug::Message` | Visible only with debug logging (`ACTIONS_STEP_DEBUG` set to `true`) |
| `::group::Title` and `::endgroup::` | Collapsible block in the log |
| `::add-mask::VALUE` | Replaces the value with asterisks in the following log lines |
| `::stop-commands::TOKEN` and `::TOKEN::` | Suspends, then resumes the processing of commands |

| Environment file | Effect | Visible to |
| --- | --- | --- |
| `GITHUB_ENV` | Sets an environment variable | The **later** steps of the job |
| `GITHUB_OUTPUT` | Sets an output of the step | Steps that read `steps.ID.outputs.NAME`, and other jobs through job outputs |
| `GITHUB_PATH` | Adds a folder at the start of `PATH` | The later steps of the job |
| `GITHUB_STEP_SUMMARY` | Adds Markdown to the summary of the run | People who open the run |
| `GITHUB_STATE` | Saves a value for the `post` phase of an action | The same action only |

```yaml
steps:
  - uses: actions/checkout@v6
  - id: version
    run: |
      v=$(cat VERSION)
      echo "number=$v" >> "$GITHUB_OUTPUT"
      echo "APP_VERSION=$v" >> "$GITHUB_ENV"
      echo "In this step: $APP_VERSION"
  - env:
      NUMBER: ${{ steps.version.outputs.number }}
    run: echo "$NUMBER and $APP_VERSION"
```

The step `version` prints an empty value for `APP_VERSION`; the next one prints the version twice.

A value of several lines needs a delimiter:

```bash
{
  echo "NOTES<<END_OF_NOTES"
  cat notes.txt
  echo "END_OF_NOTES"
} >> "$GITHUB_ENV"
```

> **Exam trap.** Four frequent faults: reading a `GITHUB_ENV` variable in the step that writes it; writing `>` instead of `>>`, which erases what the step had already written; forgetting the `id` of a step whose output is read; using `::set-output`, which is deprecated in favor of `GITHUB_OUTPUT`.

In Windows PowerShell 5.1 (`shell: powershell`), specify UTF-8 when you write to these files; `pwsh` does it by default.

A mask must be declared **before** the value is printed. To make a step fail after an `::error`, add `exit 1`: only the exit code decides the result.

> **Exam tip.** When a script prints text that you don't control, a line of this text could be read as a command. Surround it with `::stop-commands::` and a random token.

<!-- section: key-points -->
## Key points

- Jobs run in parallel on separate machines; steps run in order on the same one.
- A condition without a status function contains an implicit `success()`.
- A failed or skipped job causes its dependents to be skipped, unless their own condition says otherwise.
- `needs` shows direct dependencies only.
- `outcome` is the raw result of a step; `conclusion` takes `continue-on-error` into account.
- The most specific `env` wins: step, then job, then workflow.
- `GITHUB_ENV` serves the later steps of the job; `GITHUB_OUTPUT` gives a named value that can leave the job.
- An `::error` line annotates; only a non-zero exit code fails the step.
