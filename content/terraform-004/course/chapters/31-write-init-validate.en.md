Every change made with Terraform follows the same cycle: write, plan, apply. Around it, three commands prepare and check the files: `terraform init` makes the directory usable, `terraform fmt` puts the code in the standard style, and `terraform validate` looks for errors without touching the infrastructure. The exam asks which command fits a situation, what each one reads or changes, and when `init` must run again.

<!-- section: core-workflow | objectives: 3.1.1 -->
## Write, plan, apply

| Stage | What happens | What changes |
| --- | --- | --- |
| **Write** | You describe the resources in `.tf` files, kept in version control | Your files only |
| **Plan** | Terraform compares the configuration with the state and the real objects, and shows what it would create, change or destroy | Nothing in the infrastructure |
| **Apply** | After approval, Terraform carries out the operations in dependency order and records the result in the state | The infrastructure and the state |

`terraform init` isn't one of the three stages, but it comes before the first plan. A usual sequence is:

```bash
terraform init
terraform fmt
terraform validate
terraform plan -out=change.tfplan
terraform apply change.tfplan
```

Only `init` and `apply` are indispensable in this list. `fmt` and `validate` are good habits. A separate `plan` is optional too: `terraform apply` without a file makes its own plan, shows it and waits for you to type `yes`. With a saved plan file, `apply` doesn't ask for confirmation, because giving the file counts as approval.

> **Exam trap.** `terraform apply` doesn't require a previous `terraform plan`. And a plan that wasn't saved isn't reused: `apply` calculates a new one, which can differ if something changed in the meantime.

<!-- section: team-workflow | objectives: 3.1.1 -->
## The same cycle alone, in a team and with HCP Terraform

The stages don't change with the size of the team. What changes is who looks at the plan and where the commands run.

| Stage | One person | A team | With HCP Terraform |
| --- | --- | --- | --- |
| Write | Edits, runs frequent plans to check the work | Each member works on a branch | Variables and state are stored centrally; plans started from the CLI run remotely |
| Plan | Reads the plan at the approval prompt | The plan is attached to the pull request, and colleagues review it | A pull request starts a speculative plan and shows its status |
| Apply | Types `yes` | After the merge, checks the final plan, then applies, often in a pipeline | A final plan waits for confirmation, then the run is applied |

A **speculative plan** only shows the effects of a change; it isn't meant to be applied. It's what a reviewer reads in a pull request.

Why check again after the merge? Because the plan in the pull request can be out of date. Another branch may have been merged first, or somebody may have changed an object by hand. The plan that counts is the one calculated from the shared branch and the latest state.

As a team grows, running plans on personal computers becomes harder: everybody needs the credentials and the sensitive variables. This is the usual reason for moving runs to a pipeline or to HCP Terraform.

<!-- section: init-steps | objectives: 3.1.2 -->
## What terraform init does

`terraform init` prepares the **working directory**, the one that contains the root module. It's the first command to run on a new configuration or a cloned repository.

| Step | Action | Result |
| --- | --- | --- |
| Backend | Reads the `backend` or `cloud` block and connects to the place where the state is stored; without a block, uses the local backend | Backend settings recorded in `.terraform` |
| Modules | Finds the `module` blocks and downloads the remote sources | `.terraform/modules` |
| Providers | Finds the required providers, selects versions and downloads the plugins | `.terraform/providers` and `.terraform.lock.hcl` |

It creates no infrastructure and never deletes your configuration or your state. You can run it as often as you like: if nothing needs to change, it has no effect.

What appears in the directory, and what to do with it:

| Item | Content | Commit to Git? |
| --- | --- | --- |
| `*.tf` | The configuration | Yes |
| `.terraform.lock.hcl` | Selected provider versions and checksums | Yes |
| `.terraform/` | Plugins, modules, backend settings (possibly with credentials) | No |
| `terraform.tfstate` | State, with the local backend | No |
| Saved plan file | The proposed changes, with values in clear text | No |

A module with a **local path**, such as `./modules/network`, isn't copied: Terraform reads it where it is, so an edit inside it takes effect immediately. Even so, adding a new `module` block requires `init`, whatever the source.

> **Exam trap.** `terraform init` creates no resource, doesn't check that your configuration can be deployed and doesn't contact the APIs to read your resources. It prepares the backend, the modules and the providers.

<!-- section: init-again | objectives: 3.1.2 -->
## When to run init again, and with which option

| Change | Is `init` needed? |
| --- | --- |
| New clone of the repository | Yes |
| Provider added | Yes |
| Provider version constraint changed | Yes, to apply the new choice; `plan` stops only if the recorded version no longer fits |
| Module added, or its `source` or `version` changed | Yes |
| `backend` or `cloud` block added, changed or removed | Yes |
| Argument of an existing resource changed | No |
| New resource of a provider already installed | No |
| Variable value changed, output added | No |

If you forget, nothing dangerous happens: the commands that need initialization stop with an error that tells you to run it.

The options below decide many questions:

| Requirement | Option |
| --- | --- |
| Take the newest providers and modules allowed by the constraints | `-upgrade` |
| Change backend and **copy** the existing state to the new one | `-migrate-state` |
| Same, without the confirmation questions | `-force-copy` (includes `-migrate-state`) |
| Change backend settings and **ignore** the earlier ones, without migration | `-reconfigure` |
| Provide backend settings that aren't in the files | `-backend-config="key=value"` or `-backend-config=FILE` |
| Install providers and modules without configuring the backend, to validate in a pipeline | `-backend=false` |
| Fail instead of asking a question | `-input=false` |
| Refuse any change to the lock file | `-lockfile=readonly` (incompatible with `-upgrade`) |
| Use only the plugins of a local directory | `-plugin-dir=PATH` |

When you add a **first** `backend` block to a directory that has a local state, a plain `terraform init` asks whether to copy the state to the new backend. When a backend that was already initialized **changes**, a plain `init` stops with an error: you must say `-migrate-state` or `-reconfigure`. Choose `-migrate-state` to keep managing the same objects. After `-reconfigure` to an empty backend, Terraform no longer sees the earlier state, and the next plan proposes to create everything again.

To run a command on another directory without moving to it, put the global option `-chdir` **before** the subcommand:

```bash
terraform -chdir=environments/test init
```

> **Exam trap.** Editing a version constraint isn't enough to upgrade a provider. If the recorded version no longer fits, `init` fails until you add `-upgrade`. If the recorded version still fits, a plain `init` keeps it, even when a newer one is available.

<!-- section: validate | objectives: 3.1.3 -->
## Checking the configuration with terraform validate

`terraform validate` checks that the files are correct **in themselves**: valid syntax, existing arguments, consistent types, references to declared objects. It uses the plugins and the modules to know which arguments exist, so the directory must be **initialized** (a configuration without any provider or module is the exception). It doesn't need the backend, the variable values or the state.

| Error | Found by `validate`? |
| --- | --- |
| Missing closing brace | Yes |
| Misspelled argument: `instance_typ` | Yes |
| Mandatory argument missing | Yes |
| Text supplied where a list is expected | Yes |
| Reference to an undeclared variable or resource | Yes |
| Image identifier that doesn't exist in the cloud | No |
| Expired credentials or missing permissions | No |
| Bucket name already taken | No |
| Object changed by hand since the last apply | No |
| Badly aligned code | No, that is `fmt` |

The rule behind the table: `validate` contacts **neither the remote state nor the providers' APIs**. Whatever only the platform knows appears later, at the plan or even at the apply.

A typical pipeline job validates each pull request without any access to the state:

```bash
terraform init -backend=false -input=false
terraform validate
```

This makes it a good test for a reusable module, which has no state of its own. Run `init` and `validate` in the module's own directory: from a root module, Terraform checks only the modules that a `module` block calls. `validate` doesn't apply the `validation` rules of the root variables either, even to a default value; the plan does. The `-json` option produces a result that an editor or a script can read. In this format, `valid` can be true while `warning_count` isn't zero: warnings don't make a configuration invalid.

To check a configuration with real variable values and the current state, use `terraform plan`, which includes the validation.

> **Exam trap.** "Success! The configuration is valid." doesn't promise that the apply will succeed. A valid configuration can still fail on a quota, a permission or a name that is already used.

<!-- section: fmt | objectives: 3.1.4 -->
## Putting files in the standard style with terraform fmt

`terraform fmt` rewrites the files in Terraform's canonical style: two spaces of indentation per level and aligned equals signs for consecutive arguments. The result means the same thing; only the layout changes.

```text
# Before
resource "random_pet" "name" {
length = 2
    separator = "-"
}

# After
resource "random_pet" "name" {
  length    = 2
  separator = "-"
}
```

By default, it processes the **current directory only**, rewrites the files that need it and lists their names.

| Requirement | Command |
| --- | --- |
| Format the current directory | `terraform fmt` |
| Format the subdirectories too | `terraform fmt -recursive` |
| Know whether files are badly formatted, **without modifying them** | `terraform fmt -check` |
| See the differences | `terraform fmt -diff` |
| See the differences without modifying the files | `terraform fmt -diff -write=false` |
| Format one file | `terraform fmt main.tf` |

`-check` returns 0 when everything is well formatted and a non-zero code otherwise, and lists the files concerned. A pipeline uses it to refuse badly formatted code:

```bash
terraform fmt -check -recursive
```

The style can't be customized: there is no configuration file and no option for the indentation. It can change slightly between Terraform versions, so run `fmt` again after an upgrade. It covers layout, not naming or good practice; Terraform has no built-in linter for those.

> **Exam trap.** `-diff` alone shows the differences **and** still rewrites the files. Only `-check` or `-write=false` leaves them untouched. And without `-recursive`, the modules in subdirectories are ignored.

<!-- section: choose-command | objectives: 3.1.1, 3.1.2, 3.1.3, 3.1.4 -->
## Choosing the right command

| Command | Needs `init`? | Reads the state and the platforms? | Can modify |
| --- | --- | --- | --- |
| `terraform fmt` | No | No | The layout of your files |
| `terraform init` | It is `init` | The backend only | `.terraform`, the lock file; the location of the state during a migration |
| `terraform validate` | Yes | No | Nothing |
| `terraform plan` | Yes | Yes | Nothing in the infrastructure |
| `terraform apply` | Yes | Yes | The infrastructure and the state |

An example that combines them: a developer clones a repository, adds a module from a registry, then runs `terraform validate` and receives an error saying that the module isn't installed. The configuration isn't necessarily wrong; the directory simply isn't initialized. The answer is `terraform init`, then `terraform validate` again.

<!-- section: key-points -->
## Key points

- The core workflow is write, plan, apply. `init` prepares it; `fmt` and `validate` improve what you write.
- `terraform init` configures the backend, installs modules and providers, and updates the lock file. It's safe to repeat.
- Run it again after a change to providers, modules or the backend, not after a change to a resource argument.
- `-upgrade` renews versions within the constraints; `-migrate-state` copies the state; `-reconfigure` ignores the earlier backend.
- `terraform validate` needs an initialized directory but contacts neither the remote state nor the providers' APIs.
- `terraform fmt` rewrites the current directory; `-recursive` includes subdirectories and `-check` only verifies.
- A plan attached to a pull request can be out of date: review the final one before the apply.
