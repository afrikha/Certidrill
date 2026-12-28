Variables bring values into a module, locals name intermediate results, outputs hand values back. Between them, types and expressions shape the data. The exam asks which value wins, which type fits, and what an expression returns.

<!-- section: variables | objectives: 4.2.1 -->
## Input variables

A `variable` block declares a parameter of the module, read as `var.<name>`.

```text
variable "instance_count" {
  type        = number
  description = "Number of web servers"
  default     = 2
  nullable    = false

  validation {
    condition     = var.instance_count >= 1
    error_message = "At least one web server is required."
  }
}
```

| Argument | Role |
| --- | --- |
| `type` | Type constraint. Without it, any value is accepted |
| `default` | Makes the variable optional. A literal value: no reference to another object |
| `description` | Documentation for the users of the module |
| `validation` | Rule with `condition` and `error_message` |
| `sensitive` | Hides the value in the output of the commands |
| `ephemeral` | Keeps the value out of the state and plan files (1.10 and later) |
| `nullable` | `true` by default: a caller may pass `null`, which replaces the default. With `false`, `null` gives the default value |

A variable without a `default` is required: if no source supplies it, `terraform plan` prompts for it, or fails with `-input=false`. Some names are reserved because they have a meaning in `module` blocks: `source`, `version`, `providers`, `count`, `for_each`, `lifecycle`, `depends_on`, `locals`.

<!-- section: precedence | objectives: 4.2.1 -->
## Which value wins

A root module variable can be set in several places. From the weakest to the strongest:

| Rank | Source | Loaded automatically? |
| --- | --- | --- |
| 1 | `default` in the block | Yes |
| 2 | Environment variable `TF_VAR_<name>` | Yes |
| 3 | `terraform.tfvars` | Yes |
| 4 | `terraform.tfvars.json` | Yes |
| 5 | `*.auto.tfvars` and `*.auto.tfvars.json`, in alphabetical order of file names | Yes |
| 6 | `-var` and `-var-file`, in the order of the command line | No, you name them |

The last value found wins. Example: `TF_VAR_region=eu-west-1`, `terraform.tfvars` contains `region = "eu-west-2"`, and the command is:

```bash
terraform apply -var-file=prod.tfvars -var 'region=eu-central-1'
```

The region is `eu-central-1`. If the two options are swapped and `prod.tfvars` sets `region`, the file wins, because it comes last. These options are valid for one run: the next command without them goes back to the other sources.

Two details: the alphabetical order compares characters, so `10-prod.auto.tfvars` is read before `9-team.auto.tfvars`, and the second one wins. In an environment variable, a list or a map is written as in the language: `TF_VAR_zones='["a", "b"]'`.

What happens with a name that no `variable` block declares depends on the source:

| Source of the undeclared name | Result |
| --- | --- |
| `TF_VAR_` environment variable | Ignored silently |
| `.tfvars` file | Warning |
| `-var` | Error |

> **Exam trap.** A file named `prod.tfvars` is **not** loaded automatically. Only `terraform.tfvars`, `terraform.tfvars.json` and names that end in `.auto.tfvars` or `.auto.tfvars.json` are.

> **Exam trap.** Environment variables lose against every file. `TF_VAR_region` is only stronger than the `default`.

A **child** module follows none of these rules: its variables receive values only from the arguments of the `module` block that calls it.

<!-- section: locals-outputs | objectives: 4.2.1 -->
## Local values and outputs

A `locals` block names expressions, read as `local.<name>`. A local can combine variables, resource attributes and other locals. It is visible only in its module, and nobody can set it from outside.

```text
locals {
  name_prefix = "${var.project}-${var.environment}"

  common_tags = {
    Project     = var.project
    Environment = var.environment
  }
}

output "bucket_arn" {
  description = "ARN of the log bucket"
  value       = aws_s3_bucket.logs.arn
}
```

| Need | Use |
| --- | --- |
| Let the user of the module choose a value | `variable` |
| Reuse a computed expression in several places | `locals` |
| Show a value after the apply, or give it to the calling module | `output` |

Outputs serve three purposes: the root module's outputs are displayed after `terraform apply`, a child module's outputs are the only values its parent can read (`module.<name>.<output>`), and other configurations can read root outputs through `terraform_remote_state`. Besides `value` and `description`, an output accepts `sensitive`, `ephemeral` (child modules only), `depends_on` and `precondition`.

For scripts, `terraform output -json` returns all the outputs and `terraform output -raw NAME` returns one string, number or boolean without quotation marks.

> **Exam tip.** The outputs of a child module aren't displayed by the CLI. To see one, declare an output in the root module that refers to it.

<!-- section: types | objectives: 4.2.2 -->
## Types

The primitive types are `string`, `number` and `bool`. Terraform converts between them when the meaning is clear: `15` becomes `"15"`, and `"true"` becomes `true`.

Complex types form two families:

| Type | Family | Contents | Access |
| --- | --- | --- | --- |
| `list(string)` | Collection | Ordered, duplicates allowed, one element type | By index: `var.zones[0]` |
| `set(string)` | Collection | No order, unique values, one element type | No index: iterate, or convert with `tolist` |
| `map(number)` | Collection | String keys, one value type | By key: `var.sizes["prod"]` |
| `object({...})` | Structural | Named attributes, each with its own type | `var.server.name` |
| `tuple([...])` | Structural | Fixed number of positions, each with its own type | By index |

**Collection = one type for all the elements. Structural = a type for each element.**

```text
variable "server" {
  type = object({
    name    = string
    size_gb = optional(number, 20)
    zone    = optional(string)
  })
}
```

With `{ name = "db" }`, `size_gb` is 20 and `zone` is `null`. Without `optional`, a missing attribute is an error. An attribute that the type doesn't declare is **discarded**, without an error.

Conversions to know:

- `["a", 1, true]` given to a `list(string)` becomes `["a", "1", "true"]`.
- A list converted to a set loses its order and its duplicates: `toset(["b", "a", "b"])` holds `"a"` and `"b"`.
- The literal `[ ]` produces a tuple and `{ }` an object; Terraform converts them to the type expected by the argument. This is why `var.names == []` is false even for an empty list: test `length(var.names) == 0`.
- `any` isn't a type but a request to infer one. The elements of a `list(any)` must still end up with a single type.

> **Exam trap.** "A name, a number of CPUs and a flag in the same value" needs an `object`. A `map` would force one type for all the values.

<!-- section: expressions | objectives: 4.2.3 -->
## Conditionals, for and splat

A **conditional** has the form `condition ? if_true : if_false`. Both results must have the same type, or types that Terraform can convert to a common one: `true ? 12 : "hello"` returns the string `"12"`. Combined with `null`, it leaves an argument unset: `kms_key_id = var.use_key ? var.key_id : null`.

A **`for` expression** transforms a collection. The brackets decide the result:

| Expression | Result |
| --- | --- |
| `[for s in ["ann", "bob"] : upper(s)]` | `["ANN", "BOB"]` |
| `{ for s in ["ann", "bob"] : s => length(s) }` | `{ ann = 3, bob = 3 }` |
| `[for s in ["ann", "bob"] : s if s != "bob"]` | `["ann"]` |
| `{ for k, v in { a = 1, b = 2 } : k => v * 2 }` | `{ a = 2, b = 4 }` |
| `{ for s in ["ann", "al", "bob"] : substr(s, 0, 1) => s... }` | `{ a = ["ann", "al"], b = ["bob"] }` |

With two symbols, the first is the key of a map or the index of a list. Without the `...` of the last line, two elements with the same key are an error.

A **splat** is a short form for lists: `aws_instance.web[*].id` equals `[for i in aws_instance.web : i.id]`. It works on lists, sets and tuples, so on resources with `count`. A resource with `for_each` is a map: use a `for` expression, or `values()` first. Applied to a single value, `[*]` gives a list of one element, and an empty one for `null`. In the other direction, `one()` turns a list of zero or one element into `null` or the element: `one(aws_instance.bastion[*].id)` suits a resource with `count = var.enabled ? 1 : 0`.

> **Exam trap.** `for` and `for_each` are different things: `for` computes a value, `for_each` creates instances of a block.

<!-- section: dynamic-blocks | objectives: 4.2.3 -->
## Dynamic blocks

A `for` expression can't write nested blocks. A `dynamic` block does: one nested block for each element.

```text
resource "aws_security_group" "web" {
  name = "web"

  dynamic "ingress" {
    for_each = var.open_ports
    content {
      from_port   = ingress.value
      to_port     = ingress.value
      protocol    = "tcp"
      cidr_blocks = ["10.0.0.0/8"]
    }
  }
}
```

- The label (`ingress`) is the type of the nested block, and also the name of the iterator: `ingress.key`, `ingress.value`. The `iterator` argument renames it.
- Unlike the `for_each` of a resource, this one accepts a list. An empty collection produces no block.
- It is accepted in `resource`, `data`, `provider` and `provisioner` blocks. It can't generate `lifecycle` or `provisioner` blocks.
- Use it sparingly: literal blocks are easier to read.

> **Exam trap.** Inside `content`, the value is `ingress.value`, not `each.value`. `each` belongs to the `for_each` of the resource.

<!-- section: functions | objectives: 4.2.3 -->
## Built-in functions

The language has built-in functions only: you can't write your own in a configuration. Providers can add some, called with `provider::<name>::<function>` after the provider has been declared in `required_providers`. `terraform console` evaluates any expression without changing anything.

| Call | Result |
| --- | --- |
| `length(["a", "b", "c"])` | `3` |
| `merge({ a = 1, b = 2 }, { b = 3 })` | `{ a = 1, b = 3 }`: the last map wins |
| `lookup({ a = 1 }, "z", 0)` | `0`, the default value |
| `element(["a", "b", "c"], 3)` | `"a"`: the index wraps around |
| `flatten([["a", "b"], ["c"]])` | `["a", "b", "c"]` |
| `coalesce("", "b")` | `"b"`: first value neither null nor empty |
| `contains(["dev", "prod"], "test")` | `false` |
| `join("-", ["app", "prod"])` | `"app-prod"` |
| `split(",", "a,b")` | `["a", "b"]` |
| `format("web-%02d", 7)` | `"web-07"` |
| `cidrsubnet("10.0.0.0/16", 8, 2)` | `"10.0.2.0/24"`: 8 bits added, subnet number 2 |
| `try({ a = 1 }.b, "none")` | `"none"`: first argument without an error |
| `can(tonumber("abc"))` | `false`: does the expression succeed? |

Two functions read files that must exist **before** the run: `file(path)` returns the text as it is, `templatefile(path, vars)` replaces the `${ }` sequences with the values given.

> **Exam tip.** `["a", "b", "c"][5]` is an error, `element` with the index 5 isn't: it starts again from the beginning. For a missing map key, `lookup` with a default avoids the error. But `lookup` and `try` do not replace a key whose value is `null`: use `coalesce` for that.

<!-- section: key-points -->
## Key points

- Precedence, weakest first: `default`, `TF_VAR_`, `terraform.tfvars`, `terraform.tfvars.json`, `*.auto.tfvars`, then `-var` and `-var-file` in command-line order.
- An undeclared name is ignored from the environment, a warning in a file, an error with `-var`.
- Variables are chosen by the caller, locals are computed inside the module, outputs are what the module gives back.
- `list`, `set` and `map` hold one type; `object` and `tuple` have a type for each element. `optional()` avoids an error on a missing attribute.
- `[for ...]` gives a sequence, `{for ... => ...}` a map-like object; `if` filters, `...` groups.
- Splat works with `count`, not with `for_each`. `dynamic` generates nested blocks.
- No user-defined functions in the language; `terraform console` tests an expression.
