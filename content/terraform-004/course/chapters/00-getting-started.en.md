The HashiCorp Certified: Terraform Associate (004) exam checks that you understand what Terraform does with your files, your state and your real infrastructure, and that you know the commands of the daily workflow. The questions are short, but many turn on one flag, one line of configuration or one word of the stem. This chapter explains the format, a method for reading the questions, the pairs that are easy to confuse and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 1 hour |
| Delivery | Online, with a proctor |
| Assessment type | Multiple choice |
| Language | English |
| Version tested | Terraform 1.12 |
| Price | 70.50 USD plus local taxes and fees; no free retake |
| Validity | 2 years |
| Expected background | Basic terminal skills, and an understanding of on-premises and cloud architecture |
| Number of questions, passing score, weights | Not published by HashiCorp |

HashiCorp recommends professional experience with Terraform, but says that practicing the objectives in a personal environment can be enough.

The content list has eight families of objectives. As no official weight exists, the shares below are the ones Certidrill uses to build its mock exams, not HashiCorp's:

| Family | Share in our mock exams | Course chapters |
| --- | --- | --- |
| Infrastructure as code | 6 % | 11 |
| Providers and state fundamentals | 12 % | 21 |
| Core workflow | 18 % | 31 and 32 |
| Configuration | 22 % | 41 to 43 |
| Modules | 12 % | 51 |
| State management | 12 % | 61 |
| Maintaining infrastructure | 7 % | 71 |
| HCP Terraform | 11 % | 81 |

Our mock exams contain 54 to 58 questions, with a practice threshold of 70 %. They use three forms: true or false, one answer among several, and several answers ("Choose two."). Questions with several answers are scored all or nothing. These numbers are also our own choice.

> **Exam tip.** About 56 questions in 60 minutes leaves roughly one minute each. Answer everything on the first pass, even when you doubt, and come back to the doubtful ones if time remains: a blank answer can't earn anything.

<!-- section: reading-questions -->
## Reading a question

Most stems describe a small situation: a team, a file, a command that was just run. Read them in this order:

1. **Find the verb.** Does the question ask what Terraform *does*, what it *shows*, what it *stores* or what *you* should run?
2. **Find where the change happened**: in the configuration, in the state, or in the real infrastructure. Most questions about plans come down to comparing these three.
3. **Note the constraint**: without destroying the object, without a prompt, without contacting the backend, for every member of the team.
4. **Remove the options that don't exist.** Invented flags and subcommands are common distractors.
5. For "Choose two.", judge each option as true or false on its own, then count.

| Words in the stem | Think of |
| --- | --- |
| "just cloned the repository", "added a module or a provider" | `terraform init` |
| "newest version allowed by the constraint" | `terraform init -upgrade` |
| "same provider versions for the whole team" | `.terraform.lock.hcl` committed to version control |
| "syntax", "internally consistent" | `terraform validate` |
| "canonical style", "fail the pipeline if badly formatted" | `terraform fmt -check` |
| "preview", "without changing anything" | `terraform plan` |
| "apply exactly what was reviewed" | A plan saved with `-out`, then passed to `terraform apply` |
| "someone changed it in the console" | Drift; a refresh-only plan |
| "stop managing it but keep it running" | A `removed` block with `destroy = false`, or `terraform state rm` |
| "must not be written to state" | Ephemeral values and write-only arguments, not `sensitive` |
| "two regions with the same provider" | Two `provider` blocks, one with an `alias` |
| "warn but don't block" | A `check` block |

In true or false statements, be suspicious of "always", "never", "only" and "automatically". One exception to a general rule is enough to make the statement false.

> **Exam trap.** An option can be a true sentence and still not answer the question. "`terraform fmt` rewrites files" is true, but it isn't the answer to "which command detects a reference to an undeclared variable?"

<!-- section: reading-code -->
## Reading configuration and output

Some questions show a few lines of configuration. Take an example:

```text
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.40"
    }
  }
}

provider "aws" {
  alias  = "paris"
  region = "eu-west-3"
}

resource "aws_s3_bucket" "logs" {
  provider = aws.paris
  bucket   = "retail-logs-example"
}
```

Before looking at the options, name each element:

- `aws` in `required_providers` is a **local name**; `hashicorp/aws` is the **source address**.
- `~> 5.40` accepts 5.40 and any later 5.x version, but not 6.0.
- `paris` is an **alias**, so this block isn't the default configuration of the provider.
- `aws_s3_bucket` is the **resource type** and `logs` the **name** in the configuration. The address is `aws_s3_bucket.logs`; the bucket name in AWS is something else.
- `aws.paris` is a reference: it takes no quotation marks.

Exam code uses real providers, but you aren't tested on the services of a cloud. If you don't know what an argument of a resource means, the answer almost never depends on it.

<!-- section: confusing-pairs -->
## Pairs that are easy to confuse

| Don't confuse | With | Difference |
| --- | --- | --- |
| `terraform validate` | `terraform plan` | Validate checks the files alone; plan also reads the state and the real objects |
| `terraform fmt` | `terraform validate` | Fmt deals with style; validate with correctness |
| Version constraint | Dependency lock file | The constraint says which versions are acceptable; the lock file records the one selected |
| `required_version` | `version` in `required_providers` | The first concerns the Terraform CLI; the second a provider |
| `init -migrate-state` | `init -reconfigure` | The first copies the existing state to the new backend; the second ignores the previous backend settings and migrates nothing |
| `terraform state rm` | `terraform destroy` | The first makes Terraform forget the object, which keeps running; the second deletes it |
| `resource` block | `data` block | A resource is created and managed; a data source is only read |
| `sensitive` | `ephemeral` | Sensitive values are hidden in the output but still stored; ephemeral values aren't stored in state or plan files |
| Precondition | `check` block | A failed precondition stops the operation; a failed check gives a warning |
| CLI workspace | HCP Terraform workspace | A CLI workspace is an additional state for one working directory; an HCP Terraform workspace has its own configuration, variables, state and permissions |
| HCP Terraform | Terraform Enterprise | HCP Terraform is hosted by HashiCorp; Terraform Enterprise is the self-hosted distribution |
| `TF_LOG` | `TF_LOG_PATH` | The first turns logging on and sets its level; the second only chooses a file |

Two more habits help with commands:

- **Deprecated commands.** `terraform taint` gave way to `terraform apply -replace=ADDRESS`, and `terraform refresh` to `terraform apply -refresh-only`. When both appear among the options, the recommended answer is the newer one.
- **Exit codes.** `terraform plan -detailed-exitcode` returns 0 when there is nothing to change, 1 on error and 2 when the plan succeeded and contains changes. Code 2 isn't a failure.

> **Exam trap.** HCP Terraform was called Terraform Cloud until April 2024. Older articles and videos use the former name; the exam objectives use the new one. The product is the same.

<!-- section: study-plan -->
## A study plan that works

1. **Read the chapters in order.** Chapters 21 and 31 give the vocabulary (provider, state, lock file, backend) on which the others rely.
2. **Install Terraform and practice.** Any 1.12 release matches the exam. You don't need a cloud account to begin: the `random` and `local` providers create values and files on your computer, which is enough to observe init, plan, apply, state and destroy.
3. **Break things on purpose.** Change a version constraint without `-upgrade`, rename a resource without a `moved` block, delete a managed file by hand, then read what the plan says. These are the situations the exam describes.
4. **Open a free HCP Terraform organization** for chapter 81: connect a small configuration with a `cloud` block and look at a remote run.
5. **Take a mock exam after each family** and reread the sections linked to your mistakes.
6. **Book the exam** when three mock exams in a row are at 76 % or more, on questions that you haven't seen before.

A first practice session can be as short as this:

```bash
terraform version
terraform init
terraform fmt -check
terraform validate
terraform plan -out=first.tfplan
terraform apply first.tfplan
terraform state list
terraform destroy
```

> **Exam tip.** Study with the version 1.12 pages of the documentation: the version menu of the site lets you choose them. Features that appeared in later versions aren't part of this exam.
