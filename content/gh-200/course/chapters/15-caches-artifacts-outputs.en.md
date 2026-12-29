Each job starts on a clean machine, so anything worth keeping has to be saved on purpose. This chapter sorts out the mechanisms that questions like to mix up: caches, artifacts, outputs, summaries, badges and environments.

<!-- section: caches | objectives: 1.3.1 -->
## Caching dependencies

A **cache** speeds up later runs by reusing files that rarely change. A job must still succeed without it.

```yaml
name: test
on: push
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - id: npm-cache
        uses: actions/cache@v4
        with:
          path: ~/.npm
          key: ${{ runner.os }}-npm-${{ hashFiles('**/package-lock.json') }}
          restore-keys: |
            ${{ runner.os }}-npm-
      - run: npm ci
      - run: npm test
```

The action searches in this order: an exact match of `key`, then caches whose key begins with `key`, then each line of `restore-keys` as a **prefix**, from top to bottom. When several caches match a prefix, the most recent one wins. The search covers the current branch first, then the default branch.

| Situation | Files restored | `cache-hit` | At the end of a successful job |
| --- | --- | --- | --- |
| Exact match on `key` | Yes | `true` | Nothing is saved |
| Match through a prefix | Yes, an older set | Not `true` | A new cache is saved under `key` |
| No match | No | Not `true` | A new cache is saved under `key` |

A cache is **immutable**: you can't update it, you create another one under another key. This is why the key should contain a hash of the lock file. A constant key such as `npm-cache` keeps serving the first content that was saved.

Branch scope limits who can read a cache:

| Cache created by | Readable from |
| --- | --- |
| A run on the default branch | Every branch |
| A run on `feature-a` | `feature-a`, and pull requests that target `feature-a` |
| A `pull_request` run | Reruns of that pull request only, because the scope is its merge ref |
| A run on one tag | Not from another tag |

Sibling branches never share caches. To give every new branch a warm start, run a workflow on `push` to the default branch so that it fills the cache there.

By default, a cache that nobody has read for 7 days is removed, and a repository holds 10 GB in total. Above the limit, GitHub saves the new cache and evicts those with the oldest last access. Administrators can raise both limits; storage beyond 10 GB is billed.

For common package managers, the `setup-*` actions manage the cache with a single input, for example `cache: npm` in `actions/setup-node`.

> **Exam trap.** Never cache credentials. Anyone who can open a pull request may read the caches of the base branch.

<!-- section: artifacts-retention | objectives: 1.3.2 -->
## Artifacts and retention

An **artifact** is a result you want to keep, download or hand to another job: a package, a test report, a log.

| Requirement | Cache | Artifact |
| --- | --- | --- |
| Avoid downloading dependencies again in the next run | Yes | |
| Pass a build folder from one job to the next | | Yes |
| Let a tester download the package from the run page | | Yes |
| The file may disappear without breaking anything | Yes | |

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - run: npm ci && npm run build
      - uses: actions/upload-artifact@v4
        with:
          name: site
          path: |
            dist
            !dist/**/*.map
          retention-days: 5
  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v5
        with:
          name: site
          path: dist
      - run: ls dist
```

- Without `name`, the upload is called `artifact`. A download without `name` fetches **all** artifacts of the run, each in its own folder.
- Since version 4, artifacts are immutable. Matrix jobs must upload under different names, such as `report-${{ matrix.os }}`; a later job can collect them with the `pattern` and `merge-multiple` inputs of the download action.
- The upload returns a SHA-256 `digest`. The download action recalculates it and shows a warning if the two differ.

Retention answers "how long is it kept?":

| Level | How | Limits |
| --- | --- | --- |
| One artifact | `retention-days` in the upload step | Can't exceed the limit set above it |
| Repository, organization or enterprise | Settings, Actions, General | Public repositories: 1 to 90 days. Private repositories: 1 to 400 days |
| Repository, through the API | `PUT /repos/{owner}/{repo}/actions/permissions/artifact-and-log-retention` with `days` | Same limits |

The default is **90 days**. Since October 1, 2026, the same setting also covers workflow runs, checks and commit statuses, not only artifacts and logs. A new value applies to objects created afterwards; existing ones keep their expiry date. The artifacts API returns that date as `expires_at`.

```bash
gh api --method PUT \
  /repos/OWNER/REPO/actions/permissions/artifact-and-log-retention \
  -F days=30
```

> **Exam trap.** Shortening the retention period doesn't free space today, because it isn't retroactive. To reclaim storage now, delete artifacts or whole runs.

<!-- section: passing-values | objectives: 1.3.3 -->
## Handing values to steps, jobs and callers

Choose by destination:

| From one step to | Use | Read it with |
| --- | --- | --- |
| Later steps of the job, as a variable | `echo "NAME=value" >> "$GITHUB_ENV"` | `$NAME` or `env.NAME` |
| Later steps of the job, as a named result | `echo "name=value" >> "$GITHUB_OUTPUT"` and a step `id` | `steps.<id>.outputs.name` |
| Later steps, as an executable folder | `echo "$HOME/tools" >> "$GITHUB_PATH"` | The command name |
| Another job | A job output that maps the step output | `needs.<job_id>.outputs.name` |
| A calling workflow | `on.workflow_call.outputs` that maps the job output | `needs.<calling_job>.outputs.name` |
| Another job, as files | An artifact | `actions/download-artifact` |

```yaml
on:
  workflow_call:
    outputs:
      version:
        description: "Version that was built"
        value: ${{ jobs.build.outputs.version }}
jobs:
  build:
    runs-on: ubuntu-latest
    outputs:
      version: ${{ steps.meta.outputs.version }}
    steps:
      - id: meta
        run: echo "version=1.4.${{ github.run_number }}" >> "$GITHUB_OUTPUT"
  notify:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - env:
          VERSION: ${{ needs.build.outputs.version }}
        run: echo "Built $VERSION"
```

Each hop is explicit: step output, job output, workflow output. When a value arrives empty, look for the missing link: no `id` on the step, no `outputs` on the job, or no `needs` on the reader.

A multiline value needs a delimiter that doesn't occur alone on a line of the value:

```bash
{
  echo "notes<<END_OF_NOTES"
  cat notes.md
  echo "END_OF_NOTES"
} >> "$GITHUB_OUTPUT"
```

Limits: job outputs hold up to 1 MB per job and 50 MB per run. An output that may contain a secret is dropped. In a matrix, jobs that write the **same** output name overwrite each other in no guaranteed order; give each its own name or use artifacts.

> **Exam trap.** `GITHUB_ENV` never crosses a job boundary, and the step that writes to it doesn't see the new value. The older `set-output` and `save-state` commands are deprecated: in an exam workflow, replace them with the environment files.

<!-- section: job-summaries | objectives: 1.3.4 -->
## Job summaries

Markdown appended to the file named by `GITHUB_STEP_SUMMARY` appears on the run's summary page, so that readers don't have to open the logs.

```yaml
steps:
  - name: Publish the results
    if: ${{ !cancelled() }}
    run: |
      {
        echo "### Test results"
        echo "| Suite | Passed | Failed |"
        echo "| --- | --- | --- |"
        echo "| Unit | 212 | 0 |"
        echo "[Run details]($GITHUB_SERVER_URL/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID)"
      } >> "$GITHUB_STEP_SUMMARY"
```

| Fact | Consequence |
| --- | --- |
| Each step has its own file | A later step can't edit what an earlier step wrote |
| `>>` appends, a single `>` replaces | Use `>` only to restart the content of the current step |
| 1 MiB per step | Beyond it, the upload fails with an annotation, but the step and job keep their status |
| 20 step summaries shown per job | Group the content instead of writing one summary per test file |
| Secrets are masked | To remove a summary with sensitive data, delete the run |

The condition matters: without `!cancelled()` or a similar function, the summary step is skipped when the tests fail, exactly when people want to read it.

> **Exam tip.** "Visible on the run page without downloading anything" means a job summary. "Downloadable file" means an artifact. "A message attached to a line of code" means an annotation such as `::error file=app.js,line=10::`.

<!-- section: badges-environments | objectives: 1.3.5 -->
## Status badges and protected environments

A badge is an image whose address contains the workflow **file name**:

```text
https://github.com/OWNER/REPO/actions/workflows/ci.yml/badge.svg
https://github.com/OWNER/REPO/actions/workflows/ci.yml/badge.svg?branch=release
https://github.com/OWNER/REPO/actions/workflows/ci.yml/badge.svg?event=push
```

By default, it shows the status on the default branch. If the workflow has never run there, it shows the latest run on any branch. Use `branch` and `event` to narrow it. A badge from a private repository can't be displayed on an external site.

An **environment** groups the rules, secrets and variables of a deployment target:

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: production
      url: https://shop.example.com
    steps:
      - run: ./deploy.sh
```

The job isn't sent to a runner until every protection rule passes, and it can't read the environment's secrets before that.

| Protection rule | Detail |
| --- | --- |
| Required reviewers | Up to six users or teams; **one** approval is enough; self-review can be blocked |
| Wait timer | 1 to 43,200 minutes (30 days), not billed |
| Deployment branches and tags | Only matching refs can deploy |

On Free, Pro and Team plans, required reviewers and wait timers exist only for public repositories.

> **Exam trap.** Naming an environment that doesn't exist creates it with **no protection rule**. A spelling mistake such as `prodution` deploys without approval. The `environment` key alone protects nothing: an administrator must configure the rules.

<!-- section: key-points -->
## Key points

- A cache saves time between runs; an artifact keeps results and moves files between jobs.
- `restore-keys` are prefixes; `cache-hit` is `true` only for an exact match; a cache never changes.
- Branches read their own caches and those of the default branch, never those of siblings.
- Retention is 90 days by default, up to 90 (public) or 400 (private), and changes aren't retroactive.
- Step output, job output, workflow output: map each level, and add `needs`.
- `GITHUB_STEP_SUMMARY` feeds the run page; badges use the workflow file name.
- An environment protects a deployment only once its rules are configured.
