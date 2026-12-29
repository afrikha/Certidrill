Three commands change what exists: `terraform plan` computes the difference between the configuration and reality, `terraform apply` carries it out, `terraform destroy` removes what Terraform manages. Exam questions show a trimmed plan, a flag or an incident, and ask what Terraform will do next.

<!-- section: plan | objectives: 3.2.1 -->
## What a plan computes

`terraform plan` works in three steps:

1. It reads the current settings of the objects recorded in the state (the **refresh**).
2. It compares them with the configuration.
3. It proposes the actions that would make the real objects match the configuration.

It changes no infrastructure. Without `-out`, the result is a **speculative plan**: a preview, typical of a code review. If someone changes the platform before the apply, the final result can differ from it.

Each resource in the output carries a symbol:

| Symbol | Meaning |
| --- | --- |
| `+` | Create |
| `~` | Update in place: the object keeps its identity |
| `-` | Destroy |
| `-/+` | Replace: destroy first, then create (the default order) |
| `+/-` | Replace: create first, then destroy (`create_before_destroy` is set) |
| `<=` | Read a data source during the apply |

```text
  # random_pet.name must be replaced
-/+ resource "random_pet" "name" {
      ~ id        = "capital-oriole" -> (known after apply)
      ~ length    = 2 -> 3 # forces replacement
        # (1 unchanged attribute hidden)
    }

Plan: 1 to add, 0 to change, 1 to destroy.
```

The words to look for are `# forces replacement`: the provider can't change that argument on an existing object. A replacement counts as one addition **and** one destruction in the summary line. `(known after apply)` marks a value that will exist only once the action is done.

> **Exam trap.** A `~` in front of an argument only says that this argument changes. The symbol in front of the `resource` line decides whether the object is updated or replaced.

<!-- section: planning-modes | objectives: 3.2.1 -->
## Planning modes and options

A plan runs in one of three modes. The two alternative modes can't be combined.

| Mode | Flag | What the plan proposes |
| --- | --- | --- |
| Normal | none | Make the infrastructure match the configuration |
| Destroy | `-destroy` | Remove every managed object |
| Refresh-only | `-refresh-only` | Update only the state and the root module outputs after a change made outside Terraform; no object is touched |

Options then adjust the plan. The same modes and options work with `terraform apply` when no saved plan is given.

| Need | Option |
| --- | --- |
| Supply a value | `-var 'region=eu-west-1'` or `-var-file=prod.tfvars`, repeatable |
| Rebuild one damaged object although the configuration did not change | `-replace="aws_instance.web[0]"` |
| Work on one part of the configuration in an exceptional situation | `-target=aws_instance.web` |
| Skip the refresh to save time | `-refresh=false` |
| Never prompt for a missing variable | `-input=false` |
| Wait for a state lock instead of failing at once | `-lock-timeout=60s` |
| Change the number of concurrent operations (10 by default) | `-parallelism=5` |
| Tell a script whether something changes | `-detailed-exitcode` |

**Forced replacement.** `-replace` takes the address of a resource instance. It supersedes `terraform taint`, which is deprecated: `taint` writes a mark in the state immediately, so a colleague's next plan could include the replacement before anyone reviewed it. With `-replace`, the replacement appears in the plan first. The option works in normal mode only, not with `-destroy`.

**Targeting.** `-target` selects the named resource **and everything it depends on**, but not the resources that depend on it. Terraform prints a warning, because the result may not represent the whole configuration, and outputs may be out of date. It is meant for recovering from a mistake or a blocked situation. Run a complete plan afterwards. If a team needs targeting every day, splitting the configuration is the better answer.

**Skipping the refresh.** `-refresh=false` makes the plan faster but blind to changes made outside Terraform. If someone deleted an object by hand, the plan can answer "No changes". Combining it with `-refresh-only` is an error.

**Exit codes.** With `-detailed-exitcode`:

| Code | Meaning |
| --- | --- |
| 0 | Success, nothing to change |
| 1 | Error |
| 2 | Success, changes are present |

> **Exam trap.** Exit code 2 is not a failure. A pipeline that stops on any non-zero code would treat a normal plan with changes as an error.

> **Exam tip.** "Record in the state a change made by hand, without touching the infrastructure" means `terraform apply -refresh-only`. The older `terraform refresh` does the same without asking for approval, and is deprecated.

<!-- section: saved-plans | objectives: 3.2.1, 3.2.2 -->
## Saved plans

`-out` writes the plan to a file, which `terraform apply` can then execute exactly:

```bash
terraform plan -out=tfplan
terraform show tfplan
terraform show -json tfplan
terraform apply tfplan
```

- The file is in an opaque format: read it with `terraform show`, or with `terraform show -json` for a policy tool or a script.
- Don't give it a suffix that Terraform reads as configuration, such as `.tf`.
- It holds the configuration, the planned values and the input variables. Values hidden on screen are there **in clear text**: protect the file as a secret and keep it out of version control.

Applying a saved plan behaves differently from a plain apply:

| Question | `terraform apply` | `terraform apply tfplan` |
| --- | --- | --- |
| Which plan runs? | A new one, computed now | The saved one, exactly |
| Approval prompt? | Yes, unless `-auto-approve` | No: giving the file is the approval |
| Planning options (`-target`, `-replace`...)? | Taken into account | Can't alter the plan: the decisions are already in the file |
| Another value with `-var`? | Taken into account | Error: the variable can't change |

A saved plan can become **stale**. If another operation has changed the state since, Terraform refuses the file:

```text
Error: Saved plan is stale

The given plan file can no longer be applied because the state was changed by
another operation after the plan was created.
```

Compute a new plan. Changes made outside Terraform between the two commands aren't detected this way, but they can make an action fail. Keep one outstanding plan at a time and apply it promptly.

> **Exam trap.** `terraform apply tfplan` asks for no confirmation. The review takes place before the command, on the output of `terraform plan` or `terraform show`.

<!-- section: apply | objectives: 3.2.2 -->
## Applying changes

Without a file, `terraform apply` creates a plan, displays it and waits. Only the answer `yes` starts the execution. During the run, Terraform:

1. locks the state, if the backend supports locking;
2. creates the plan and asks for approval;
3. executes the actions, in parallel where resources are independent and in order where they depend on each other;
4. records the results in the state;
5. releases the lock, then prints the summary and the root module outputs.

The right command depends on who approves:

| Situation | Command |
| --- | --- |
| An engineer reviews and confirms in the terminal | `terraform apply` |
| A pipeline applies a plan that a person has reviewed | `terraform plan -out=tfplan -input=false`, then `terraform apply -input=false tfplan` |
| A pipeline deploys a disposable test environment without review | `terraform apply -input=false -auto-approve` |

`-input=false` alone isn't enough for the last case: it doesn't count as an approval, and a pipeline has nobody to answer `yes`, so the command fails.

If plan and apply run on two machines, the second needs the same working directory at the same path (including `.terraform`), the same operating system and architecture, and the same versions of Terraform and of the providers.

> **Exam tip.** `-auto-approve` removes the only human check. Prefer a saved plan when "the change that was reviewed must be the change that is applied".

<!-- section: partial-failure | objectives: 3.2.2 -->
## When an apply fails halfway

An apply is not a transaction. In this run, one resource is created and another one fails:

```text
terraform_data.one: Creation complete after 0s [id=07882654-e83d-2e18-a9e6-b9e24a038d16]
local_file.two: Creating...

Error: Create local file error

  with local_file.two,
  on main.tf line 4, in resource "local_file" "two":
   4: resource "local_file" "two" {
```

- The first resource **stays**, and it is recorded in the state.
- Terraform **does not roll back**. It saves what it did, releases the lock and exits with an error.
- After the cause is fixed, a new `terraform apply` compares again and proposes only what is missing.

It is the same on a cloud platform when a quota or a duplicate name stops the third resource out of three. The recovery is: fix the cause, plan again, apply again. There is no need to destroy everything, to edit the state or to import the objects already created. The saved plan can't be replayed: the state has changed, so it is stale.

One case leaves a mark: when a provisioner that runs at creation fails, Terraform **taints** the resource, because it can't know in what condition the object is. The next plan says `is tainted, so must be replaced`. If you have checked that the object works, `terraform untaint ADDRESS` removes the mark and the replacement disappears.

> **Exam trap.** "Terraform restores the previous infrastructure after an error" is false. To return to an earlier version, restore the earlier configuration and apply it.

<!-- section: destroy | objectives: 3.2.3 -->
## Destroying

`terraform destroy` is a convenience alias for `terraform apply -destroy`. It plans the removal of every object managed by the current configuration, displays the plan and asks for confirmation. It accepts most options of `apply`, including `-auto-approve` and `-target`, but not a saved plan file.

To preview, or to have the removal reviewed:

```bash
terraform plan -destroy
terraform plan -destroy -out=destroy.tfplan
terraform apply destroy.tfplan
```

Choose the method according to what must disappear:

| Goal | Method |
| --- | --- |
| Remove everything, for example a temporary environment | `terraform destroy` |
| Remove one resource for good | Delete its block from the configuration, then `terraform apply` |
| Remove one instance of several | Lower `count` or remove the key from `for_each`, then `terraform apply` |
| Remove one object exceptionally, keeping its block | `terraform destroy -target=ADDRESS`; the next normal apply creates it again |
| Stop managing an object but keep it running | A `removed` block with `destroy = false`, applied before any `terraform destroy` |

Deleting the block works because the object is still in the state but no longer in the configuration: the plan destroys it and gives the reason, `is not in configuration`. Commenting out the block has the same effect. One exception to prepare for: a provisioner with `when = destroy` doesn't run if its block has been deleted. Set `count = 0`, apply, then delete the block.

Terraform destroys in the **reverse order** of the dependencies: a virtual machine goes before the subnet it uses. For the same reason, a targeted destroy also takes the resources that **depend on** the target, the opposite direction from a targeted apply: preview it with `terraform plan -destroy -target=ADDRESS`. If a destruction stops on an error, correct the cause and run the command again: the plan contains only the objects that remain.

A resource with `prevent_destroy = true` in its `lifecycle` block makes any plan that would destroy it fail, `terraform destroy` included. The protection lives in the block: deleting the whole block also deletes the protection.

> **Exam trap.** `terraform destroy` touches only what is in the state. Objects created by hand in the same account, and never imported, stay in place. The configuration files are not deleted either.

<!-- section: key-points -->
## Key points

- A plan refreshes, compares and proposes; it never changes the infrastructure. `-/+` destroys before creating, `+/-` creates before destroying.
- `-refresh-only` updates the state and outputs only; `-destroy` proposes the removal of everything.
- `-replace` supersedes `terraform taint`; `-refresh-only` supersedes `terraform refresh`.
- `-target` includes what the resource depends on, prints a warning and is for exceptional use.
- `-detailed-exitcode`: 0 no change, 1 error, 2 changes.
- A saved plan runs without a prompt, can't be altered, becomes stale when the state changes, and contains sensitive values in clear text.
- A failed apply isn't rolled back: completed actions are in the state, and the next apply continues.
- `terraform destroy` equals `terraform apply -destroy`; removing a block and applying destroys only that resource.
