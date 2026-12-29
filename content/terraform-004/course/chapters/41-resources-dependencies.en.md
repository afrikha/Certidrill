A Terraform configuration is a set of blocks that refer to each other. This chapter covers the two blocks that represent infrastructure, the addresses used to reach their attributes, and the way references decide in which order Terraform works.

<!-- section: resource-data | objectives: 4.1.1 -->
## Managed resources and data sources

A `resource` block describes an object that Terraform **owns**: it creates it, updates it and destroys it. A `data` block **reads** something that exists elsewhere, and never modifies it.

```text
data "aws_vpc" "shared" {
  tags = {
    Name = "shared-network"
  }
}

resource "aws_subnet" "app" {
  vpc_id     = data.aws_vpc.shared.id
  cidr_block = "10.20.1.0/24"
}
```

Both blocks have two labels: the **type**, defined by the provider, and the **local name**, chosen by you. The pair must be unique in the module. The local name exists only in Terraform: it isn't the name of the object on the platform.

| Question | `resource` | `data` |
| --- | --- | --- |
| What does Terraform do? | Create, update, destroy | Read only |
| Address | `aws_subnet.app` | `data.aws_vpc.shared` |
| Recorded in the state? | Yes | Yes, the values read |
| Removing the block | Destroys the object at the next apply | Destroys nothing |
| `lifecycle` arguments | All those of this chapter | `precondition` and `postcondition` only |

Choose from the need:

| Need | Block |
| --- | --- |
| Create a database for the application | `resource` |
| Use a network that another team manages | `data` |
| Find the most recent machine image that matches a filter | `data` |
| Read the root outputs of another configuration's state | `data "terraform_remote_state"` |
| Bring an existing object under Terraform's management | `resource`, with an `import` block |
| Get a short-lived password that must not be stored | `ephemeral` (chapter on sensitive data) |

Some data sources contact no remote platform. `aws_iam_policy_document`, for example, only renders a JSON policy.

> **Exam trap.** A data source does not adopt the object it reads. "Terraform must now manage this existing bucket" calls for an import, not for a `data` block.

<!-- section: data-timing | objectives: 4.1.1 -->
## When a data source is read

Terraform reads data sources during the plan if it can. It postpones the read to the apply in these cases:

- an argument of the block depends on a value that isn't known yet, such as the identifier of a resource to create;
- the block depends directly on a managed resource that has changes in the current plan (`depends_on` counts);
- its custom conditions depend on such a resource.

A postponed read appears in the plan with the symbol `<=` and its reason:

```text
  # data.local_file.x will be read during apply
  # (depends on a resource or a module with changes pending)
 <= data "local_file" "x" {
      + content              = (known after apply)
```

Everything that uses these attributes is uncertain too, which makes the plan less precise.

> **Exam tip.** When a data source that nobody edited suddenly shows `(known after apply)`, look for a `depends_on` or a reference to a resource that is being modified.

<!-- section: references | objectives: 4.1.2 -->
## Addresses and references

An expression reaches a value through its address:

| Object | Expression |
| --- | --- |
| Attribute of a managed resource | `aws_subnet.app.id` |
| Attribute of a data source | `data.aws_vpc.shared.cidr_block` |
| Input variable | `var.region` |
| Local value | `local.common_tags` |
| Output of a child module | `module.network.subnet_id` |
| Directory of the current module, of the root module | `path.module`, `path.root` |
| Selected CLI workspace | `terraform.workspace` |

A resource exposes the arguments that you set and the attributes that the provider computes, such as `id`. The provider's documentation in the registry lists both.

References are written without quotation marks when they stand alone, and with `${ }` inside a string:

```text
resource "aws_instance" "web" {
  ami           = data.aws_ami.linux.id
  instance_type = var.instance_type
  subnet_id     = aws_subnet.app.id

  tags = {
    Name = "web-${var.environment}"
  }
}
```

> **Exam trap.** The prefix `var.`, `local.`, `module.` or `data.` is mandatory. An address without a prefix, such as `network.id`, is read as a managed resource of type `network`. Note also `local.` in the singular, although the block is named `locals`.

<!-- section: instances | objectives: 4.1.2 -->
## Several instances: count and for_each

Two meta-arguments create several instances from one block. They can't be used together in the same block.

```text
resource "aws_instance" "worker" {
  count         = 3
  ami           = var.ami_id
  instance_type = "t3.micro"

  tags = {
    Name = "worker-${count.index}"
  }
}

resource "aws_s3_bucket" "team" {
  for_each = toset(["billing", "stock"])
  bucket   = "acme-${each.key}"
}
```

| | `count` | `for_each` |
| --- | --- | --- |
| Accepts | A whole number | A map, or a set of strings |
| Inside the block | `count.index`, from 0 | `each.key` and `each.value` (identical for a set) |
| One instance | `aws_instance.worker[0]` | `aws_s3_bucket.team["billing"]` |
| The whole resource is seen as | A list | A map |
| All identifiers | `aws_instance.worker[*].id` | `[for b in aws_s3_bucket.team : b.id]` or `values(aws_s3_bucket.team)[*].id` |
| Suited to | Near-identical copies, or an on/off switch: `count = var.enabled ? 1 : 0` | Instances with their own name or settings |

**A list isn't accepted by `for_each`**: convert it with `toset()`, which removes duplicates and forgets the order.

**The number of instances must be known at plan time.** Neither `count` nor the keys of `for_each` can come from an attribute that exists only after the apply, such as a generated identifier. The values of a `for_each` map may be unknown; its keys may not. Sensitive values are refused in `for_each`, because the keys are displayed as instance addresses.

**Removing an element** shows the difference. Take `count = length(var.names)` with `["a", "b", "c"]`, then remove `"b"`:

| | With `count` | With `for_each` |
| --- | --- | --- |
| Before | `[0]` a, `[1]` b, `[2]` c | `["a"]`, `["b"]`, `["c"]` |
| After | `[0]` a, `[1]` **c** | `["a"]`, `["c"]` |
| Plan | `[1]` is changed or replaced, `[2]` is destroyed | Only `["b"]` is destroyed |

With `count`, identity is a position: everything after the removed element shifts. With `for_each`, identity is the key.

> **Exam trap.** As soon as a block has `count`, even `count = 1`, its address needs an index: `aws_instance.worker[0].id`. The expression `aws_instance.worker.id` fails with `Missing resource instance key`.

<!-- section: dependencies | objectives: 4.1.3 -->
## Implicit and explicit dependencies

Terraform builds a **dependency graph** from the references. In the first example, `aws_subnet.app` uses `data.aws_vpc.shared.id`: the network is read first. This is an **implicit dependency**, and it needs no other declaration.

- Resources with no link between them are handled in parallel, 10 operations at a time by default.
- The order of the blocks in a file, and the names of the files, have no effect.
- Destruction follows the reverse order.
- Two resources that refer to each other form a **cycle**, which Terraform refuses (`Error: Cycle`). The usual remedy is to move one of the links to a separate resource, for example security group rules declared outside the two groups.

`depends_on` declares an **explicit dependency**, for a link that no expression shows. Typical case: an application started on a virtual machine needs permissions granted by a policy, but the virtual machine block never mentions the policy.

```text
resource "aws_instance" "app" {
  ami                  = var.ami_id
  instance_type        = "t3.micro"
  iam_instance_profile = aws_iam_instance_profile.app.name

  # The application reads the bucket as soon as it starts.
  depends_on = [aws_iam_role_policy.read_bucket]
}
```

- The value is a list of references to resources or child modules of the same module. Name the whole object, never one of its attributes: `depends_on = [aws_iam_role_policy.read_bucket.id]` is refused.
- It is accepted in `resource`, `data`, `ephemeral`, `module` and `output` blocks, and in the data source nested in a `check` block.
- On a `module` block, it applies to all the resources and data sources of the module.
- It has a price: Terraform no longer knows which value matters, so more attributes become `(known after apply)` and more objects may be replaced than necessary. A reference is always preferable; `depends_on` is the last resort.

> **Exam trap.** Adding `depends_on` next to a reference to the same resource is redundant. If a question shows `subnet_id = aws_subnet.app.id` and asks what to add so that the subnet is created first, the answer is: nothing.

<!-- section: lifecycle | objectives: 4.1.3 -->
## The lifecycle block

The nested `lifecycle` block changes the way Terraform handles one resource. Its settings shape the graph itself, so they accept no computed value: `prevent_destroy = var.protect` fails with `Variables not allowed`.

| Argument | Effect | Typical need |
| --- | --- | --- |
| `create_before_destroy = true` | The replacement is created before the old object is destroyed | Limit the interruption during a replacement |
| `prevent_destroy = true` | Any plan that would destroy the object ends in an error | Protect a production database |
| `ignore_changes = [tags]` | Differences on these attributes are ignored for updates | Another tool modifies the attribute |
| `replace_triggered_by = [...]` | The object is replaced when a referenced resource or attribute changes | Rebuild a machine at each release |
| `precondition`, `postcondition` | Custom checks | See the chapter on conditions |

```text
resource "aws_instance" "web" {
  ami           = var.ami_id
  instance_type = var.instance_type

  lifecycle {
    create_before_destroy = true
    ignore_changes        = [tags["LastScan"]]
    replace_triggered_by  = [terraform_data.release]
  }
}

resource "terraform_data" "release" {
  input = var.release
}
```

The details that decide an answer:

- **`create_before_destroy`** makes both objects coexist for a moment. If the platform requires a unique name, the creation fails unless the name changes, for example with a random suffix. The setting extends to the resources that this one depends on. It also prevents destroy-time provisioners from running.
- **`prevent_destroy`** blocks replacement as well as destruction, since a replacement destroys the old object. It protects nothing once the resource block itself has been deleted, and it has no effect on a deletion made outside Terraform.
- **`ignore_changes`** still uses the configured value at **creation**; only updates ignore it. A replacement is also a creation, so the new object takes the value written in the code. The keyword `all` ignores every attribute: Terraform then creates and destroys the object but never updates it.
- **`replace_triggered_by`** accepts only managed resources, their instances or their attributes. To react to a variable or a local value, store it in a `terraform_data` resource, as above. That resource type is built in: no provider has to be installed.

> **Exam tip.** Match the wording: "avoid downtime during replacement" is `create_before_destroy`; "refuse to delete" is `prevent_destroy`; "an autoscaler changes the value and Terraform keeps reverting it" is `ignore_changes`.

> **Exam trap.** `create_before_destroy` does not cause a replacement. It only reverses the order when a replacement is already needed.

<!-- section: key-points -->
## Key points

- `resource` manages an object through its whole life; `data` only reads. A data source never brings an object under management.
- A data source is read at plan time, unless it depends on something unknown or on a resource with pending changes.
- `count` gives addresses `[0]`, `[1]`...; `for_each` gives `["key"]` and accepts a map or a set of strings, never a list.
- With `count`, removing a middle element shifts the following ones; with `for_each`, only its key disappears.
- References create implicit dependencies; `depends_on` is for links that no expression shows, and makes plans more conservative.
- File order never decides execution order. Independent resources run in parallel; destruction reverses the order.
- `lifecycle` accepts no variable: `create_before_destroy`, `prevent_destroy`, `ignore_changes`, `replace_triggered_by`, plus conditions.
