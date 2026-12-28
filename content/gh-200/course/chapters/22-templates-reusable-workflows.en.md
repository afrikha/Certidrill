Copying YAML between repositories works until the first correction has to be made in forty places. GitHub offers three ways to share work, and the exam expects you to choose between them, call them across repositories and know what happens when a workflow is switched off.

<!-- section: choosing | objectives: 2.3.4 -->
## Template, reusable workflow or composite action

| | Workflow template | Reusable workflow | Composite action |
| --- | --- | --- | --- |
| What it is | A starting file that is **copied** | A workflow **called** by a job | Several steps **called** as one step |
| Where it lives | `workflow-templates` in the `.github` repository of the organization | `.github/workflows` of any repository | A folder or repository with an `action.yml` |
| How it is used | New workflow, Configure, commit | `jobs.<job_id>.uses` | `steps.uses` |
| Several jobs, own runners | Yes, in the copy | Yes | No: runs on the caller's runner |
| Secrets | Those of the repository that receives the copy | Passed with `secrets:` | No `secrets` context: pass them as inputs |
| In the log | Ordinary jobs and steps | Every job and step appears | One step |
| Later corrections reach the users | **No** | Yes, if they reference a moving ref | Yes, if they reference a moving ref |
| Marketplace | No | No | Yes |

Match the need to the tool:

| Stated need | Answer |
| --- | --- |
| New projects must start with a good pipeline that each team then adapts | Workflow template |
| Build, test and deploy jobs must be identical everywhere and corrected once | Reusable workflow |
| The same four setup steps are repeated inside many different jobs | Composite action |
| The shared part must use another type of runner than the caller's job | Reusable workflow |
| Teams must add steps before and after the shared part, in the same job | Composite action |
| The security team wants each shared step visible in the log | Reusable workflow |
| Teams must be able to start easily **and** keep receiving corrections | A template whose job calls a reusable workflow |

> **Exam trap.** A reusable workflow is called by a **job**, never by a step. A job that has `uses:` can't also have `steps:` or `runs-on:`.

<!-- section: calling-reusable | objectives: 2.3.1 -->
## Calling a reusable workflow from another repository

A workflow becomes reusable when `on` contains `workflow_call`. The file must be directly in `.github/workflows`; subfolders aren't supported.

```yaml
name: Deploy service
on:
  workflow_call:
    inputs:
      target:
        type: string
        required: true
    secrets:
      deploy_key:
        required: true
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: ${{ inputs.target }}
    steps:
      - uses: actions/checkout@v6
      - env:
          DEPLOY_KEY: ${{ secrets.deploy_key }}
        run: ./deploy.sh
```

```yaml
name: Release
on:
  push:
    tags: ['v*']
jobs:
  deploy:
    permissions:
      contents: read
    uses: example-org/pipelines/.github/workflows/deploy.yml@v2
    with:
      target: production
    secrets:
      deploy_key: ${{ secrets.PROD_DEPLOY_KEY }}
```

The reference is `{owner}/{repo}/.github/workflows/{file}@{ref}`, where the ref is a SHA, a tag or a branch. If a tag and a branch share the name, the tag wins. Inside the same repository, `./.github/workflows/deploy.yml` takes no ref and uses the caller's commit. Expressions aren't allowed in `uses`.

**Access** has to be open on both sides:

| The reusable workflow is in | Who can call it | Setting |
| --- | --- | --- |
| The same repository | That repository | None |
| A public repository | Everyone | The caller's policy must allow public actions and reusable workflows |
| An internal repository (enterprise) | Internal and private repositories | Settings, Actions, General, **Access** of the host repository |
| A private repository | Other **private** repositories of the organization or enterprise | The same **Access** setting; "Not accessible" blocks other repositories |

A public repository can call only public reusable workflows. Opening a private repository this way has a side effect: outside collaborators of the calling repositories can see its workflows at work in the logs.

What does and doesn't cross the call:

| Item | Behavior |
| --- | --- |
| Inputs | `with:`; the type must match (`string`, `number`, `boolean`) |
| Secrets | By name, or `secrets: inherit` inside the same organization or enterprise |
| `env` of the caller's workflow | **Not passed**; use an input, or a configuration variable read through `vars` |
| `vars` | Those of the caller's repository |
| `github` context | The caller's; `actions/checkout` fetches the **caller's** repository |
| `GITHUB_TOKEN` permissions | Can stay the same or shrink, never grow |
| Environment | Set `environment` in the called job; the calling job can't have this key |
| GitHub-hosted runners | Assigned and billed to the caller |
| Results | Workflow outputs, read with `needs.<job_id>.outputs` |

The calling job accepts only `name`, `uses`, `with`, `secrets`, `strategy`, `needs`, `if`, `concurrency`, `permissions` and the newer `cache-mode`. A matrix is therefore possible: one call per environment, for example.

**Limits**: ten levels in a chain, counting the top-level caller, so nine levels of called workflows; no loops; 50 different reusable workflows per caller file, nested ones included. Older study material quotes lower numbers. In a chain A, B, C, every workflow must be accessible to A, and a secret reaches C only if B passes it on.

**Reruns**: with a tag or branch, rerunning **all jobs** fetches the reusable workflow again from that ref, while rerunning failed jobs or one job keeps the commit of the first attempt. A SHA removes the difference.

GitHub doesn't follow renames here. If the host repository is renamed or changes owner, callers that use the old name fail.

> **Exam trap.** `secrets: inherit` doesn't cross to another organization outside the enterprise. An omitted secret gives an empty string and no error, unless the called workflow marks it `required: true`.

<!-- section: private-templates | objectives: 2.3.2 -->
## Templates in an internal or private .github repository

Organization templates live in a repository named `.github`, in a folder named `workflow-templates` at its root. Each template is a pair of files with the same base name:

```text
example-org/.github
└── workflow-templates
    ├── service-ci.yml
    ├── service-ci.properties.json
    └── service-ci.svg
```

```json
{
  "name": "Service CI",
  "description": "Build and test a service with the approved pipeline.",
  "iconName": "service-ci",
  "categories": ["JavaScript"],
  "filePatterns": ["package.json$", "^Dockerfile"]
}
```

`name` and `description` are required; the rest is optional. `iconName` names an SVG file of the folder without its extension, or a GitHub icon written `octicon` followed by its name. `filePatterns` ties the template to repositories whose root folder has a matching file.

The visibility of the `.github` repository decides where its templates can be used: in repositories with the **same or a more restricted** visibility.

| `.github` repository | Public repositories | Internal repositories | Private repositories |
| --- | --- | --- | --- |
| Public | Yes | Yes | Yes |
| Internal | No | Yes | Yes |
| Private | No | No | Yes |

With an internal or private `.github` repository, the people who should use the templates also need **Read** access to it, granted to users or teams.

> **Exam trap.** A team can't see the new templates of a private `.github` repository. Check two things: is their own repository private, and do they have Read access to `.github`? Moving the file to `.github/workflows` would be wrong: that folder holds workflows that run, not templates.

<!-- section: using-templates | objectives: 2.3.3 -->
## Starting from a template and adapting it

GitHub provides public templates for continuous integration, deployment, security and automation, and suggests some of them from the languages it finds in the repository. The organization's own templates appear in the same place.

1. Open **Actions**, then **New workflow** if the repository already has one.
2. Search or filter by category, then choose **Configure**.
3. Read the comments in the file: many templates list setup steps.
4. Adapt the copy, then commit it to the default branch or through a pull request.

What to review before the commit:

| Item | Why |
| --- | --- |
| `on` | Branch names and events must fit the repository |
| Secrets | A template refers to names; you must create the secrets yourself |
| Runner labels and tool versions | They must match the project and the runners you have |
| `permissions` | Reduce them to what the jobs need |
| Action references | Pin third-party actions as your policy requires |

In a template, write `$default-branch` instead of `main`. GitHub replaces it with the real name when the workflow is created:

```yaml
name: Service CI
on:
  push:
    branches: [$default-branch]
  pull_request:
    branches: [$default-branch]
jobs:
  ci:
    uses: example-org/pipelines/.github/workflows/service-ci.yml@v3
```

This template is short on purpose. Each team receives a small file it can adapt, while the real jobs stay in a reusable workflow that is maintained once.

> **Exam trap.** `$default-branch` works only in a template. GitHub replaces it only when it creates a workflow from that template. In a file you write yourself, name the branch.

<!-- section: disable-or-delete | objectives: 2.3.5 -->
## Disabling a workflow or deleting its file

| Effect | Disable | Delete the file |
| --- | --- | --- |
| How | Actions tab, `gh workflow disable`, or the REST API | A commit |
| File in the repository | Stays unchanged | Removed; its content stays in the Git history |
| New runs | None, whatever the event or branch | None for refs that no longer contain the file |
| Runs in progress | Continue: disabling doesn't cancel them | A commit doesn't cancel them either |
| Rerun an earlier run | Impossible until you enable the workflow again | Not the purpose: restore the file for new runs |
| Back to normal | `gh workflow enable`, immediate | Restore the file with a commit |
| Best for | A temporary stop: an external service is down, too many minutes are used | A workflow that is no longer needed |

Branches matter for deletion. GitHub reads the workflow file at the ref of the event, so a `push` workflow deleted from `main` still runs for pushes to an old branch that contains the file. Events that use the default branch, such as `schedule`, stop when the file leaves that branch.

GitHub can also disable a workflow itself. In a public repository, **scheduled** workflows are disabled after 60 days without repository activity, and they are disabled by default in a fork of a public repository. The API reports these cases as `disabled_inactivity` and `disabled_fork`, and a manual stop as `disabled_manually`.

```bash
gh workflow disable nightly.yml
gh workflow list --all
gh workflow enable nightly.yml
```

To stop a run that is already in progress, cancel it: `gh run cancel RUN_ID`. Disabling the workflow comes in addition, to prevent the next one.

> **Exam trap.** "Stop it now without losing the file or opening a pull request" means **disable**. Commenting out the `on` triggers or deleting the file requires a commit on every branch concerned.

<!-- section: key-points -->
## Key points

- A template is copied and then lives its own life; a reusable workflow or composite action stays shared.
- Reusable workflows are called by jobs, composite actions by steps.
- A private host repository must open its **Access** setting, and only private repositories can call it.
- The caller's `env` isn't passed; permissions only shrink; secrets go by name or with `inherit`.
- Ten levels including the caller, 50 different reusable workflows per file.
- Templates go to repositories of equal or more restricted visibility, for people with Read access.
- Disabling is reversible and covers every branch; deleting takes a commit per branch.
