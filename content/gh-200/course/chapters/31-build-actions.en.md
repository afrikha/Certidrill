A custom action packages a task so that a workflow can run it in one `uses:` step. This chapter covers the choice between the three types of action, the `action.yml` file that describes them, the way their code talks to the runner, and the errors you meet when one of them fails.

<!-- section: choose-type | objectives: 3.1.1 -->
## Three types of action

| Type | Runs | Runners | Strengths | Weaknesses |
| --- | --- | --- | --- | --- |
| JavaScript | Node.js code, directly on the runner machine | Linux, Windows, macOS | Fast start, one code base for every system | Dependencies must be shipped with the action; should not rely on binaries that some images lack |
| Docker container | Any language, in a container built or pulled for the step | **Linux only**, with Docker installed on self-hosted runners | Exact control of the system, tools and versions | Slower: the image is built or downloaded first |
| Composite | A list of `run` and `uses` steps | Linux, Windows, macOS (if the commands exist there) | No program to write; groups steps you already have | Each step appears inside one step of the caller; no job-level keys |

Map the requirement to the type:

| Requirement | Type |
| --- | --- |
| Must work on `windows-latest` and `macos-latest`, calls the GitHub API, must start quickly | JavaScript |
| Needs a precise version of a Linux tool chain, identical on every runner | Docker container |
| The same five shell commands and `setup-node` step are copied in ten workflows | Composite |
| Needs its own runner, several jobs or `secrets: inherit` | None of them: a reusable workflow |

> **Exam trap.** A Docker container action fails on a Windows or macOS runner, even when Docker is installed there. If the stem has a matrix with several operating systems, the answer is a JavaScript or a composite action.

<!-- section: layout-metadata | objectives: 3.2.1 -->
## Files and metadata

Every action needs a metadata file named `action.yml` (preferred) or `action.yaml`, in the folder that `uses:` points to. The other files depend on the type:

```text
javascript-action/          docker-action/          .github/actions/build/
  action.yml                  action.yml              action.yml
  src/index.js                Dockerfile              scripts/build.sh
  dist/index.js               entrypoint.sh
  package.json                README.md
  README.md
```

| Key | Required | Notes |
| --- | --- | --- |
| `name`, `description` | Yes | `name` is shown in the Actions tab and, if published, in GitHub Marketplace |
| `author` | No | |
| `inputs` | No | Per input: `description` (required), `required`, `default`, `deprecationMessage` (logged as a warning when the input is used) |
| `outputs` | No | `description`; composite actions also need `value` |
| `runs` | Yes | Decides the type of the action |
| `branding` | No | `icon` (a name from the Feather set) and `color` of the Marketplace badge |

The `runs` block is where the three types differ:

| Type | `using` | Main keys | Before and after |
| --- | --- | --- | --- |
| JavaScript | `node24` | `main` | `pre`, `post`, with `pre-if`, `post-if` |
| Docker container | `docker` | `image` (`Dockerfile` or `docker://image:tag`), `entrypoint`, `args`, `env` | `pre-entrypoint`, `post-entrypoint`, with `pre-if`, `post-if` |
| Composite | `composite` | `steps` | None |

`pre` scripts run at the start of the job and `post` scripts at its end; both run by default, because their conditions default to `always()`. `pre` isn't supported for a local action (`./...`): its files are not on the runner before the checkout.

> **Exam trap.** `required: true` on an action input documents the need but doesn't enforce it: GitHub starts the action even if the caller forgets the input. The code must check it. This differs from a required input of a reusable workflow.

<!-- section: composite | objectives: 3.1.1, 3.2.1 -->
## Building a composite action

```yaml
name: Build and test
description: Installs dependencies, runs the tests and reports the version
inputs:
  node-version:
    description: Node.js version to install
    required: false
    default: '24'
outputs:
  app-version:
    description: Version read from package.json
    value: ${{ steps.version.outputs.app }}
runs:
  using: composite
  steps:
    - uses: actions/setup-node@v7
      with:
        node-version: ${{ inputs.node-version }}
    - run: npm ci && npm test
      shell: bash
    - id: version
      run: echo "app=$(node -p "require('./package.json').version")" >> "$GITHUB_OUTPUT"
      shell: bash
    - run: bash "$GITHUB_ACTION_PATH/scripts/build.sh"
      shell: bash
```

Four rules explain most composite questions:

- **`shell` is required** on every `run` step. There is no default as in a workflow.
- An output exists only if it is mapped with `value`, usually from a step `id`.
- Files that belong to the action are found through `$GITHUB_ACTION_PATH` (or `github.action_path`), not through the working directory, which is the caller's workspace.
- The `secrets` context isn't available. The caller passes the secret as an input: `with: { token: "${{ secrets.DEPLOY_TOKEN }}" }`.

Steps accept `if`, `id`, `name`, `env`, `working-directory` and `continue-on-error`. Inputs are read with the `inputs` context: a composite action doesn't receive `INPUT_` variables automatically.

To use an action stored in the same repository, check out the repository first, then give the path:

```yaml
steps:
  - uses: actions/checkout@v6
  - id: build
    uses: ./.github/actions/build
  - run: echo "Built $VERSION"
    env:
      VERSION: ${{ steps.build.outputs.app-version }}
```

GitHub now recommends a newer form for this case, `$/path`, which resolves to the running commit without a checkout. It takes no `@ref`, and it doesn't exist in GitHub Enterprise Server. It is more recent than the exam outline, so know both forms.

<!-- section: javascript-docker | objectives: 3.1.1, 3.2.1 -->
## Building JavaScript and Docker container actions

**JavaScript.** The runner downloads the repository of the action and runs `main` as it is: there is no `npm install`. The dependencies must therefore be in the commit that the tag points to. Rather than committing `node_modules`, bundle the code and its packages into one file with a tool such as `rollup` or `ncc`, commit it, and point `main` to it (`dist/index.js`). The Actions Toolkit provides the usual packages: `@actions/core` for inputs, outputs and logs, `@actions/github` for an authenticated API client.

```yaml
name: Label checker
description: Fails when a pull request has no label
inputs:
  token:
    description: Token used to read the pull request
    required: true
runs:
  using: node24
  main: dist/index.js
  post: dist/cleanup.js
```

**Docker container.** `image: Dockerfile` builds the image in every job that uses the action; `image: docker://ghcr.io/...` pulls a ready image, which saves the build. Inputs are handed over with `args`:

```yaml
name: Lint policies
description: Checks the policy files of a folder
inputs:
  folder:
    description: Folder to check
    default: policies
runs:
  using: docker
  image: Dockerfile
  args:
    - ${{ inputs.folder }}
```

| Dockerfile instruction | Rule in an action |
| --- | --- |
| `USER` | Don't set it: the action must run as root to access `GITHUB_WORKSPACE` |
| `WORKDIR` | Avoid it: GitHub mounts the workspace and sets it as the working directory |
| `ENTRYPOINT` | Replaced by `runs.entrypoint` if the metadata sets it. In exec form, no shell runs, so `$GITHUB_SHA` in `args` isn't replaced: call a script or `sh -c` |
| `CMD` | Replaced by `runs.args` |

<!-- section: outputs-logs | objectives: 3.2.2 -->
## Outputs, logs, masks and exit status

An action talks to the runner through environment files and workflow commands. The toolkit functions do the same thing from JavaScript.

| Need | Shell | `@actions/core` |
| --- | --- | --- |
| Set an output | `echo "name=value" >> "$GITHUB_OUTPUT"` | `core.setOutput` |
| Set a variable for later steps | `echo "NAME=value" >> "$GITHUB_ENV"` | `core.exportVariable` |
| Save a value for the `post` script | `echo "name=value" >> "$GITHUB_STATE"`, read as `STATE_name` | `core.saveState`, `core.getState` |
| Annotate the run | `echo "::notice::..."`, `::warning`, `::error` | `core.notice`, `core.warning`, `core.error` |
| Write a debug line | `echo "::debug::..."` | `core.debug` |
| Mask a value | `echo "::add-mask::$VALUE"` | `core.setSecret` |
| Fail the step | `exit 1` | `core.setFailed` |

```text
import * as core from '@actions/core'

try {
  const folder = core.getInput('folder', { required: true })
  const token = await requestToken(folder)
  core.setSecret(token)
  core.setOutput('token', token)
} catch (error) {
  core.setFailed(error.message)
}
```

- **Exit status.** Code `0` is success, any other code is failure. `::error::` and `core.error` only write a red annotation: the step still succeeds. `core.setFailed` writes the error **and** sets a failing exit code.
- **Order for masks.** Mask first, then print or set the output. A line already written to the log isn't cleaned afterwards. To pass a generated secret to another job, store it in a secret manager: a masked value can't be used as a job output.
- **Old syntax.** The `::set-output` and `::save-state` commands are deprecated: use the files.
- **Size.** Outputs are limited to 1 MB per job and 50 MB per workflow run. Send larger data as an artifact.

> **Exam trap.** "The log shows a red error but the job is green." The code calls `core.error` or prints `::error::` without a failing exit code. The fix is `core.setFailed` or `exit 1`.

<!-- section: troubleshoot | objectives: 3.1.3 -->
## Diagnosing an action that fails

Set `ACTIONS_STEP_DEBUG` to `true` as a repository secret or variable (or tick the debug option when you rerun) to see the `::debug::` lines. Then match the symptom:

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| No `action.yml` found for `./.github/actions/...` | The repository isn't checked out, or was checked out in another `path` | Add `actions/checkout` before the step, or correct the path |
| `Cannot find module '@actions/core'` | Dependencies were not bundled, or `dist` was not rebuilt before the tag | Bundle, commit `dist`, tag again |
| Error or warning about the Node.js version | `using: node20` or older | Set `using: node24`, rebuild, release |
| Metadata error on a composite `run` step | `shell` is missing | Add `shell: bash` or `shell: pwsh` |
| Script not found in a composite action | Path relative to the caller's workspace | Use `$GITHUB_ACTION_PATH` |
| `exec: "/entrypoint.sh": permission denied` | The script isn't executable in Git | `git update-index --chmod=+x entrypoint.sh`, commit |
| `docker: not found` | Self-hosted runner without Docker | Install Docker on a Linux runner |
| API call answers 403, `Resource not accessible by integration` | The job's `GITHUB_TOKEN` lacks a permission | Add the scope under `permissions` in the calling workflow |
| Input is empty | Wrong name in `with`, or input omitted | Compare with `action.yml`; validate in the code |
| Output is empty in the caller | No `id` on the step, or no `value` mapping | Add the `id`, map the output |

Input names become variables in upper case, with spaces replaced by underscores and **hyphens kept**: `dry-run` gives `INPUT_DRY-RUN`. A shell can't read that as `$INPUT_DRY-RUN`, so pass the input through `args` or through an `env` entry with a simple name.

About versions of Node.js: Node 20 reached its end of life in April 2026, and runners have used Node 24 by default since June 2026. The metadata reference lists only `node24`.

> **Exam tip.** An action can't grant itself permissions. `action.yml` has no `permissions` key: the workflow or job that calls the action decides what its token can do.

<!-- section: key-points -->
## Key points

- JavaScript: fast and on every system. Docker: controlled environment, Linux only. Composite: a group of steps.
- `action.yml` needs `name`, `description` and `runs`; `using` is `node24`, `docker` or `composite`.
- Composite actions: `shell` on each `run`, `value` on each output, `$GITHUB_ACTION_PATH` for files, no `secrets` context.
- Ship the dependencies of a JavaScript action in a bundled file; nothing is installed at run time.
- `required: true` isn't enforced for actions; validate inputs in the code.
- An error annotation doesn't fail a step: a nonzero exit code or `core.setFailed` does.
- Mask before you write; use `GITHUB_OUTPUT` and `GITHUB_STATE`, not the deprecated commands.
