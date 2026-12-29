# Q-terraform-004-5a — report (2026-12-28)

37 questions, English only, in `content/terraform-004/questions/modules/`: `5.1.1` 19, `5.1.2` 18; single 28 (3 true/false), multi 9; difficulty 10 / 20 / 7. Validator: 0 problem.

## Run with Terraform 1.12.2 (own scratch directory, no credential)
- **Sources**: folder without `./`, variable in `source`, absolute path (installed as a link in `.terraform/modules`), path between two local modules. Git with `//` and `?ref=` in the right and wrong order, single slash, a neighbouring module in the same repository: `git.example.com` and `github.com` addresses (HTTPS and SSH forms) redirected by the Git configuration to a local repository. Archive over HTTP from a local server: `.zip`, no extension, `?archive=zip`, `?ref=zip`, `//` in an archive. `//` with a public registry module (`terraform-aws-modules/s3-bucket/aws`), and the refused variants.
- **Calls**: missing and undeclared arguments, `optional` in a variable, `lifecycle` in a `module` block, `count` with `for_each`, count of planned objects, references with `for_each` (`[*]`, index 0, `for`), new key in the set, `module.network` as a whole, creation order with a reference to an output only and with `depends_on`, `terraform get`, `path.module` / `path.root` / `path.cwd`, two root modules calling one module.
- Tests used `terraform_data` in place of the resources named in some stems (subnet, server, `local_file`). All HCL blocks pass `fmt -check`. The blocks were validated in an equivalent form with stub modules, not one by one.

## Not run (documentation only)
- S3 source, private registries (HCP Terraform, Terraform Enterprise), private Git credentials, publication on the registry.
- The fictional registry module `example-org/network/aws` can't be installed.

## Doubts
- `module.site.blog.url` works with `for_each` in 1.12.2, like `module.site["blog"].url`: not used as a wrong option.
- The module block page says that `depth` defaults to 1: not tested in a question.
- `https://github.com/example-org/network` without `git::` got a 403 from this environment's proxy during a test; not retried, not used.
- WebFetch returns summaries, not the raw text of the pages.

## Deviations
- `AGENTS.md`, named by `CLAUDE.md`, doesn't exist in the repository.
- Six first drafts were replaced or removed because batches 2b, 3a and 4a already test the same decision (init after a module change, deleted block, reading an output, hidden dependency, `one()` with an optional object) or because two of mine were too close. No question of this batch therefore has `depends_on` on a module as its answer.
- The task forbids git commands. None was run in the Certidrill repository, but a throwaway test repository was created in the scratch directory with `git init`, `add`, `commit`, `tag` and `clone --bare`, to test Git sources.
- Batches 4b and 5b had no file yet at the last check of close pairs. To compare then: `file-shipped-with-the-module` and `make-an-input-optional` (4b), `call-a-local-module`, `output-of-a-whole-module` and `subfolder-and-tag` (5b).
