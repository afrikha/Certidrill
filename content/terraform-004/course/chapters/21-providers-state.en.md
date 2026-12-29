Terraform is made of a core program and of plugins called providers. The core reads the configuration, compares it with the state and builds the plan; the providers talk to the platforms. This chapter explains how to declare a provider, choose its version and keep the same one for the whole team, how to use several providers or several configurations of one, and why Terraform can't work without state.

<!-- section: provider-role | objectives: 2.1.2 -->
## What a provider does

A provider is a plugin that knows one platform or service. It brings **resource types** (objects to manage), **data sources** (information to read), or both. Every resource type comes from a provider: without one, Terraform can't manage any infrastructure.

| Terraform core | Provider |
| --- | --- |
| Reads the `.tf` files and evaluates expressions | Defines the arguments accepted by each resource type |
| Builds the dependency graph and the plan | Authenticates to the platform |
| Reads and writes the state | Calls the API to read, create, change and delete objects |
| Has its own version | Has its own version and release dates |

Providers are distributed separately from Terraform. Upgrading Terraform doesn't upgrade them, and the reverse is also true. Most target a platform (AWS, Azure, Google Cloud, Kubernetes, GitHub); some only provide local functions, such as `random`, which generates names.

The **Terraform Registry** is the main public directory. A badge tells who maintains each provider:

| Badge | Maintained by |
| --- | --- |
| Official | HashiCorp |
| Partner, Partner Premier | A third-party company in HashiCorp's partner program |
| Community | An individual or a group, under their own account |
| Archived | Nobody any more |

An organization can also write a private provider and distribute it through a private registry or a local mirror.

> **Exam trap.** The Terraform program doesn't include the AWS or Azure provider. `terraform init` downloads the providers that the configuration needs.

<!-- section: declare-provider | objectives: 2.1.1 -->
## Declaring a provider

Each module declares the providers it needs in the `required_providers` block, inside the `terraform` block:

```text
terraform {
  required_version = ">= 1.12.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.40"
    }
    random = {
      source  = "hashicorp/random"
      version = ">= 3.6.0, < 4.0.0"
    }
  }
}
```

| Element | Role |
| --- | --- |
| `aws` (the key) | **Local name**, used everywhere else in this module |
| `source` | **Source address**: where the provider comes from |
| `version` | Optional **version constraint**: which versions are acceptable |
| `required_version` | Constraint on the Terraform CLI, not on a provider. If it isn't met, Terraform shows an error and does nothing |

The full source address has three parts: `<HOSTNAME>/<NAMESPACE>/<TYPE>`. The hostname is optional and defaults to `registry.terraform.io`, so `hashicorp/aws` means `registry.terraform.io/hashicorp/aws`. A provider hosted elsewhere needs its hostname, such as `terraform.example.com/platform/inventory`.

Three details are worth remembering:

- If `source` is missing, Terraform assumes `hashicorp/` followed by the local name. For a provider that HashiCorp doesn't publish, it then looks in the wrong place: always write the source.
- If `version` is missing, any version is accepted, and the first `init` selects the newest.
- The `terraform` block accepts only constant values. No variable, no function.

Terraform finds the provider of a resource from the first word of its type: `aws_instance` goes to the local name `aws`. If two providers have the same usual name, give one of them another local name, and set the `provider` argument on its resources.

> **Exam trap.** The version goes in `required_providers`. A `version` argument inside a `provider` block is deprecated.

<!-- section: version-constraints | objectives: 2.1.1 -->
## Reading a version constraint

The same syntax serves for providers, registry modules and `required_version`. Conditions separated by commas must all be true.

| Operator | Meaning | Example |
| --- | --- | --- |
| `=` or nothing | Exactly this version | `5.40.0` |
| `!=` | Any version except this one | `!= 5.41.0` |
| `>`, `>=`, `<`, `<=` | Comparison | `>= 5.0, < 6.0` |
| `~>` | Only the **last number written** may increase | `~> 5.40` |

With `~>`, look at how many numbers are written:

| Constraint | Equivalent to | Accepts | Refuses |
| --- | --- | --- | --- |
| `~> 5.40` | `>= 5.40, < 6.0` | 5.40.0, 5.41.2, 5.99.0 | 5.39.0, 6.0.0 |
| `~> 5.40.1` | `>= 5.40.1, < 5.41.0` | 5.40.1, 5.40.9 | 5.40.0, 5.41.0 |

Version numbers aren't decimal numbers: 5.10 is newer than 5.9. Prerelease versions, such as `6.0.0-beta1`, are selected only when the constraint names that exact version.

When the root module and its child modules each set a constraint on a provider, Terraform must find one version that satisfies **all** of them. If none exists, `init` fails. This leads to different habits:

- **Root module**: a lower and an upper limit, usually with `~>`.
- **Reusable module**: only a minimum, with `>=`, so that it doesn't block the modules that call it.

<!-- section: lock-file | objectives: 2.1.1 -->
## The dependency lock file

A constraint leaves a choice. Two people who run `init` at different times could receive two versions. The dependency lock file, `.terraform.lock.hcl`, prevents this. `terraform init` creates it next to the root module's files and records its choice there:

```text
provider "registry.terraform.io/hashicorp/random" {
  version     = "3.6.3"
  constraints = ">= 3.6.0, < 4.0.0"
  hashes = [
    "h1:EXAMPLE-package-checksum=",
    "zh:EXAMPLE-zip-checksum",
  ]
}
```

| Situation | What `terraform init` does |
| --- | --- |
| No entry for this provider | Selects the newest version allowed and records it |
| An entry exists and satisfies the constraint | Installs the recorded version, even if a newer one exists |
| An entry exists but no longer satisfies the constraint | Fails and asks for `terraform init -upgrade` |
| `terraform init -upgrade` | Ignores the recorded choice, selects the newest version allowed and updates the file |
| The package matches none of the recorded checksums | Fails |
| The provider is no longer used by the configuration or the state | Removes the entry |

Commit the lock file to version control: colleagues, the pipeline and HCP Terraform then use the same versions, and an upgrade appears in the review. Don't edit it by hand. The `.terraform` directory, which contains the downloaded plugins, is **not** committed.

`-upgrade` never goes beyond the constraint. With `~> 5.40`, it won't install 6.0; you must first change the constraint, then run `terraform init -upgrade`.

With a provider mirror, only the checksums of the platform that ran `init` are recorded. For a team on several operating systems, `terraform providers lock` adds the others in advance:

```bash
terraform providers lock -platform=linux_amd64 -platform=darwin_arm64
```

A machine without internet access can install providers from a local directory: use `terraform init -plugin-dir=PATH`, or a `filesystem_mirror` block in the CLI configuration file.

> **Exam trap.** The lock file records **providers only**, not modules. For a registry module, Terraform takes the newest version allowed by the constraint; to freeze it, write an exact version in the `module` block.

<!-- section: configure-provider | objectives: 2.1.2 -->
## Configuring a provider

`required_providers` says which plugin to install. The `provider` block says how to use it: region, project, endpoint, authentication.

```text
variable "region" {
  type    = string
  default = "eu-west-3"
}

provider "aws" {
  region = var.region
}
```

- The arguments are defined by each provider, not by Terraform.
- Values must be known **before the apply**: literals, input variables and locals built from them are suitable. An attribute that exists only after a resource is created isn't.
- The block can be omitted if the provider needs no setting: Terraform then uses an empty configuration. If a setting that the provider needs is missing, the run fails, sometimes only when the provider calls the API.
- Many providers also read environment variables. It's the simplest way to keep credentials out of the files.
- `provider` blocks belong in the **root module**. A child module receives the root's default configurations automatically, but must declare its own `required_providers`.
- Keep an aliased `provider` block until the objects that use it are destroyed. If it disappears together with their `resource` blocks, the plan stops with `Provider configuration not present`: put it back, apply the removal, then delete it.

> **Exam tip.** Separate the three steps: `required_providers` declares, `terraform init` installs, the `provider` block configures.

<!-- section: several-providers | objectives: 2.1.3 -->
## Several providers and aliases

**Several providers** in one configuration need nothing special: declare each one, configure it if necessary, and use their resources together. A reference from one to another creates a dependency.

**Several configurations of one provider** serve to work in two regions or two accounts. Each additional `provider` block needs an `alias`:

```text
provider "aws" {
  region = "eu-west-3"
}

provider "aws" {
  alias  = "backup"
  region = "eu-central-1"
}

resource "aws_s3_bucket" "main" {
  bucket = "retail-main-example"
}

resource "aws_s3_bucket" "copy" {
  provider = aws.backup
  bucket   = "retail-copy-example"
}

module "archive" {
  source = "./modules/archive"

  providers = {
    aws = aws.backup
  }
}
```

| Element | Configuration used |
| --- | --- |
| `aws_s3_bucket.main` | The default one (without `alias`): Paris |
| `aws_s3_bucket.copy` | `aws.backup`: Frankfurt |
| `module.archive` | `aws.backup`, which becomes the module's default `aws` |

Rules to know:

- The `provider` argument takes a reference, `aws.backup`, **without quotation marks** (the quoted form is deprecated and gives a warning).
- A resource or data source uses `provider` (singular, one reference). A module uses `providers` (plural, a map).
- One entry in `required_providers` is enough: it's the same plugin, installed once and configured twice.
- **Aliased configurations are never inherited by child modules.** Pass them with `providers`. If the module needs an alias inside its own code, it declares it with `configuration_aliases` in its `required_providers`.
- If every `provider "aws"` block has an alias, resources without a `provider` argument use an empty default configuration, and fail if the provider needs a setting.

> **Exam trap.** Two `provider "aws"` blocks without an alias aren't two configurations: it's an error. Only one can be the default.

<!-- section: purpose-of-state | objectives: 2.2.1 -->
## Why Terraform keeps state

The configuration says `aws_instance.web`. The cloud knows a server with an identifier such as `i-0abc123`. Something must link the two: that is the first purpose of the **state**. By default it is a JSON file named `terraform.tfstate`, in the working directory.

| Purpose | What the state contains | Without it |
| --- | --- | --- |
| Mapping to real objects | The identifier of the object behind each resource address | Terraform couldn't know whether an object is its own; tags don't exist on every kind of object |
| Metadata | The dependencies between resources, and the provider configuration last used for each | After you delete two blocks, Terraform couldn't tell which object to destroy first |
| Performance | A copy of the attributes of each object | Every value would have to be requested again |
| Change detection | The last known values | Terraform couldn't compare the wanted result with what it manages |

A plan therefore compares three things: the configuration, the state and the real objects. By default, Terraform first asks the providers for the current values of the objects in the state, then looks for differences. `-refresh=false` skips this reading: the plan is faster on a large infrastructure, but it can miss a change made outside Terraform.

| Situation | Next plan |
| --- | --- |
| Block in the configuration, nothing in the state | Create |
| Object in the state, block deleted | Destroy |
| Block and object, different values | Update in place, or replace |
| Object in the state, but deleted by hand in the console | Create it again |
| Object that exists in the cloud, but not in the state | Terraform doesn't see it; with a matching block, it tries to create another |

Each real object must be linked to **only one** resource address. Terraform guarantees this for what it creates. When you import objects, it becomes your responsibility.

<!-- section: state-precautions | objectives: 2.2.1 -->
## Handling state with care

- **It contains sensitive data.** The local file is plain text and can hold passwords. Marking a variable `sensitive` hides it in the output but doesn't remove it from the state.
- **Don't commit it to Git.** Besides the secrets, two people would work with different copies.
- **Share it through a remote backend** for a team. Everyone reads the same state, and a backend that supports locking prevents two simultaneous writes (chapter 61).
- **Don't edit the JSON by hand.** Use the `terraform state` commands, or `moved`, `removed` and `import` blocks.
- **Don't parse the file in scripts.** Its format can change; `terraform output -json` and `terraform show -json` are made for that.

> **Exam trap.** Losing the state doesn't destroy the infrastructure. The objects keep running, but Terraform no longer knows them: the next plan proposes to create everything again.

<!-- section: key-points -->
## Key points

- Providers are plugins with their own versions. `required_providers` declares them, `terraform init` installs them, `provider` blocks configure them.
- A source address is `<HOSTNAME>/<NAMESPACE>/<TYPE>`; the default hostname is `registry.terraform.io`.
- `~> 5.40` stays below 6.0; `~> 5.40.1` stays below 5.41.0.
- `.terraform.lock.hcl` records the selected provider versions and their checksums. Commit it; change it with `terraform init -upgrade`. It doesn't record modules.
- An `alias` creates an additional configuration, selected with `provider = aws.backup` or passed to a module with `providers`.
- State links resource addresses to real objects, and stores dependencies and attribute values. It can contain secrets.
- What isn't in the state doesn't exist for Terraform.
