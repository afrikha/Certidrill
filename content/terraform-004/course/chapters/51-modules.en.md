A module is a directory of Terraform files used as one unit. The directory where you run Terraform is the **root module**; a module that it calls is a **child module**, and a child can call its own children. Exam questions ask where a module can come from, how a value gets in or out of it, and which version Terraform installs.

<!-- section: module-sources | objectives: 5.1.1 -->
## Where a module comes from

The required `source` argument says where the code is. Its form decides how Terraform fetches the module, and whether `version` is allowed.

| Source | Example | `version` allowed |
| --- | --- | --- |
| Local path | `./modules/network` or `../network` | No |
| Public registry | `example-org/network/aws` | Yes |
| Private registry in HCP Terraform | `app.terraform.io/example-org/network/aws` | Yes |
| Private registry in Terraform Enterprise | `terraform.example.com/example-org/network/aws` | Yes |
| GitHub | `github.com/example-org/network` | No, use `ref` |
| Any Git server | `git::https://git.example.com/network.git?ref=v1.2.0` | No, use `ref` |
| Archive over HTTPS | `https://files.example.com/network.zip` | No |
| Archive in an S3 or Cloud Storage bucket | `s3::https://...` or `gcs::https://...` | No |

How to recognize each one:

- A **local path** starts with `./` or `../`. With `source = "modules/network"`, `terraform init` stops with "Invalid module source address". Absolute paths work but are discouraged, because they tie the code to one machine.
- A **public registry** address has three parts: `<NAMESPACE>/<NAME>/<PROVIDER>`. A **private registry** address adds the hostname in front, so it has four.
- `git::` announces a Git repository on any server, over HTTPS or SSH. Terraform runs `git clone`, so it uses the Git credentials already configured on the machine. For GitHub over SSH, write `git@github.com:example-org/network.git`.
- A **double slash** selects a subdirectory inside a repository or an archive. Query parameters come after it:

```text
module "vpc" {
  source = "git::https://git.example.com/network.git//modules/vpc?ref=v1.2.0"
}
```

`source` must be a **literal string**. Neither `var.module_source` nor an interpolation such as `"./modules/${var.env}"` is accepted: `terraform init` answers "Variables not allowed".

An HTTPS address that doesn't end with an archive extension needs a parameter: `https://files.example.com/network?archive=zip`.

> **Exam trap.** Count the parts of the address. Three parts without a hostname means the public registry; four parts with a hostname means a private registry; a leading dot means a local directory.

<!-- section: registry-and-structure | objectives: 5.1.1 -->
## Registries and the standard layout

The public Terraform Registry hosts modules that anyone can read. A private registry, in HCP Terraform or Terraform Enterprise, is reserved for the members of an organization. In both, modules have versions and can be searched.

Rules for publishing on the public registry:

| Requirement | Detail |
| --- | --- |
| Repository | Public, on GitHub |
| Repository name | `terraform-<PROVIDER>-<NAME>`, for example `terraform-aws-network` |
| Versions | Git tags that are semantic versions, with or without a leading `v`: `v1.0.4`, `0.9.2` |
| Layout | The standard module structure |

A new release is a new tag: once it is pushed, the registry picks it up. A tag such as `latest` is ignored because it is not a version number.

The standard layout is a convention, not a condition for a module to work:

```text
terraform-aws-network/
├── README.md
├── main.tf
├── variables.tf
├── outputs.tf
├── modules/
│   └── subnets/
└── examples/
    └── basic/
```

These file names have no special effect: Terraform reads every `.tf` file of the directory. `modules/` holds nested modules, and `examples/` shows how to call the module.

<!-- section: calling-modules | objectives: 5.1.2 -->
## Calling and combining modules

A `module` block gives the call a local name, the source, and the inputs. Apart from a few reserved arguments, each argument is the value of a `variable` declared by the child.

```text
module "network" {
  source  = "app.terraform.io/example-org/network/aws"
  version = "~> 2.1"

  cidr_block   = "10.20.0.0/16"
  subnet_count = 3
}

module "web" {
  source = "./modules/web"

  subnet_ids = module.network.subnet_ids
}
```

What this example shows:

- An input without a `default` in the child is **required**: leaving it out of the block gives "Missing required argument". An input with a `default` is optional.
- `module.network.subnet_ids` reads the output `subnet_ids` of the child, in the form `module.<NAME>.<OUTPUT>`.
- Using that output as an input of `web` creates an **implicit dependency**: Terraform creates the subnets before the resources that need them. `depends_on` is not needed here.

The block also accepts these meta-arguments:

| Meta-argument | Effect | Reference to an output |
| --- | --- | --- |
| `count` | Several nearly identical instances | `module.web[0].url` |
| `for_each` | One instance per map key, or per string of a set | `module.web["prod"].url` |
| `providers` | Hands chosen provider configurations to the child | Unchanged |
| `depends_on` | Makes the whole module wait for the listed objects | Unchanged |

`count` and `for_each` exclude each other. A `lifecycle` block is refused in a `module` block: write it on the resources inside.

The label and the instance key are part of every address: `module.web["prod"].aws_instance.main`. Changing the label without a `moved` block replaces all the objects of the module.

Inside a module, read a file shipped with it through `path.module`, as in `file("${path.module}/welcome.txt")`: a simple relative path starts from the directory where Terraform runs.

**Composition.** Prefer a flat tree: the root calls small modules and connects them, instead of nesting modules several levels deep. A module that needs a network receives its ID as an input rather than creating the network. The caller then decides whether that ID comes from a resource, another module or a data source.

**Installation.** After adding a module, or changing its `source` or `version`, run `terraform init`. `terraform get` downloads modules only, without handling the backend or the providers. Remote modules land in `.terraform/modules`, which is not committed.

> **Exam trap.** Editing the files of a **local** module does not require a new `terraform init`: Terraform reads them where they are. Adding the `module` block did require one.

<!-- section: module-scope | objectives: 5.2.1 -->
## What a module can see

Each module is a closed box. Its variables, locals, resources and data sources are visible only inside it. Values cross the boundary in two ways: **in** through input variables, **out** through outputs.

| Need | What to write |
| --- | --- |
| The child needs a value from the parent | A `variable` in the child, and an argument in the `module` block |
| The parent needs a value from the child | An `output` in the child, then `module.<NAME>.<OUTPUT>` |
| Two sibling modules share a value | An output of the first, passed by the parent as an input of the second |
| The user must see a child's value after `apply` | An `output` in the root module that repeats the child's output |

The return path, from the child to the terminal:

```text
# modules/web/outputs.tf
output "url" {
  value = "https://${aws_lb.main.dns_name}"
}

# outputs.tf in the root module
output "web_url" {
  value = module.web.url
}
```

Consequences that questions exploit:

- `var.region` declared in the root module does **not** exist in the child. The child declares its own `region`, and the parent passes `region = var.region`. The identical names are a coincidence, not a link.
- `module.web.aws_lb.main.dns_name` is not a valid expression. `module.web.aws_lb.main` is an address for commands such as `terraform state show`. In code, the parent sees **outputs only**.
- `terraform.tfvars`, `-var` and `TF_VAR_` variables set the variables of the **root** module. They reach a child only if the root passes them on.
- `terraform output` lists the outputs of the root module only.

**Providers are the exception.** A child inherits the default provider configurations of its parent without any argument. An aliased configuration is never inherited: pass it explicitly.

```text
provider "aws" {
  region = "eu-west-1"
}

provider "aws" {
  alias  = "paris"
  region = "eu-west-3"
}

module "backup" {
  source = "./modules/backup"

  providers = {
    aws = aws.paris
  }
}
```

Here `aws` inside the child means the Paris configuration. A child that needs two configurations of the same provider lists the names it expects in `configuration_aliases`, in its `required_providers` block. Each module declares its own `required_providers`; the `provider` blocks themselves belong in the root module. A module that contains its own provider configuration cannot be called with `count`, `for_each` or `depends_on`.

> **Exam trap.** "Unsupported attribute" on `module.db.password` means that the child has no output with that name. The resource may well exist: add the output in the child.

<!-- section: module-versions | objectives: 5.1.3 -->
## Choosing and upgrading a version

For a **registry** module, `version` takes a constraint with the same operators as for providers:

| Constraint | Accepts | Rejects |
| --- | --- | --- |
| `"2.1.4"` or `"= 2.1.4"` | 2.1.4 only | Everything else |
| `"~> 2.1.4"` | 2.1.5, 2.1.20 | 2.2.0 |
| `"~> 2.1"` | 2.2.0, 2.9.3 | 3.0.0 |
| `">= 2.1.0, < 3.0.0"` | 2.1.0 to the last 2.x | 3.0.0 |
| No `version` | The latest release | Nothing |

With `~>`, only the **rightmost** number written may increase. Range operators never select a pre-release such as `2.2.0-beta`; it has to be named exactly.

For a module from **Git** or from a local path, `version` is an error: Terraform then expects a registry address. Pin a Git module with `ref`, which accepts a tag, a branch or a commit:

```text
module "network" {
  source = "git::https://git.example.com/network.git?ref=v1.2.0"
}
```

Without `ref`, Terraform takes the default branch, whose content changes over time. A release tag or a commit gives a stable result; a branch does not. To fetch the new commits of a branch already installed, run `terraform init -upgrade`.

**What Terraform does with a registry module already installed:**

| Situation | Result |
| --- | --- |
| Installed version satisfies the constraint, plain `terraform init` | Kept, even if a newer one is allowed |
| Same case, `terraform init -upgrade` | Newest version that the constraint allows |
| Constraint changed and the installed version no longer fits | Commands fail until `terraform init` installs a matching version |
| Fresh clone with no `.terraform` directory | Newest version that the constraint allows |

> **Exam trap.** `.terraform.lock.hcl` records **providers only**, never modules. Two colleagues with `version = "~> 2.1"` can therefore run different module versions. To give everyone the same one, write an exact version.

To update modules without touching the provider versions, use `terraform get -update`.

A sound habit is to pin third-party modules exactly and to use a range for internal modules that follow semantic versioning. A reusable module, for its part, states only the minimum Terraform and provider versions it needs, and leaves upper bounds to the root module.

<!-- section: key-points -->
## Key points

- `source` is required and literal. `./` or `../` for a local module, three parts for the public registry, a hostname in front for a private one, `git::` for any Git server.
- `//` selects a subdirectory, and `?ref=` pins a Git tag, branch or commit.
- `version` works with registry modules only.
- Inputs go in as arguments of the `module` block; values come out through outputs, read as `module.<NAME>.<OUTPUT>`.
- A child does not see the parent's variables, and the parent does not see the child's resources.
- To display a child's value, repeat it in an output of the root module.
- Default provider configurations are inherited; aliased ones go through `providers`.
- Run `terraform init` after adding a module or changing `source` or `version`; add `-upgrade` to move to a newer allowed version.
- The lock file does not cover modules: only an exact constraint fixes the version of a registry module.
