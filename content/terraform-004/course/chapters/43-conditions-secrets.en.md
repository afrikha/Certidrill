Two questions run through this chapter. How does Terraform check an assumption, and does a failure stop the run? How does a secret pass through Terraform, and where does it leave a trace? Keep apart the pairs that look alike: precondition and postcondition, `sensitive` and `ephemeral`.

<!-- section: four-checks | objectives: 4.3.1 -->
## Four ways to check

All four have a `condition` that must be true and an `error_message`. They differ in place, moment and consequence.

| | Variable validation | Precondition | Postcondition | Check block |
| --- | --- | --- | --- | --- |
| Written in | `validation`, inside `variable` | `lifecycle` of a `resource`, `data` or `ephemeral` block; directly in an `output` | `lifecycle` of a `resource`, `data` or `ephemeral` block | `check`, at the top level |
| Verifies | An input value | An assumption, before Terraform acts on the object | A guarantee on the result | The whole system, from outside |
| Evaluated | First, before the changes are planned | During the plan, or during the apply if a value is still unknown | After the object is planned and applied, or the data source read | Last step of the plan and of the apply |
| **Failure** | **Error, stops** | **Error, stops** | **Error, stops what depends on the object** | **Warning, continues** |

Terraform evaluates each condition as early as the values allow. A condition on a value marked `(known after apply)` waits for the apply.

Choose from the need:

| Need | Answer |
| --- | --- |
| Accept only `dev`, `staging` or `prod` as an environment name | `validation` |
| Refuse to create the server if the image found has the wrong architecture | `precondition` on the server |
| Make sure that the network read by a data source has DNS support | `postcondition` on the data source |
| Report that the site doesn't answer, without blocking the deployment | `check` |
| Verify an output before it is exposed | `precondition` in the `output` |

> **Exam trap.** Only `check` lets the run continue. If the question says "warn", "report without blocking" or "monitor", the answer is `check`; if it says "prevent", it is one of the other three.

<!-- section: validation | objectives: 4.3.1 -->
## Variable validation

```text
variable "environment" {
  type = string

  validation {
    condition     = contains(["dev", "staging", "prod"], var.environment)
    error_message = "The environment must be dev, staging or prod."
  }
}

variable "instance_count" {
  type = number

  validation {
    condition     = var.environment != "prod" || var.instance_count >= 3
    error_message = "Production needs at least 3 instances."
  }
}
```

- A variable can have several `validation` blocks.
- Since version 1.9, a condition can refer to other objects of the module, as in the second variable. Before, it could mention only its own variable.
- `can()` turns an error into `false`, which suits format tests: `can(regex("^ami-", var.image_id))`.

The type constraint and the validation complete each other: the type refuses a text where a number is expected, the validation refuses a number out of range.

> **Exam tip.** `terraform validate` checks the configuration, not the values that you will give at plan time. A forbidden value passed with `-var` is refused by `terraform plan`. The same is true of a default value that breaks its own rule.

<!-- section: pre-postconditions | objectives: 4.3.1 -->
## Preconditions, postconditions and check blocks

```text
data "aws_ami" "app" {
  owners      = ["self"]
  most_recent = true

  lifecycle {
    postcondition {
      condition     = self.tags["Tested"] == "true"
      error_message = "The selected image has not been tested."
    }
  }
}

resource "aws_instance" "app" {
  ami           = data.aws_ami.app.id
  instance_type = "t3.micro"

  lifecycle {
    precondition {
      condition     = data.aws_ami.app.architecture == "x86_64"
      error_message = "The image must be built for x86_64."
    }
  }
}
```

In a postcondition, `self` represents the object itself, with its final attributes. A precondition can't use `self`: write the source of the value instead.

When a postcondition fails during the apply, **the object already exists**: it stays, it is recorded in the state, and Terraform doesn't undo it. The resources that depend on it aren't created. Observed on a small configuration where `b` depends on `a`:

```text
terraform_data.a: Creation complete after 0s [id=ee129665-482a-17fe-9c19-d200e108e62b]

Error: Resource postcondition failed
```

`terraform state list` then shows `a` and not `b`. If nothing is corrected, the next run stops during the plan with the same error.

A `check` block contains one or more `assert` blocks and, if needed, one or more data sources of its own, usable only inside the block:

```text
check "site_health" {
  data "http" "home" {
    url = "https://${var.site_name}/health"
  }

  assert {
    condition     = data.http.home.status_code == 200
    error_message = "The site does not answer with status 200."
  }
}
```

A failure prints `Warning: Check block assertion failed`, the apply completes and the exit code is 0. Even an error of the nested data source, such as an unreachable address, becomes a warning. To avoid this warning before the site exists, add `depends_on` with the address of the server to the nested `data` block. With health assessments enabled, HCP Terraform evaluates checks, preconditions and postconditions regularly between runs.

> **Exam trap.** A failed postcondition doesn't cancel the creation. It protects what comes **after** the object, not the object itself.

<!-- section: sensitive | objectives: 4.3.2 -->
## What sensitive does, and does not do

`sensitive = true` on a variable or an output replaces the value with `(sensitive value)` in the output of `plan` and `apply`. The mark spreads: any expression that uses the value becomes sensitive too. Providers also mark some attributes themselves, such as generated passwords.

It is a **display** protection, nothing more:

| Place | Value visible? |
| --- | --- |
| Output of `plan` and `apply` | No |
| `terraform output`, full list | No: `<sensitive>` |
| `terraform output NAME`, `-raw` or `-json` | **Yes** |
| State file | **Yes, in clear text** |
| Saved plan file | **Yes, in clear text** |

If a root output uses a sensitive value without being marked itself, Terraform stops with `Error: Output refers to sensitive values`. Add `sensitive = true` to the output. For a value that comes from neither a variable nor an output, the function `sensitive()` adds the mark, and `nonsensitive()` removes it.

Since the state contains secrets, protect it as a secret:

- never commit it to a Git repository, nor the `.tfvars` files that hold secrets;
- keep it in a remote backend with encryption at rest and restricted access;
- treat saved plans the same way.

> **Exam trap.** "The variable is marked `sensitive`, so the password isn't in the state" is false: the mark only acts on the display.

<!-- section: ephemeral | objectives: 4.3.2 -->
## Ephemeral values and write-only arguments

To leave no trace in the state or in the plan, the value must be **ephemeral**: available during the run, then forgotten.

| Mechanism | Since | What it is |
| --- | --- | --- |
| `ephemeral = true` on a `variable` or on a child module's `output` | 1.10 | A value that Terraform doesn't record |
| `ephemeral` block | 1.10 | A temporary object, opened then closed during the run: password, token, secret read from a vault |
| Write-only argument | 1.11 | An argument of a managed resource that the provider receives and Terraform doesn't record |

```text
ephemeral "random_password" "db" {
  length = 24
}

resource "aws_db_instance" "orders" {
  identifier          = "orders"
  engine              = "postgres"
  instance_class      = "db.t3.micro"
  allocated_storage   = 20
  username            = "app"
  skip_final_snapshot = true

  password_wo         = ephemeral.random_password.db.result
  password_wo_version = 1
}
```

The address starts with `ephemeral.`. An ephemeral value is accepted only where nothing is recorded:

- a write-only argument;
- a `provider` block, a provisioner or its connection;
- a `locals` block, which becomes ephemeral in turn;
- another ephemeral block, variable or child module output.

Elsewhere, Terraform refuses it. In an ordinary argument, the message is explicit:

```text
Error: Invalid use of ephemeral value

Ephemeral values are not valid for "input", because it is not a write-only
attribute and must be persisted to state.
```

It is also refused in `count`, and a root module output can't be ephemeral. An ephemeral variable isn't in a saved plan either: supply it again when you apply the file.

**Write-only arguments** usually end with `_wo` and come with a version argument, `_wo_version`. Terraform doesn't know the previous secret, so it can't see that it has changed. The version number is in the state: **increase it** to send the new value. Write-only arguments also accept ordinary values, but only an ephemeral source keeps the secret out of the files from end to end. The provider decides which arguments exist: check its documentation.

| | `sensitive` | `ephemeral` |
| --- | --- | --- |
| Hidden on screen | Yes | Not its purpose: add `sensitive` as well |
| In the state and saved plans | Yes | No |
| Usable in any argument | Yes | No, only in the contexts above |

> **Exam trap.** A new password was given to `password_wo`, and the plan shows no change: `password_wo_version` wasn't increased.

> **Exam tip.** A generated ephemeral password is lost after the run. If people or applications need it, write it to a secret manager during the same run, through a write-only argument.

<!-- section: vault | objectives: 4.3.3 -->
## Reading secrets from Vault

HashiCorp Vault stores secrets and can also generate them on demand. With the `vault` provider, the configuration contains the **path** of a secret, not the secret. Access is controlled and audited in Vault, and a rotation needs no change in the code.

```text
provider "vault" {
  address = "https://vault.example.com:8200"
}

ephemeral "vault_kv_secret_v2" "db" {
  mount = "secret"
  name  = "orders/database"
}

resource "aws_db_instance" "orders" {
  identifier          = "orders"
  engine              = "postgres"
  instance_class      = "db.t3.micro"
  allocated_storage   = 20
  username            = "app"
  skip_final_snapshot = true

  password_wo         = ephemeral.vault_kv_secret_v2.db.data["password"]
  password_wo_version = 1
}
```

**Authenticating to Vault.** Don't write the token in the configuration: the provider reads the environment variables `VAULT_ADDR` and `VAULT_TOKEN`, and supports other login methods. By default, it creates a child token with a short life, 20 minutes, for its own use. Dynamic credentials obtained with this token are revoked when it expires; for longer runs, increase `max_lease_ttl_seconds` in the `provider` block.

**Data source or ephemeral resource?** Both exist for the KV version 2 engine, under the same type name:

| | `data "vault_kv_secret_v2"` | `ephemeral "vault_kv_secret_v2"` |
| --- | --- | --- |
| Secret in the state | **Yes, in clear text** | No |
| Usable in | Any argument | Ephemeral contexts only |
| Terraform version | Any | 1.10 or later |

**Static or dynamic secrets?** A static secret, such as a password in the KV engine, stays valid until someone changes it. A **dynamic** secret is created at the time of the request and revoked at the end of its lease. The AWS secrets engine, for example, gives the run temporary cloud credentials, which then configure the `aws` provider:

```text
ephemeral "vault_aws_access_credentials" "deploy" {
  mount = "aws"
  role  = "deploy"
}

provider "aws" {
  region     = "eu-west-1"
  access_key = ephemeral.vault_aws_access_credentials.deploy.access_key
  secret_key = ephemeral.vault_aws_access_credentials.deploy.secret_key
}
```

- Nobody keeps a long-lived cloud key, and a stolen key soon stops working.
- The permissions are defined once, in the Vault role.
- The lease must be long enough for the run. If it ends before the apply does, the platform refuses the calls.

> **Exam trap.** Using Vault doesn't by itself keep secrets out of the state. A secret read with a **data source** is recorded there, like any other data. Only an ephemeral resource, combined with a provider block or a write-only argument, avoids it.

<!-- section: key-points -->
## Key points

- `validation`, `precondition` and `postcondition` stop the run with an error; `check` prints a warning and continues.
- A precondition tests an assumption before the action, a postcondition a guarantee after it, with `self`. What has been created isn't undone.
- `sensitive` hides a value on screen. It stays in clear text in the state and in saved plans.
- `ephemeral` (1.10) and write-only arguments (1.11) leave nothing in the state or the plan.
- An ephemeral value is accepted only in providers, provisioners, locals, write-only arguments and other ephemeral objects; never in a root output.
- Increase `_wo_version` to send a new write-only value.
- Vault supplies secrets at run time. Prefer its ephemeral resources to its data sources, and dynamic secrets to static ones.
