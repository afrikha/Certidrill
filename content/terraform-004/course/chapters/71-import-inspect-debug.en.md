Infrastructure rarely starts from an empty account. This chapter explains how to bring existing objects under Terraform's control, how to read what Terraform already tracks, and how to get detailed logs when a command fails for no visible reason.

<!-- section: import-block | objectives: 7.1.1 -->
## Importing with an import block

Importing records an existing object in the state, at a resource address. It creates nothing and changes nothing in the real infrastructure. Afterwards, Terraform manages the object completely, destruction included.

The recommended method is the `import` block, next to the resource that will describe the object:

```text
import {
  to = aws_instance.web
  id = "i-0a1b2c3d4e5f67890"
}

resource "aws_instance" "web" {
  ami           = "ami-0abc1234def567890"
  instance_type = "t3.small"
}
```

| Argument | Role |
| --- | --- |
| `to` | Required. Address of the destination, with a module path or an instance key if needed: `module.app.aws_instance.web["blue"]` |
| `id` | Identifier of the object, as a string. Its format depends on the resource type |
| `identity` | A set of attributes that identifies the object, for resource types that support it |
| `provider` | An aliased provider configuration, if the default is not the right one |
| `for_each` | Imports several objects with one block |

`id` and `identity` are alternatives: use one, never both. `id` can be an expression, as long as its value is known at plan time. The documentation of each resource type says which format it expects and whether the type can be imported at all. The block is accepted in the **root module** only; to import into a child module, put the module path in `to`.

The workflow uses the ordinary commands:

1. Write the `import` block and the `resource` block.
2. Run `terraform plan`. The summary has its own counter:

```text
Plan: 1 to import, 0 to add, 0 to change, 0 to destroy.
```

3. If the plan also shows changes, correct the configuration until it describes the real object.
4. Run `terraform apply`.

The block can then be deleted, or kept as a trace of the object's origin. It has no further effect once the object is in the state.

> **Exam trap.** Read the whole summary line. "1 to import, 1 to add, 1 to destroy" means that the imported object will be **replaced**, because an argument that cannot be changed in place differs from reality. Fix the code before applying.

<!-- section: generate-configuration | objectives: 7.1.1 -->
## Letting Terraform write the configuration

Without a matching `resource` block, the plan fails with "Configuration for import target does not exist". Terraform can write that block for you:

```bash
terraform plan -generate-config-out=generated.tf
```

- The file must be **new**. If it exists, Terraform refuses to write in it.
- Only resources that are the target of an `import` block and are not yet in the configuration are generated.
- The feature is **experimental**, and the result is a draft: every argument is written out, even those that are `null` or equal to their default. Some can contradict each other.
- Values are literal. References to other resources and variables are for you to restore.

Review the file, simplify it, run a new plan, then apply. The option belongs to `terraform plan`; the older `terraform import` command has no equivalent.

To import several similar objects, combine `for_each` in both blocks:

```text
locals {
  buckets = {
    logs   = "example-logs"
    assets = "example-assets"
  }
}

import {
  for_each = local.buckets
  to       = aws_s3_bucket.main[each.key]
  id       = each.value
}

resource "aws_s3_bucket" "main" {
  for_each = local.buckets
  bucket   = each.value
}
```

<!-- section: import-command | objectives: 7.1.1 -->
## Importing with the command

`terraform import` is the older way. It takes an address and an identifier:

```bash
terraform import aws_instance.web i-0a1b2c3d4e5f67890
terraform import 'aws_instance.web["blue"]' i-0a1b2c3d4e5f67890
```

| | `import` block | `terraform import` |
| --- | --- | --- |
| Preview before writing the state | Yes, in the plan | No, the state is modified at once |
| Several objects | Yes | One per command |
| Generates configuration | Yes, with `-generate-config-out` | No |
| `resource` block | Written by you or generated | Must be written **first** |
| Code review and automation | Yes, it is part of the code | Difficult |
| With HCP Terraform | Goes through the normal run | Runs on your machine, without the workspace's environment variables |

If the `resource` block is missing, the command stops with "does not exist in the configuration". An empty block is enough to import; complete it afterwards, until `terraform plan` shows no change.

If the address already holds an object, the command answers "Resource already managed by Terraform". The reverse is more dangerous: Terraform expects each real object to be bound to **one** address only. Importing the same machine at two addresses gives unpredictable behaviour.

> **Exam trap.** `terraform import` modifies the **state**, never the `.tf` files. An answer that says it writes the configuration is wrong. The command also does not discover resources: you provide each identifier.

<!-- section: inspect-state | objectives: 7.1.2 -->
## Reading what Terraform tracks

Four commands read the state without changing it. They differ in what they show:

| Question | Command |
| --- | --- |
| Which objects does Terraform manage here? | `terraform state list` |
| What are the attributes of this object? | `terraform state show ADDRESS` |
| What does the whole state contain, or this saved plan? | `terraform show` or `terraform show PLANFILE` |
| What are the values of the outputs? | `terraform output` |

**`terraform state list`** prints addresses only, one per line. An address limits the list to a resource or a module, and `-id` finds the address of a known identifier:

```bash
terraform state list
terraform state list module.app
terraform state list -id=i-0a1b2c3d4e5f67890
```

```text
aws_instance.web[0]
aws_instance.web[1]
module.app.aws_security_group.main
```

**`terraform state show`** needs the address of **one instance**. With `count`, `aws_instance.web` is refused ("No instance found for the given address"), while `aws_instance.web[0]` is accepted. In a Linux shell, put an address with a text key between single quotes: `'aws_instance.web["blue"]'`. Its output is meant for people; it has no `-json` option.

**`terraform show`** without an argument displays the whole state, outputs included. With the path of a saved plan, it displays that plan in readable form. For a script, add `-json`:

```bash
terraform plan -out=release.tfplan
terraform show release.tfplan
terraform show -json release.tfplan
```

**`terraform output`** reads the outputs of the **root module** from the state:

| Command | Result |
| --- | --- |
| `terraform output` | All outputs. Sensitive ones appear as `<sensitive>` |
| `terraform output web_url` | One value, in quotes if it is a string: `"https://web.example.com"` |
| `terraform output -raw web_url` | The value alone, without quotes, for a shell script. Strings, numbers and booleans only |
| `terraform output -json` | All outputs with their type, for a tool such as `jq` |

An output just added to the code is not found until the next `terraform apply`, because the command reads the state, not the configuration.

> **Exam trap.** `sensitive = true` hides less than it seems. `terraform output db_password`, `-raw`, `-json` and `terraform show -json` all print the value **in plain text**. The general list hides it. `terraform show` hides the attributes that Terraform or the provider marks as sensitive, but a copy of the value in another attribute can appear in plain text.

Two confusions to avoid: `terraform state list` shows what is in the **state**, so a resource that is written but not yet applied is absent. And none of these commands questions the provider: to compare with reality, use `terraform plan` or `terraform plan -refresh-only`.

<!-- section: logging | objectives: 7.1.3 -->
## Turning on detailed logs

When the error message is not enough, environment variables turn on Terraform's logs. No option of `plan` or `apply` does it.

| Variable | Effect |
| --- | --- |
| `TF_LOG` | Turns on logs for Terraform and the providers, at the chosen level |
| `TF_LOG_CORE` | Terraform itself only |
| `TF_LOG_PROVIDER` | Provider plugins only |
| `TF_LOG_PATH` | Writes the logs to a file, instead of the terminal |

The levels, from the most to the least detailed:

```text
TRACE > DEBUG > INFO > WARN > ERROR
```

`TF_LOG=JSON` gives the same detail as `TRACE`, in JSON; its format may change between versions. A value that is not recognized, such as `verbose`, also gives `TRACE`. To stop, unset the variable or give it the value `off`.

```bash
export TF_LOG=DEBUG
export TF_LOG_PATH=terraform.log
terraform plan
unset TF_LOG TF_LOG_PATH
```

What to remember about the destination:

- By default, logs go to the **standard error** stream, mixed with the ordinary messages on screen.
- `TF_LOG_PATH` alone logs **nothing**: at most, an empty file appears. It says where to write, not whether to write: `TF_LOG`, `TF_LOG_CORE` or `TF_LOG_PROVIDER` must also be set.
- Terraform **appends** to the file. Two successive runs end up in the same file.

On Windows, the variable is set with `$env:TF_LOG = "DEBUG"` in PowerShell. In HCP Terraform, `TF_LOG` is added to the workspace as an environment variable.

> **Exam trap.** `TRACE` is the most detailed level, not `DEBUG`. For a bug report, `TRACE` is the level to use. Read the file before sharing it: logs can contain sensitive values.

<!-- section: troubleshooting | objectives: 7.1.2, 7.1.3 -->
## A method for troubleshooting

Go from the simplest cause to the least likely:

| Symptom | Likely origin | First step |
| --- | --- | --- |
| Error with a file name and a line number | Configuration | `terraform fmt`, then `terraform validate` |
| "Backend initialization required" or "Required plugins are not installed" | Working directory | `terraform init` |
| The plan wants to recreate an object that exists | State or address | `terraform state list`, then `moved` or `import` |
| The plan reports a change that nobody made in the code | Drift | `terraform plan -refresh-only` |
| Refused access or an error returned by the platform's API | Credentials or provider | `TF_LOG_PROVIDER=DEBUG` |
| Crash or incomprehensible behaviour | Terraform itself | `TF_LOG_CORE=TRACE`, then a bug report |

Logs come last: most problems are visible in the message or in the plan. The split between core and provider also tells you where to report the bug: a provider has its own repository.

<!-- section: key-points -->
## Key points

- Import binds an existing object to an address in the state. It changes neither the object nor, by itself, the `.tf` files.
- An `import` block goes through `plan` and `apply`; it takes `to`, and either `id` or `identity`.
- `terraform plan -generate-config-out=FILE` writes the missing `resource` blocks to a new file, to be reviewed.
- `terraform import ADDRESS ID` handles one object, acts immediately and requires a `resource` block.
- `state list` gives addresses, `state show` the attributes of one instance, `show` the whole state or a saved plan, `output` the root outputs.
- `output NAME`, `-raw`, `-json` and `show -json` reveal sensitive values.
- `TF_LOG` turns on logs, from `TRACE` to `ERROR`; `TF_LOG_PATH` works only together with it, or with one of the two variables below.
- `TF_LOG_CORE` and `TF_LOG_PROVIDER` separate Terraform's logs from those of the plugins.
