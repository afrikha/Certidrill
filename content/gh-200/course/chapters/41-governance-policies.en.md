A platform team has two jobs: give other teams good building blocks, and make sure that nobody runs what the organization doesn't accept. This chapter covers how to distribute components, how to open a private repository to other workflows, and which policies apply at enterprise, organization and repository level.

<!-- section: shared-components | objectives: 4.1.1 -->
## What to provide, and where to store it

| Component | Stored in | How a team uses it | Does a later change reach the teams? |
| --- | --- | --- | --- |
| Workflow template | `workflow-templates/` at the root of the organization's `.github` repository | Copy created from the "New workflow" page | No, the copy is independent |
| Reusable workflow | `.github/workflows/` of any shared repository | `uses:` in a job | Yes, if the reference moves (`@v1`, `@main`) |
| Action | A repository, or a folder of a repository | `uses:` in a step | Yes, if the reference moves |

A sound design combines them: the template is a short file that calls a reusable workflow. Teams get a file they can adapt, and the real logic stays in one place.

A template needs two files with the same base name. The metadata file describes it on the "New workflow" page:

```text
.github                                  (repository of the organization)
  workflow-templates/
    service-ci.yml
    service-ci.properties.json
    service-icon.svg
```

```json
{
  "name": "Service CI",
  "description": "Build and test a Node.js service with the shared pipeline.",
  "iconName": "service-icon",
  "categories": ["JavaScript"],
  "filePatterns": ["package.json$"]
}
```

`name` and `description` are required. `filePatterns` are regular expressions tested against the files at the root of the user's repository. In the workflow file, `$default-branch` is replaced by the default branch of the repository where the template is used:

```yaml
name: Service CI
on:
  push:
    branches: [ $default-branch ]
jobs:
  ci:
    uses: my-org/platform-workflows/.github/workflows/node-ci.yml@v2
    permissions:
      contents: read
```

The visibility of the `.github` repository decides who can use its templates:

| `.github` repository | Repositories that can use the templates |
| --- | --- |
| Public | All |
| Internal | Internal and private |
| Private | Private only |

For an internal or private `.github` repository, also give the users or teams **Read** access to it.

> **Exam trap.** A `ci.yml` file in the `.github/workflows` folder of the `.github` repository is neither a template nor a default for other repositories. Templates go in `workflow-templates`, and no repository runs them until somebody creates a workflow from one.

<!-- section: maintain-components | objectives: 4.1.1 -->
## Looking after shared components

Shared code deserves the discipline of a product:

- **Names.** Agree on a pattern that tells the type and the purpose, for example `action-<verb>-<object>` for actions and `platform-workflows` for reusable workflows. Consistent names also make allow lists simple.
- **Ownership.** Add a `CODEOWNERS` entry for `.github/workflows/`, `action.yml` and the template folder, and protect the default branch, so that the owning team approves each change.
- **Versions.** Tag releases, keep a moving major tag, publish release notes, and create a new major version for a breaking change.
- **Updates in the callers.** Dependabot version updates, with the `github-actions` ecosystem, propose new versions of actions and reusable workflows in each repository.
- **Retirement.** Announce the date and set `deprecationMessage` on an old action input, which logs a warning in the callers' runs.

> **Exam tip.** "Fix a problem in 80 repositories with one change" points to a reusable workflow or an action called through a moving tag. "Give new repositories a good starting point that they can edit" points to a template.

<!-- section: private-access | objectives: 4.1.2 -->
## Opening a private or internal repository

The workflows of other repositories can't use an action or a reusable workflow of a private repository until its owner allows it. The setting is in the repository that **hosts** the component: **Settings > Actions > General > Access**.

| Option | Opens the components to |
| --- | --- |
| Not accessible | Nobody else |
| Accessible from repositories in the organization | Other repositories of the organization |
| Accessible from repositories in the enterprise (GitHub Enterprise Cloud) | Other repositories of the whole enterprise |

For a repository of a personal account, the second option names the user instead of the organization. Visibility then limits the callers:

| Host repository | Private caller | Internal caller | Public caller |
| --- | --- | --- | --- |
| Public | Yes | Yes | Yes |
| Internal, access opened | Yes | Yes | No |
| Private, access opened | Yes | No | No |

The REST API can set it, with `none`, `user` or `organization` as the level for a private repository:

```bash
curl -L -X PUT \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://api.github.com/repos/my-org/action-deploy/actions/permissions/access \
  -d '{"access_level":"organization"}'
```

Callers need no additional token or secret. GitHub gives the runner a read token limited to the host repository, which expires after one hour.

Know the side effect: outside collaborators of a **calling** repository can see the logs of runs that use the private component, and so gain indirect access to it. Don't print internal details in these logs.

If a call still fails after the change, check in order: the path and the reference, the visibility of the caller, the Access setting of the host, then the policy of the caller, which must also accept the component.

> **Exam trap.** The Access setting belongs to the repository that is called, not to the one that calls. Making people members of the host repository, or adding a personal access token to the callers, isn't the fix.

<!-- section: policies-actions | objectives: 4.1.3 -->
## Policies: where Actions runs and what it may use

Two questions are set separately, in the enterprise policies and under **Settings > Actions > General** of an organization or a repository.

**Where may Actions run?** For an enterprise: all, specific or no organizations. For an organization: all, selected or no repositories. For a repository: on or off. When Actions is disabled, no workflow runs.

**What may workflows use?**

| Option | Effect |
| --- | --- |
| Allow all actions and reusable workflows | Anything, whoever wrote it |
| Allow the owner's actions and reusable workflows | Only those of the organization or enterprise. **`actions/checkout` is blocked**, like every action written by GitHub |
| Allow the owner's, and select others | The owner's, plus: actions created by GitHub, Marketplace actions by verified creators, and a list of patterns |
| Require actions to be pinned to a full-length commit SHA | An additional check box. It applies to all actions, including yours and those of GitHub. Reusable workflows can still be called by tag |

Patterns are separated by commas, accept `*`, and block with a `!` prefix:

| Goal | List |
| --- | --- |
| Everything from one organization | `my-partner/*` |
| One action, one version | `my-partner/scan@v2.1.0` |
| One reusable workflow | `my-partner/flows/.github/workflows/build.yml@v1` |
| An organization except one action | `my-partner/*, !my-partner/upload@*` |
| Everything except one action | `*, !my-partner/upload@*` |

An action that isn't in the list is refused. A local action, called with `./`, is never blocked by these policies.

```bash
curl -L -X PUT \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://api.github.com/orgs/my-org/actions/permissions \
  -d '{"enabled_repositories":"all","allowed_actions":"selected","sha_pinning_required":true}'
```

> **Exam trap.** After a security team selects "only the organization's actions", every build fails at `actions/checkout`. The least permissive repair is the "select others" option with **Allow actions created by GitHub**, not "Allow all actions".

<!-- section: policies-runs | objectives: 4.1.3 -->
## Policies on tokens, forks, runners and retention

| Policy | What it controls |
| --- | --- |
| Workflow permissions | Default rights of the `GITHUB_TOKEN`: read and write, or read only for `contents` and `packages` (the default of a new organization) |
| Allow GitHub Actions to create and approve pull requests | Off by default in a new organization |
| Approval for fork pull requests, public repositories | Who needs a maintainer's approval before workflows run: first-time contributors who are new to GitHub, first-time contributors (the default), or all external contributors |
| Fork pull requests, private repositories | Whether they run workflows, and whether they receive a write token, secrets, or need an approval |
| Self-hosted runners at repository level | Allowed for all, selected or no repositories |
| Standard GitHub-hosted runners | Can be disabled, so that jobs must target a runner group |
| Retention | 90 days by default; 1 to 90 days in public repositories, 1 to 400 in private and internal ones; new data only. Covers artifacts and logs and, since October 1, 2026, also workflow runs, checks and commit statuses |

Some details decide the answer:

- The default token permission is a **default**. Anyone with write access can still raise the rights of one workflow with the `permissions` key. To control that, review changes to workflow files with `CODEOWNERS`.
- Approval after a first merged contribution is no longer asked when the policy covers first-time contributors only. Choose "all external contributors" if a merged typo must not be enough.
- Approval settings concern `pull_request` runs. They don't hold back a workflow triggered by `pull_request_target`, which runs in the context of the base branch.
- Existing repository runners become "Disabled" when the policy forbids them, but the repository can still use organization and enterprise runners.

<!-- section: precedence | objectives: 4.1.3 -->
## Which level wins

The general rule: a higher level sets the outer limit and a lower level can only be as strict or stricter.

| Setting | Can a lower level change it? |
| --- | --- |
| Actions disabled for an organization or repository from above | No |
| Allowed actions and SHA pinning set above | A lower level can't allow more |
| Restricted default for the token | The permissive default is no longer offered below, but a workflow's `permissions` key still applies |
| Private fork policy disabled above | Can't be enabled below |
| Private fork policy enabled above | Can be disabled below |
| Retention maximum set above | Can be shorter below, not longer |
| Approval for fork pull requests in public repositories | **Yes**: the setting of the organization replaces that of the enterprise, and the setting of the repository replaces both |

Without enterprise policies, organization owners have full control of their organization.

Worked example. The enterprise allows its own actions, those of GitHub and `my-partner/*`. An organization wants to add `other-vendor/*`. An owner of the organization can't: the enterprise list is the limit. The enterprise owner must add the pattern. If the organization wants to forbid `my-partner/upload`, it can, because this is stricter.

> **Exam tip.** When a setting is greyed out in a repository, look one level up: organization, then enterprise. When a stem asks "who can change this?", the answer is the owner of the level where the restriction was set.

<!-- section: key-points -->
## Key points

- Templates are copied; reusable workflows and actions are called, so only these receive later fixes.
- Templates live in `workflow-templates` of the `.github` repository, with a `.properties.json` file; visibility limits who can use them.
- Open a private or internal repository from its own Access setting. A private host serves private callers only; an internal host serves internal and private ones.
- "Only the organization's actions" also blocks the actions of GitHub.
- In allow lists, `!` blocks, `*` matches, commas separate; local actions always run.
- Higher levels limit lower ones, except the approval policy for forks of public repositories, which the lowest level decides.
