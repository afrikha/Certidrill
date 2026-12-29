# Q-terraform-004-5b — report (2026-12-28)

36 questions, domain `modules`, English only: 5.1.3 = 18, 5.2.1 = 18. Types: 28 single (4 of them true/false), 8 multi. Difficulty 1/2/3: 11 / 18 / 7. Validator: 0 problem.

## Run with Terraform 1.12.2 (`tf/Q-terraform-004-5b`, AWS variables of the environment unset)
- **Registry versions**, with the public module `cloudposse/label/null` (many versions, one pre-release): `~>` with two and three numbers, `!=`, range that ignores a pre-release, no `version`, constraint that no version satisfies, plain `init` that keeps a version that still fits, `init -upgrade`, `get`, `get -update` (lock file unchanged), two versions of one module in the same configuration, `init -upgrade` with a module and the `random` provider together.
- **Git**, with the public repository `cloudposse/terraform-null-label`: `version` on a Git address (error), `ref` with a tag, a branch and a commit hash, no `ref` (default branch), `ref` with a range (error), `plan` after a new `ref` (error "Module source has changed"), plain `init` on an unchanged branch address (no download) and `-upgrade` (new download).
- **Module boundaries**, with `random`, `local` and `terraform_data`: undeclared variable and local value in a child, resource of a child read from the root, sibling module, grandchild output, whole resource as an output, same names in two modules, scope of a local value across files and subfolders, `each` inside a child, renamed output, new required input, workspace name in a child, inherited default provider configuration (checked in the state), sensitive value passed to a child, override file in the root, `state show` with and without the module prefix, reference left behind after a move into a module.
- `init` with `cloudposse/utils`: provider source missing in the child, `providers` map refused, correction accepted.
- `validate` only: the `aws_sqs_queue` module.
- Every HCL exhibit passes `fmt -check`.

## Not run
- The modules with fictional addresses (`example-org/...`, `git.example.com`): behavior observed on the public modules above.
- A branch that receives new commits, and a tag that moves: no Git command allowed. Observed only that `-upgrade` downloads the branch again and that a plain `init` doesn't; the rest is documentation.
- `aws_db_instance`, `aws_lb`: observed with `random_pet` instead.
- `init -reconfigure`, `providers lock` as distractors: documentation only.

## Doubts
- The module block page says that `terraform init` must follow every change of `version`. In 1.12.2, `plan` works without it while the installed version still fits the new constraint. No question on it.
- The outputs page doesn't say in so many words that a child's resources are invisible to its parent. The questions rest on the error observed and on the references page (`module.<NAME>` contains the outputs).
- The override files page doesn't mention child modules; that wrong option rests on the error observed ("Missing resource to override").
- The sensitive data pages say that expressions using a sensitive value are sensitive, without mentioning child modules: observed.
- `validate` accepts `module.orders.queue.main.arn` (a wrong option of `output-that-returns-a-resource`) because the output isn't known yet at that stage; the same form with `random_pet` fails when the value is known ("Unsupported attribute"). The question asks for the expression that gives the ARN, not what `validate` says.
- `terraform.workspace` in a child: works, but the documentation advises against it in shared modules; said in the explanation.

## Duplicates
- Four questions replaced after comparison with 4b and 5a (variable set from outside for a child, child outputs in `terraform output`, additional object attribute, file shipped with a module). Aliased providers, `configuration_aliases` and provider blocks inside modules left to 2a and 2b.
- `dups.py` (0.45): the remaining pairs share an exhibit or vocabulary, not a decision.

## Notes
- Reference pages read through WebFetch (summaries, not raw text); titles taken from the HTML `<title>`. No site refused access; `meta-arguments/module-providers` returns 404 in v1.12.x. No sample question opened.
- The disk was full for a few minutes during the tests. Only this task's own files were deleted (provider cache and `.terraform` directories).

## Deviations
- None.
