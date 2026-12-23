# Q-cbrcor-4e: questions, CBRCOR domain `automation` (2026-12-22)

47 questions, prefix `cbrcor-4e-`: 4.11.1 = 17 (`cd-`), 4.12.1 = 14 (`do-`), 4.13.1 = 16 (`iac-`). Types: single 34, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 23 medium, 12 hard. Exhibits in 23. The correct answer is the longest option in 7 of 34 single questions, and tied for the longest in 5 more. Check: `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-4e-` gives 0 problem; `content:validate` gives 0 warning.

## Sources read

- DORA: metrics, continuous delivery, continuous integration, deployment automation, change approval, trunk-based development, test automation, small batches, learning culture, version control, database change management, monitoring.
- GitLab CI/CD: YAML reference, scripts, variables, cache, artifacts, runners and runner security, pipelines, merge request pipelines, schedules, deployment approvals and safety, ID tokens, pipeline execution policies, Code Owners.
- NIST SP 800-204D (sections 3.2, 5.1, 5.2); OWASP CI/CD and Infrastructure as Code cheat sheets; Docker building best practices.
- Terraform: intro, plan, apply, state, locking, drift tutorial, sensitive data, dependency lock file, version constraints, lifecycle, import, automation tutorial. Ansible: playbooks, check mode, error handling, strategies, `shell` and `lineinfile` modules.

## What was executed

- ansible-core 2.22.1, local connection: the append task run twice (one line added per run, `changed=1` for the task); `shell` without `creates` in check mode gives `skipping`; `serial: 10` with `max_fail_percentage: 20` and 2 failures of 10 continues with the next group.
- Terraform 1.17.3, `terraform_data` resources only: text of the lock error, "No changes" message, `must be replaced` layout, and the error "Saved plan is stale".
- Composed, not executed: the plan of `iac-plan-replace` (`aws_ebs_volume`), the plan of `iac-refresh-only` (same resource as the chapter), the Ansible recaps of `iac-read-recap`, the GitLab files and logs, and the `./ci/*.sh` scripts. The tables (deployments, claims, runners, releases, cloud scan) are invented worksheets.

## Choices and doubts

- `cd-needs-skips-scan`, `cd-exit-code-hidden`: the behavior belongs to GitLab CI/CD, which the stem names. Cisco names no tool.
- `cd-exit-code-hidden`: the GitLab page describes the exit code, not `|| echo`; the effect of `||` is standard shell behavior.
- `cd-token-claims`: `project_path`, `ref` and `environment` are GitLab claim names; the role that compares them is described generically.
- `iac-batch-threshold`: the rule "must be exceeded" is given in the exhibit, so no recall of Ansible is needed.
- `iac-module-version`: the lock file covers providers only (documented); the module and its registry are invented.
- `do-flaky-test`: DORA says not to tolerate unreliable tests. Taking the test out of the gate until it is repaired is common practice, not a quote.
- `do-order-detection-delivery`, `cd-order-stages`: Cisco gives no order; the rules in the stem make each step depend on the previous one.
- `do-lead-time` and `cd-runner-tags` keep a fixed option order.

## Chapter to complete / correct

No contradiction found with `45-cicd-devops-iac`. Points tested and missing from the chapter:

- Section `read-pipeline`: after "If a job fails, later stages don't start." add "Exception: a job with `needs` starts as soon as the jobs in its list have succeeded, even if a scan of an earlier stage is still running or has failed." (https://docs.gitlab.com/ci/yaml/; `cd-needs-skips-scan`)
- Section `read-pipeline`, exam trap on the gate ("look at the gate, not at the scanner"): add "or a command that hides the exit code of the scan". (https://docs.gitlab.com/ci/yaml/script/; `cd-exit-code-hidden`)
- Section `pipeline-components`, row "Artifact": add "A cache isn't an artifact: it speeds up jobs, but it isn't guaranteed to be there." (https://docs.gitlab.com/ci/caching/; `cd-cache-not-artifact`)
- Section `read-pipeline`: add "An older pipeline that ends last can replace a newer version: refuse outdated deployments." (https://docs.gitlab.com/ci/environments/deployment_safety/; `cd-older-pipeline-last`)
- Section `devops-principles`: add feature toggles (https://dora.dev/capabilities/working-in-small-batches/; `do-feature-toggle`) and the expand and contract change of a database (https://dora.dev/capabilities/database-change-management/; `do-schema-change`).
- Section `devops-principles`, "Read them together.": add "Share all the metrics between the teams, and compare an application with its own past, not with another one." (https://dora.dev/guides/dora-metrics/; `do-metrics-misuse`)
- Section `iac-principles`, "To preview, `--check` simulates": add "A `shell` task is skipped in the simulation, so the preview says nothing about it." (https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_checkmode.html; `iac-check-mode-skip`)
- Section `drift-state`: add "A plan covers only the resources in the state: something created by hand doesn't appear." (https://developer.hashicorp.com/terraform/language/state; `iac-unmanaged-bucket`), "`-refresh-only` updates the state, never the code." (https://developer.hashicorp.com/terraform/tutorials/state/resource-drift; `iac-refresh-only`) and "Apply the saved plan that was approved, not a new one." (https://developer.hashicorp.com/terraform/tutorials/automation/automate-terraform; `iac-reviewed-plan`)
- Section `iac-principles`, row "Reusable modules": add "Pin the exact version of a module: Terraform's lock file covers providers, not remote modules." (https://developer.hashicorp.com/terraform/language/files/dependency-lock; `iac-module-version`)
