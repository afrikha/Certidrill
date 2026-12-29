# Q-terraform-004-3b — report (2026-12-28)

46 questions, English only, domain `workflow`: 3.2.1 = 16, 3.2.2 = 15, 3.2.3 = 15. Types: single 35 (5 of them true/false), multi 11. Difficulty: 13 easy, 24 medium, 9 hard.

## Run with Terraform 1.12.2 (providers random, local, tls, time, terraform_data; no credential)
- **Plan**: symbols and summary line of a mixed plan, `# forces replacement` (certificate, with and without the second edit), `-detailed-exitcode` 0 and 2, `-replace`, `taint` then `plan`, `-target` on a chain of three resources, ten pairs of options, `-refresh=false` after a manual deletion, new output alone, `show` and `show -json` on a saved plan.
- **Apply**: answers `y` and `Yes` refused, partial failure (dependents not created, independent resources created), same plan file replayed, configuration edited after the plan was saved, events that make a plan stale (`apply`, `state rm`) or not (`plan`, `fmt`, object changed by hand), failed provisioner, `-parallelism=3` accepted, `plan -auto-approve` refused, `apply -refresh-only` asking for a confirmation.
- **Destroy**: order on a chain, `-target` then normal plan, `count` lowered, block deleted, saved destroy plan with `apply` and with `destroy`, `prevent_destroy` on a whole destroy and after deletion of its block, destroy stopped by an error then run again, destroy-time provisioner (block deleted, `count = 0`), content of the directory afterwards, `removed` with `destroy = false`, `state rm`.
- The HCL exhibit passes `fmt` and `validate`. The plan exhibits are trimmed extracts of observed output.

## Not run, or documentation only
- The scenarios with virtual machines, databases or networks are transpositions: the behavior was observed on local resources.
- Exit code 1 of `-detailed-exitcode` for a failed plan, plan and apply on two machines, the effect of `-parallelism` on the number of requests, remote state shared by a team, destroy-time provisioners on a tainted resource or with `create_before_destroy`.

## Doubts
- A targeted destroy also removes the resources that depend on the target (observed again), but the destroy page says "its dependencies". No question depends on it.
- `prevent_destroy`, `removed` and `state rm` also belong to 4.1.3 and 6.2.1: later batches should avoid the same decisions (`prevent-destroy-block-deleted`, `prevent-destroy-whole-run`, `stop-managing-keep-running`).
- `terraform004-4a-destroy-order` (later task, appeared at the last check) tests the same decision as `terraform004-3b-destroy-order`: 4a should replace its question.
- WebFetch returns summaries, not the raw text of the pages. No site refused access; no sample question was opened.

## Deviations
- None. Following the addenda, no question adds options to `apply` with a saved plan, and none is about `apply -input=false`.
