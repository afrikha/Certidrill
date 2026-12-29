HCP Terraform is HashiCorp's hosted service for running Terraform as a team: it stores the state, runs plans and applies, keeps the variables, and controls who may do what. It was called Terraform Cloud until April 2024. **Terraform Enterprise** is the self-hosted version, for organizations that need a private instance under their own control.

<!-- section: remote-runs | objectives: 8.1.1 -->
## Remote runs and execution modes

A **run** is a plan, followed or not by an apply, attached to a workspace. The **execution mode** of the workspace decides where Terraform executes:

| Mode | Where Terraform runs | When to choose it |
| --- | --- | --- |
| **Remote** | Disposable virtual machines of HCP Terraform | The usual case: same version and same variables for everybody |
| **Local** | Your machine or your CI worker; HCP Terraform only stores the state | You want shared state without remote execution |
| **Agent** | An agent that you install in your own network | The target is private: on-premises platform, internal API |

> **Exam trap.** In local mode, HCP Terraform does not evaluate the workspace variables or the variable sets, and applies no policy. If the question mentions policies or shared credentials, the mode must be remote or agent.

A run goes through its stages in a fixed order. Optional stages appear only if the feature is active:

| Stage | What happens |
| --- | --- |
| Pending | The run waits for its turn in the workspace |
| Plan | `terraform plan`, on a fixed copy of the code and variables |
| Policy check with OPA | Optional |
| Cost estimation | Optional |
| Policy check with Sentinel | Optional |
| Apply | After confirmation, or automatically with auto-apply |

**Run tasks** can also call third-party tools between these stages. Each workspace executes **one run at a time**: a plan awaiting confirmation holds up the runs behind it. A **speculative plan** cannot be applied; it does not wait in the queue.

<!-- section: run-workflows | objectives: 8.1.1 -->
## Three ways to start a run

| Workflow | What starts the run | Typical use |
| --- | --- | --- |
| **UI and VCS** | A commit or a merge on the branch linked to the workspace | A team that reviews its changes in pull requests |
| **CLI** | `terraform plan` or `terraform apply` on your machine | Keeping the habits of the command line, with remote execution |
| **API** | A tool that uploads the configuration as a `.tar.gz` archive | An in-house pipeline or portal |

**With version control:**

- Opening or updating a pull request against the linked branch starts a **speculative plan**. Its result appears in the pull request.
- Merging starts a real run. It waits for "Confirm & Apply", unless auto-apply is enabled.
- A new workspace ignores webhooks until a first run has been started by hand.

**With the CLI:** the directory is uploaded, the run executes remotely and the output is displayed in your terminal. A `.terraformignore` file excludes files from the upload. Provider credentials must be in the **workspace**: those of your shell do not follow. The exception is `TF_VAR_` variables: with the CLI workflow, those of your shell are used, and they override the variables of the workspace.

- `terraform plan` gives a speculative plan, even on a workspace linked to a repository.
- `terraform apply` is accepted only if the workspace is **not** linked to a repository. Otherwise the change must go through a merge.
- `terraform import` runs locally, like the other commands that modify the state directly.

**Auto-apply** covers runs started by the interface, the API and version control. A CLI run still needs `-auto-approve`, and runs started by another workspace have their own setting.

> **Exam trap.** A developer runs `terraform apply` on a workspace connected to a Git repository and gets a refusal. This is not a permission problem: the repository is the only source of changes for that workspace. `terraform plan` still works.

<!-- section: connect-cli | objectives: 8.1.2 -->
## Connecting a local configuration

Step one, authenticate:

```bash
terraform login
```

The command opens a browser, asks for a token and saves it in plain text in `credentials.tfrc.json`, under your home directory. Without an argument, the host is `app.terraform.io`; for Terraform Enterprise, give its hostname. `terraform logout` erases the local copy but does **not** revoke the token.

An automated job has no browser. It uses an environment variable whose name contains the host, with underscores instead of the dots: `TF_TOKEN_app_terraform_io`. This variable takes priority over the token saved by `terraform login`. Use the token of a team that may start runs: an **organization** token manages workspaces and teams but can't start a run.

Step two, add a `cloud` block:

```text
terraform {
  cloud {
    organization = "example-org"

    workspaces {
      name = "network-prod"
    }
  }
}
```

| Argument | Role |
| --- | --- |
| `organization` | Required, here or through `TF_CLOUD_ORGANIZATION` |
| `hostname` | `app.terraform.io` by default; the address of your server with Terraform Enterprise |
| `workspaces.name` | One precise workspace |
| `workspaces.tags` | All the workspaces that carry these tags; choose with `terraform workspace select` |
| `workspaces.project` | Limits the search and the creation to one project |

Rules to know:

- `name` and `tags` are **mutually exclusive**, and one of the two is needed, unless the environment variable `TF_WORKSPACE` names an existing workspace.
- One `cloud` block at most, and never with a `backend` block.
- Constant values only: no variable, no local value.
- The token does not belong in the block, even though a `token` argument exists.

The `cloud` block replaces the `remote` backend, which remains for old configurations.

Step three, initialize:

```bash
terraform init
```

If the named workspace does not exist, `init` creates it. If the directory already contains a local state, Terraform offers to migrate it; answer `yes`. The destination workspace must have no state. After checking the state in the interface, add the variables and the credentials to the workspace, then remove the local file.

> **Exam trap.** `-migrate-state` and `-reconfigure` are options for **backends**. With a `cloud` block, `terraform init` rejects both: run it without an option and answer its question.

<!-- section: workspaces-projects | objectives: 8.2.2 -->
## Workspaces and projects

An HCP Terraform **workspace** replaces a complete working directory:

| Element | Local directory | HCP Terraform workspace |
| --- | --- | --- |
| Configuration | Files on disk | Linked repository, or upload by CLI or API |
| Variable values | `.tfvars` files, options, shell | Variables of the workspace |
| State | File or backend | Stored in the workspace, with its previous versions |
| Secrets | Shell | Sensitive variables |
| History | None | List of runs, with logs and authors |

Do not confuse it with a CLI workspace:

| | CLI workspace | HCP Terraform workspace |
| --- | --- | --- |
| Nature | One more state for the same directory | A separate unit with code, variables, state and permissions |
| Required | No | Yes, at least one to manage anything |
| Own permissions | No | Yes |

Split large configurations: one workspace per component and per environment, such as `network-prod`, `network-dev` and `billing-prod`. Teams then work in parallel, and an error affects a limited area.

A **project** groups workspaces, for example those of one department. Each workspace belongs to **exactly one** project. Without a choice, it goes into the default project, which can be renamed but not deleted. The value of a project is that permissions and variable sets can be given once for all its workspaces, present and future.

<!-- section: variables-triggers | objectives: 8.2.2 -->
## Variables, variable sets and run triggers

A workspace has two categories of variables:

- **Terraform variables** give a value to the `variable` blocks of the root module. The HCL box allows a list or a map.
- **Environment variables** exist in the shell of the run: provider credentials, `TF_LOG`.

A variable marked **sensitive** is write-only: nobody can read it again in the interface or through the API. This does not prevent its value from reaching the state if a resource stores it.

A **variable set** avoids copying the same values into twenty workspaces. It applies to the whole organization, to projects or to chosen workspaces.

| Same name defined in several places | Which one wins |
| --- | --- |
| Workspace variable and ordinary variable set | The workspace variable |
| Set limited to the project and global set | The narrower one, so the project's |
| Two sets with the same scope | The one whose name comes first in alphabetical order |
| **Priority** variable set and anything else | The priority set, even over `-var` |
| `-var` on the command line and workspace variable | `-var` |
| Workspace variable and `terraform.tfvars` in the code | The workspace variable |

A **run trigger** links two workspaces: a **successful apply** in the source starts a run in the destination. For example, `app-prod` runs again after `network-prod`. A workspace accepts up to 20 sources, all in the same organization. The run that is started waits for confirmation, unless auto-apply of run triggers is enabled.

A trigger starts a run but carries no data. To read the outputs of the source, use the `tfe_outputs` data source:

```text
data "tfe_outputs" "network" {
  organization = "example-org"
  workspace    = "network-prod"
}
```

It is preferable to `terraform_remote_state`, which requires access to the whole state. By default, a new workspace does not share its state with the others.

<!-- section: governance | objectives: 8.2.1 -->
## Features for teams: which one meets the need

| Need | Feature |
| --- | --- |
| Offer approved modules and providers inside the company | **Private registry** |
| Decide who can plan, apply or administer | **Team permissions** |
| Block a run that breaks a company rule | **Policy enforcement** |
| Know that the infrastructure no longer matches the code | **Health assessments**: drift detection |
| Know that a condition is no longer met after the deployment | **Health assessments**: continuous validation |
| Ask the teams of several workspaces to do some work | **Change requests** |
| Stop storing cloud access keys | **Dynamic provider credentials** |

**Private registry.** It contains private modules and providers, visible to the organization, and can also list recommended public ones. A module is usually published from a version control repository. The address begins with the hostname: `app.terraform.io/example-org/network/aws`.

**Permissions.** They are given to **teams**, at the level of the organization, a project or a workspace. They add up: the most permissive wins. For a workspace:

| Role | Adds |
| --- | --- |
| Read | See runs, variables, state |
| Plan | Start plans |
| Write | Apply, modify variables and state, lock the workspace |
| Admin | Change settings, give access, delete the workspace |

**Policies.** They examine the plan before the apply. A **policy set** groups policies of one framework and applies to the organization, to projects or to workspaces.

| Framework | Levels |
| --- | --- |
| **Sentinel** | *Advisory*: a warning. *Soft mandatory*: blocks, but an authorized person can override. *Hard mandatory*: blocks until the problem is fixed |
| **OPA**, in the Rego language | *Advisory*: a warning. *Mandatory*: blocks, unless an authorized person overrides |

An option of the policy set can allow overrides, even for a hard mandatory Sentinel policy; without it, no one passes.

**Health assessments.** At regular intervals, HCP Terraform compares the real objects with the configuration and evaluates again the preconditions, postconditions and `check` blocks. It reports but **corrects nothing**. The workspace must be in remote or agent mode, and its last run must have succeeded. To deal with drift, start a run that restores the configuration, or adapt the code.

**Change requests.** An administrator selects workspaces in the explorer, for example those that use an outdated module, and describes the work to be done. The request appears in each workspace; the team archives it when it is finished. Nothing is executed automatically.

**Dynamic provider credentials.** At each plan and apply, HCP Terraform presents an OpenID Connect (OIDC) identity token to the cloud platform, which returns temporary credentials. They disappear at the end of the run. Trust must first be configured on the platform side. Variables of the workspace then turn the feature on, such as `TFC_AWS_PROVIDER_AUTH` and `TFC_AWS_RUN_ROLE_ARN` for AWS; the plan and the apply can each have their own role, so that a plan only reads. AWS, Azure, Google Cloud, Vault and Kubernetes are supported.

> **Exam trap.** "Change request" does not mean pull request or plan approval. It is a task attached to a workspace. Likewise, drift detection reports a difference; only a run corrects it.

<!-- section: key-points -->
## Key points

- Remote mode executes on HCP Terraform, local mode only stores the state there, and agent mode executes in your network.
- Runs start from version control, the CLI or the API. A pull request gives a speculative plan, a merge gives a run.
- `terraform apply` is refused on a workspace linked to a repository; `terraform plan` is allowed.
- `terraform login`, then a `cloud` block with `name` or `tags`, then `terraform init`, which offers to migrate the local state.
- An HCP Terraform workspace has its own code, variables, state and permissions. A CLI workspace is only one more state.
- One project per workspace; variable sets share values; a priority set wins over everything.
- A run trigger starts after a successful apply; `tfe_outputs` reads the values.
- Sentinel has three levels, OPA two.
- Health assessments detect, change requests assign work, dynamic credentials replace stored keys.
