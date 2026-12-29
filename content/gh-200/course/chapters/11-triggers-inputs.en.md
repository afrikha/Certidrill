A workflow run starts with an event. Exam questions show the `on:` block and ask whether a run starts, on which commit, with which version of the workflow file and with which rights. They also test how values enter a workflow, by hand or from another workflow.

<!-- section: events | objectives: 1.1.1 -->
## Choosing the event

| Need | Event | Point to remember |
| --- | --- | --- |
| Test each push | `push` | Runs for branches and tags unless filtered |
| Test a proposed change | `pull_request` | Checks out the merge result of the pull request |
| Run at fixed times | `schedule` | Cron syntax, default branch only |
| Start by hand, from the interface, GitHub CLI or the REST API | `workflow_dispatch` | Can declare up to 25 inputs |
| React to an external system | `repository_dispatch` | Custom `event_type` sent through the REST API |
| Act after another workflow | `workflow_run` | Starts whatever the result; test `github.event.workflow_run.conclusion` |
| Be called by another workflow | `workflow_call` | Uses the caller's event payload |
| Test pull requests in a merge queue | `merge_group` | Without it, required checks aren't reported and the merge fails |
| React to a published release | `release` with `types: [published]` | Covers stable versions and pre-releases |

You can list several events: one is enough to start a run. When events occur at the same time, each one starts its own run.

**Schedules** have five fields: minute, hour, day of the month, month, day of the week. The time is UTC unless you add `timezone`. The shortest interval is five minutes, and shortcuts such as `@daily` aren't supported.

```yaml
on:
  schedule:
    - cron: '20 4 * * 1-5'
      timezone: "Europe/Madrid"
    - cron: '0 12 1 * *'
```

`github.event.schedule` contains the cron expression that started the run, so that a step can tell the two schedules apart. A scheduled run can be late, or even dropped, when the load is high, especially at the start of an hour. In a public repository, schedules are disabled after 60 days without activity.

**External events** use `POST /repos/{owner}/{repo}/dispatches` with an `event_type` and an optional `client_payload` (at most 10 top-level properties). The workflow filters with `types` and reads `github.event.client_payload`:

```yaml
on:
  repository_dispatch:
    types: [stock-updated]
jobs:
  refresh:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - env:
          SITE: ${{ github.event.client_payload.site }}
        run: ./refresh.sh "$SITE"
```

> **Exam trap.** An event caused with the `GITHUB_TOKEN` normally starts no run: this prevents loops. A push made by a workflow doesn't trigger the `push` workflows. The exceptions are `workflow_dispatch` and `repository_dispatch`, which always start runs, and pull requests that a workflow opens or updates, whose runs wait for approval. To trigger the other events, use a GitHub App token or a personal access token.

<!-- section: workflow-version | objectives: 1.1.1 -->
## Which version of the workflow file runs

GitHub reads `.github/workflows` at the commit or ref associated with the event:

| Event | `GITHUB_REF` | Workflow file used |
| --- | --- | --- |
| `push` | Pushed branch or tag | The one in the pushed commit, even if it was never merged |
| `pull_request` | `refs/pull/NUMBER/merge` | The one in the merge commit, so a change to the workflow is tested in its own pull request |
| `pull_request_target` | Default branch | The one on the default branch |
| `schedule`, `repository_dispatch`, `workflow_run`, `issue_comment` | Default branch | The one on the default branch |
| `workflow_dispatch` | Branch or tag you select | The one on that branch or tag |
| `release` | Tag of the release | The one in the tagged commit |

Events of the default branch, and `workflow_dispatch`, work only if the file **exists on the default branch**. That explains two classic symptoms: a new schedule on a feature branch never runs, and the **Run workflow** button doesn't appear before the file is merged. Once the file is there, `gh workflow run deploy.yml --ref my-branch` runs the version of another branch.

`pull_request` and `pull_request_target` are often opposed:

| | `pull_request` | `pull_request_target` |
| --- | --- | --- |
| Context | Merge commit | Default branch of the base repository |
| Pull request from a fork | Read-only token, no secrets except `GITHUB_TOKEN` | Can have a write token and secrets |
| Merge conflict | No run | Runs |
| Good use | Build and test the change | Label or comment, without running the code of the pull request |

> **Exam trap.** Checking out and running the code of a fork in a `pull_request_target` workflow gives untrusted code access to your secrets. Since December 2026, GitHub also blocks this event by default in affected public repositories, unless a policy allows it.

<!-- section: filters | objectives: 1.1.2 -->
## Narrowing a trigger

**Activity types** say what happened. Without `types`, `pull_request` reacts only to `opened`, `synchronize` (new commits) and `reopened`. Many events, such as `issues` or `release`, react to every type by default. There is no `merged` type: use `closed` and check `github.event.pull_request.merged == true`.

**Filters** say where it happened:

| Filter | Events | Compared with |
| --- | --- | --- |
| `branches`, `branches-ignore` | `push`, `pull_request`, `pull_request_target`, `merge_group`, `workflow_run` | The pushed branch, the **target** branch of a pull request, or, for `workflow_run`, the branch on which the other workflow ran |
| `tags`, `tags-ignore` | `push` | The pushed tag |
| `paths`, `paths-ignore` | `push`, `pull_request`, `pull_request_target` | The changed files |

```yaml
on:
  push:
    branches:
      - main
      - 'releases/**'
      - '!releases/**-draft'
    paths:
      - 'api/**'
      - '!api/docs/**'
```

Rules to apply in order:

- The branch filter **and** the path filter must match.
- The include and `-ignore` forms of a filter can't be combined for the same event. To include and exclude, use `!` in the include form, with at least one positive pattern. Order matters: the last matching pattern wins.
- `*` stops at `/`, `**` doesn't. `releases/*` misses `releases/2026/q4`.
- A pattern that starts with `*`, `[` or `!` must be quoted, or the YAML is invalid.
- With `paths`, one matching file is enough. With `paths-ignore`, the workflow is skipped only if **all** changed files match.
- If only `branches` is defined for `push`, tags no longer start a run, and vice versa. Path filters aren't evaluated for tags.

To filter on the **source** branch of a pull request, use a condition on `github.head_ref`: no filter does it.

> **Exam trap.** When a filter skips a whole workflow, its required checks stay **Pending** and block the merge. When a job is skipped by its own `if`, it reports success and doesn't block. If a check is required, start the workflow and put the condition on the job.

A commit message containing `[skip ci]`, `[ci skip]`, `[no ci]`, `[skip actions]` or `[actions skip]` prevents `push` and `pull_request` runs only.

<!-- section: permissions | objectives: 1.1.2 -->
## Giving the run the right permissions

The `GITHUB_TOKEN` starts from the default chosen for the enterprise, the organization or the repository. The `permissions` key then replaces it, for the workflow or for one job. The usual pattern is a read-only workflow with one job that receives more:

```yaml
name: CI
on:
  pull_request:
    branches: [main]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - run: ./test.sh
  comment:
    needs: test
    runs-on: ubuntu-latest
    permissions:
      pull-requests: write
    steps:
      - run: gh pr comment "$PR" --repo "$GITHUB_REPOSITORY" --body "Tests passed"
        env:
          GH_TOKEN: ${{ github.token }}
          PR: ${{ github.event.pull_request.number }}
```

As soon as one permission is named, **all the others become `none`**. Here the job `comment` can't read the repository: with a checkout step in a private repository, it would also need `contents: read`.

| Task | Permission |
| --- | --- |
| Check out the code | `contents: read` |
| Push a commit, create a release | `contents: write` |
| Comment on an issue | `issues: write` |
| Label a pull request | `pull-requests: write` |
| Publish to GitHub Packages | `packages: write` |
| Request an OpenID Connect token | `id-token: write` |

`permissions: {}` removes everything; `read-all` and `write-all` exist, but the second contradicts least privilege. For a pull request from a fork, write permissions are reduced to read with the `pull_request` event, unless an administrator has chosen to send write tokens.

<!-- section: dispatch-inputs | objectives: 1.1.3 -->
## Inputs of a manual run

```yaml
name: Deploy
on:
  workflow_dispatch:
    inputs:
      target:
        description: 'Where to deploy'
        type: environment
        required: true
      log_level:
        type: choice
        options: [info, warning, debug]
        default: info
      dry_run:
        type: boolean
        default: true
jobs:
  deploy:
    if: ${{ !inputs.dry_run }}
    runs-on: ubuntu-latest
    environment: ${{ inputs.target }}
    steps:
      - uses: actions/checkout@v6
      - env:
          LEVEL: ${{ inputs.log_level }}
        run: ./deploy.sh --log "$LEVEL"
```

| Type | In the form | Value in `inputs` |
| --- | --- | --- |
| `string` | Text field | String |
| `boolean` | Check box | Boolean |
| `choice` | List of `options`; the default must be one of them | String |
| `number` | Number | **String**, for a manual run |
| `environment` | List of the repository's environments, without `options` | String |

The same values also exist in `github.event.inputs`, but there **everything is a string**. The string `'false'` isn't empty, so `if: github.event.inputs.dry_run` is true even when the box is cleared. Use `inputs.dry_run`. Where a real number is expected, convert it: `timeout-minutes: ${{ fromJSON(inputs.minutes) }}`.

> **Exam trap.** An `environment` input only provides a name. Protection rules and environment secrets apply only if the job sets `environment:` to that value.

From a terminal: `gh workflow run deploy.yml --ref main -f target=staging -f dry_run=false`. In a REST API call, inputs that you omit take their default values.

<!-- section: call-inputs | objectives: 1.1.4 -->
## Inputs and secrets of a reusable workflow

The called workflow declares what it accepts:

```yaml
name: Shared deploy
on:
  workflow_call:
    inputs:
      region:
        type: string
        required: true
      replicas:
        type: number
        default: 2
    secrets:
      deploy_key:
        required: true
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - env:
          KEY: ${{ secrets.deploy_key }}
          REGION: ${{ inputs.region }}
          REPLICAS: ${{ inputs.replicas }}
        run: ./deploy.sh "$REGION" "$REPLICAS"
```

The calling job maps its values with `with` and `secrets`. It has `uses` at job level, and no `runs-on` or `steps`:

```yaml
name: Release
on:
  push:
    tags: ['v*']
jobs:
  production:
    uses: example-org/platform/.github/workflows/deploy.yml@v3
    with:
      region: eu-west
      replicas: 4
    secrets:
      deploy_key: ${{ secrets.PROD_DEPLOY_KEY }}
```

| | `workflow_dispatch` | `workflow_call` |
| --- | --- | --- |
| Types | `string`, `boolean`, `choice`, `number`, `environment` | `string`, `boolean`, `number` |
| `type` | Optional | Required |
| Number in `inputs` | String | Number |
| Secrets | Read directly from the repository | Declared, then passed by the caller |

- An undeclared input or secret passed by name is an error, and the type of each value must match.
- Without `default`, an input is `false`, `0` or an empty string.
- `secrets: inherit` passes all the caller's secrets, within the same organization or enterprise. The called workflow can then read them without declaring them.
- Secrets go down one level only. In a chain A, B, C, workflow B must pass them again to C.
- `env` defined at the workflow level in the caller **isn't** passed on. Use an input, or a configuration variable (`vars`).
- The calling job can't set `environment`. To use an environment secret, set `environment` on the job **inside** the called workflow; the caller must still pass the secret.

> **Exam trap.** A secret that the caller forgets doesn't cause an error by itself: it is an empty string in the called workflow. With `required: true`, a missing secret makes the run fail. It checks that the secret is passed, not that it has a value.

A workflow can declare both `workflow_dispatch` and `workflow_call`. The `inputs` context works for both, which avoids two versions of the same file; each event needs its own `inputs` block.

<!-- section: key-points -->
## Key points

- `schedule`, `workflow_dispatch`, `repository_dispatch` and `workflow_run` need the file on the default branch; only `workflow_dispatch` can then run another branch.
- `pull_request` tests the merge result; `pull_request_target` runs in the context of the default branch and must not execute the code of a fork.
- `branches` on a pull request means the target branch. A branch filter and a path filter must both match.
- A workflow skipped by a filter leaves required checks pending; a job skipped by `if` reports success.
- Naming one permission sets all the others to `none`.
- `inputs` keeps Booleans; `github.event.inputs` contains only strings.
- Reusable workflows need a `type` for each input, and `with` and `secrets` in the calling job.
