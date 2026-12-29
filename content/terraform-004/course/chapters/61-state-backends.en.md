State links the configuration to the real objects, so losing it, corrupting it or letting it become stale has direct consequences. This chapter covers where Terraform writes state, how it prevents two people from writing at once, how to move state to shared storage, and how to correct it when the infrastructure or the code has changed.

<!-- section: local-backend | objectives: 6.1.1 -->
## The default: the local backend

A **backend** defines where state is stored. With no `backend` block and no `cloud` block, Terraform uses the `local` backend:

| Element | Location |
| --- | --- |
| State of the default workspace | `terraform.tfstate`, in the root module directory |
| Previous version of the state | `terraform.tfstate.backup`, next to it |
| State of other CLI workspaces | `terraform.tfstate.d/<NAME>/terraform.tfstate` |
| Working data of `terraform init` | `.terraform/`, never committed |

The path can be changed:

```text
terraform {
  backend "local" {
    path = "state/network.tfstate"
  }
}
```

`path` concerns the `default` workspace only: the other states stay under `terraform.tfstate.d/`.

The local backend does lock the file, through the operating system. It protects against two commands on the same file, not against two copies on two laptops.

Local state suits one person, a test or a course. Its limits appear with a team:

- nobody else has the file, or worse, everybody has a different copy;
- the file is JSON in plain text and can contain secrets;
- a lost disk means a lost state: the resources still exist, but Terraform no longer knows them.

Committing `terraform.tfstate` to Git does not solve this. It publishes secrets in the history, and Git has no lock to stop two simultaneous runs.

> **Exam trap.** `terraform.tfstate.backup` holds the state before the last change. It is not a history: for older versions, use a backend whose storage keeps versions.

<!-- section: state-locking | objectives: 6.1.2 -->
## State locking

A **lock** prevents two operations from writing the same state at the same time. Without it, two parallel applies could each write a snapshot that ignores the other's changes.

- Terraform takes the lock **automatically** for every operation that could write state, and releases it at the end. `plan` takes it too by default. Commands that only read the state, such as `terraform state list` and `terraform output`, work during a lock.
- If it cannot get the lock, it **stops** with "Error acquiring the state lock". The message gives the lock ID, the operation and who holds the lock.
- Not every backend supports locking. Check the page of the backend.

| Backend | Locking |
| --- | --- |
| `local` | Yes, through system APIs |
| `azurerm` | Yes, native to Azure Blob Storage |
| `gcs` | Yes |
| `s3` | **Opt-in**: `use_lockfile = true`. The default is `false` |
| `http` | Optional: only if a lock address is configured |

For `s3`, `use_lockfile` creates an object named after the state key, with the suffix `.tflock`. The credentials need permission to read, write and delete this object. The older method, a DynamoDB table named in `dynamodb_table`, is **deprecated**.

What to do when the state is locked:

| Situation | Response |
| --- | --- |
| A colleague is running an apply | Wait, or run with `-lock-timeout=5m` so that Terraform keeps trying |
| Your own run crashed and left its lock | `terraform force-unlock LOCK_ID`, after checking that nothing is running |
| You want to ignore the lock | `-lock=false` exists, but it brings back the risk of concurrent writes |

```bash
terraform apply -lock-timeout=5m
terraform force-unlock 6f1c2d84-0a37-4b1e-9c55-2f7f0d3a9b10
```

`force-unlock` asks for confirmation unless `-force` is given. It removes the lock and nothing else: the infrastructure does not change. It cannot release a local state file locked by another process.

> **Exam trap.** `force-unlock` is for a lock that was left behind, not for a run that takes too long. Unlocking a colleague's active run allows two writers at once.

<!-- section: remote-backends | objectives: 6.1.3 -->
## Setting up a remote backend

The `backend` block sits inside the `terraform` block. Its label is the backend type:

```text
terraform {
  backend "s3" {
    bucket       = "example-terraform-state"
    key          = "network/prod.tfstate"
    region       = "eu-west-1"
    use_lockfile = true
  }
}
```

Rules to know:

- **One** `backend` block per configuration, and never together with a `cloud` block.
- Only constant values: no `var.`, no `local.`, no data source attribute.
- Backend types are built into Terraform. They are not plugins, and no provider adds one.
- Create the storage first: the block designates a bucket, it does not manage it.
- Versioning of the bucket is strongly recommended for `s3`, to recover an earlier state after a mistake.
- Every change to the block requires `terraform init`. Until then, `plan` fails with "Backend initialization required".

**Partial configuration.** Since variables are forbidden, settings that vary by environment are left out of the block and given to `terraform init`:

```bash
terraform init -backend-config=prod.s3.tfbackend
terraform init -backend-config="key=network/prod.tfstate" -backend-config="region=eu-west-1"
```

If a required setting is missing, Terraform asks for it interactively. Values given on the command line override those in the block. If several `-backend-config` options set the same argument, the last one wins.

**Credentials.** Do not write them in the block or in `-backend-config`: Terraform copies the merged settings in plain text into `.terraform/`, and they can end up in plan files. Use environment variables or the usual credential file of the platform.

**Moving existing state.** When a first `backend` block is added, `terraform init` offers to copy the local state. When an existing block is changed or removed, plain `terraform init` stops with "Backend configuration changed" and expects one of these options:

| Goal | Command |
| --- | --- |
| Copy the current state to the new backend | `terraform init -migrate-state` |
| Same, answering yes to every question | `terraform init -force-copy` |
| Use the new settings and leave the old state where it is | `terraform init -reconfigure` |
| Return to local state | Delete the `backend` block, then `terraform init -migrate-state` |

Save a copy of the state before migrating. If the backend can't be reached at the end of an apply, Terraform writes the state to a local file, `errored.tfstate`: once the backend works again, run `terraform state push errored.tfstate`.

> **Exam trap.** `-reconfigure` does not copy anything. If the new location is empty, the next plan proposes to create everything again. To keep the state, choose `-migrate-state`.

**Reading the state of another configuration.** The `terraform_remote_state` data source reads the **root outputs** of another state, never its resources. The reader nevertheless needs access to the whole state, secrets included.

**CLI workspaces.** `terraform workspace new test` creates a second state for the same configuration and the same backend, and switches to it; `terraform.workspace` returns the current name. The `default` workspace cannot be deleted. For another one, run `terraform destroy` while it is selected, switch to a different workspace, then run `terraform workspace delete test`. All these workspaces share the backend and its access rights, so they are a poor way to separate production from tests when the permissions must differ.

<!-- section: drift | objectives: 6.2.1 -->
## Drift: when reality has changed

**Drift** is a change made outside Terraform: a setting edited in a console, a machine deleted by hand. An ordinary `terraform plan` first refreshes its view of the real objects in memory, then proposes to bring them back to the configuration.

First decide which side is right:

| The change made outside is... | What to do |
| --- | --- |
| Unwanted | `terraform apply`: Terraform restores what the code says |
| Wanted, and the attribute is in the code | Edit the configuration to match, then check that the plan is empty |
| Wanted, and only the state must record it | `terraform apply -refresh-only` |

```bash
terraform plan -refresh-only
terraform apply -refresh-only
```

The first command shows, under "Objects have changed outside of Terraform", the differences between the state and the real objects. The second writes them to the state after confirmation. Neither modifies the infrastructure or the `.tf` files.

`terraform refresh` is **deprecated**. It behaves like `terraform apply -refresh-only -auto-approve`: no review before the write. With wrong credentials, Terraform could conclude that everything has disappeared and empty the state.

> **Exam trap.** After `apply -refresh-only`, the state matches reality but the code may not. If the configuration still says `t3.small` and the machine is now `t3.large`, the next ordinary plan proposes to return to `t3.small`.

`-refresh=false` is a different option: it skips the refresh to go faster, and can therefore answer "No changes" despite drift. The two options cannot be combined.

<!-- section: moved-removed | objectives: 6.2.1 -->
## Renaming, moving and forgetting objects

To Terraform, an address **is** the identity of an object. Renaming `aws_instance.web` to `aws_instance.frontend` in the code, without anything else, plans one destruction and one creation. A `moved` block announces the new address:

```text
moved {
  from = aws_instance.web
  to   = aws_instance.frontend
}
```

The plan then says `aws_instance.web has moved to aws_instance.frontend`, with nothing to add or destroy. The same block covers other changes:

| Change | `from` | `to` |
| --- | --- | --- |
| Rename a resource | `aws_instance.web` | `aws_instance.frontend` |
| Start using `for_each` | `aws_instance.web` | `aws_instance.web["blue"]` |
| Put a resource in a module | `aws_instance.web` | `module.app.aws_instance.web` |
| Rename a module call | `module.app` | `module.site` |

Write the block in the module from which both addresses start: here, the root module.

When `count` is added to a resource, Terraform moves the object to index `0` by itself. With `for_each`, it cannot guess the key: without a `moved` block, the original object is destroyed. In a shared module, keep the `moved` blocks: a user who has not yet applied them would see a destruction.

To **stop managing** an object without deleting it, replace its `resource` block with a `removed` block:

```text
removed {
  from = aws_instance.legacy

  lifecycle {
    destroy = false
  }
}
```

> **Exam trap.** `destroy = false` makes all the difference. By default, a `removed` block **destroys** the object. The `from` address designates the whole resource: an instance key such as `[0]` is refused. Apply this change before you run `terraform destroy`: as long as the block has not been applied, the object is still in the state and `destroy` deletes it.

The equivalent commands act on the state immediately, without a plan:

| Command | Effect | Preferred today |
| --- | --- | --- |
| `terraform state mv SOURCE DESTINATION` | Changes the address; you edit the code yourself | `moved` block |
| `terraform state rm ADDRESS` | Forgets the object, which continues to exist | `removed` block with `destroy = false` |
| `terraform state pull` / `push` | Prints the state / overwrites it with a file | Recovery only |

`state mv` and `state rm` accept `-dry-run` and write a backup. The blocks have the advantage of going through code review and the plan, and of applying to every environment that uses the code.

After `state rm`, if the `resource` block is still in the code, the next plan proposes to **create** a new object. To manage the forgotten object again, import it.

<!-- section: key-points -->
## Key points

- Without a `backend` or `cloud` block, state is in `terraform.tfstate`, with the previous version in `terraform.tfstate.backup`.
- Locking is automatic where the backend supports it. For `s3`, enable it with `use_lockfile = true`; DynamoDB locking is deprecated.
- `terraform force-unlock LOCK_ID` only serves for a lock left behind; `-lock-timeout` waits for an active one.
- The `backend` block accepts no variable: use `-backend-config`, and keep credentials out of it.
- `-migrate-state` copies the state; `-reconfigure` ignores the old one.
- `apply` restores the configuration; `apply -refresh-only` accepts the real values in the state only.
- `moved` changes an address without recreating the object.
- `removed` destroys unless `destroy = false`; `terraform state rm` never destroys.
