# FIX-autocor-bank-iac-1 — correction pass, batches 2a, 2b, 2c, 2d (domain iac)

Date: 2026-12-22. 190 questions reviewed (49 + 47 + 47 + 47) against chapters 21, 22, 23 and 24; 41 files changed, all `status: draft`. Ids, objectives, types and difficulties unchanged. No git command, no sub-agent, no refused command.

Checks: `npm run -s content:validate -- --cert autocor` → 0 problem(s), 0 warning(s); `factory/validate.ts` with the prefixes `autocor-2a-`, `autocor-2b-`, `autocor-2c-`, `autocor-2d-` → 0 problem(s) each. Reference titles compared by script with the live page titles (GitHub pages excepted, see below). No exhibit is longer than 15 lines.

## Changed files

Batch 2a
- `autocor-2a-reset-reflog-recover`: second reference replaced by the page that shows `HEAD is now at …` after a hard reset and the reflog layout. https://git-scm.com/book/en/v2/Git-Internals-Maintenance-and-Data-Recovery

Batch 2b
- `autocor-2b-manual-job-level`: rewritten as a pure cause question (optional manual job counts as successful); the fix is tested by `autocor-2c-multi-blocking-manual`. https://docs.gitlab.com/ci/jobs/job_control/
- `autocor-2b-junit-no-match`: wrong explanation corrected (`artifacts:reports` are uploaded whatever `artifacts:when` says). https://docs.gitlab.com/ci/yaml/
- `autocor-2b-artifacts-when-always`: option wording ("also uploaded when the job fails"). https://docs.gitlab.com/ci/yaml/
- `autocor-2b-needs-artifacts-multi`: "should not be combined", as GitLab writes; exhibit shortened from 20 to 13 lines. https://docs.gitlab.com/ci/yaml/
- `autocor-2b-after-script-green`: undocumented runner line removed, "by default" added (`AFTER_SCRIPT_IGNORE_ERRORS`); the curl line was reproduced against a local server that returns 500. https://docs.gitlab.com/ci/runners/configure_runners/
- `autocor-2b-service-alias`: the pytest line is now the complete line, reproduced with pytest 9.1.1 (port changed back to 8443 in the exhibit). https://docs.gitlab.com/ci/services/
- `autocor-2b-python-match`: caret line removed (position not reproducible without Python 3.9); full reference title. https://docs.python.org/3/whatsnew/3.10.html
- `autocor-2b-lock-platform`: the stem now says that the constraint allows newer releases and that jobs start from the committed lock file, which makes `terraform init -upgrade` clearly wrong. https://developer.hashicorp.com/terraform/language/files/dependency-lock
- `autocor-2b-virl2-window-multi`, `autocor-2b-virl2-old-controller`: reference added for the window of three minor releases. https://pubhub.devnetcloud.com/media/virl2-client/docs/latest/api/virl2_client.html
- `autocor-2b-cache-protected`, `autocor-2b-plan-in-cache`: exhibits of 18 lines shortened, same content (compared after parsing). https://docs.gitlab.com/ci/yaml/
- `autocor-2b-required-version`: exhibit of 24 lines cut to 12 (provider block and log removed). https://developer.hashicorp.com/terraform/language/terraform

Batch 2c
- `autocor-2c-manual-job-level`: rewritten (same decision as 2b and `autocor-2c-multi-blocking-manual`): optional manual job inside `rules`, `allow_failure: true`. https://docs.gitlab.com/ci/jobs/job_control/
- `autocor-2c-artifacts-when-always`: rewritten (same decision as 2b): upload only on failure, `on_failure`. https://docs.gitlab.com/ci/yaml/
- `autocor-2c-tfplan-artifacts`: rewritten (same decision as `autocor-2b-plan-in-cache`): lifetime of a sensitive plan, `artifacts:expire_in`. https://docs.gitlab.com/ci/yaml/
- `autocor-2c-multi-needs-graph`: refocused on the start order; the artifact side stays in 2b. https://docs.gitlab.com/ci/yaml/
- `autocor-2c-rules-no-match`: rewritten (same decision as `autocor-2b-job-absent-rules`): `if` and `changes` in one rule (and) or in two rules (or). https://docs.gitlab.com/ci/jobs/job_rules/
- `autocor-2c-multi-after-script`: rewritten: `RUNNER_SCRIPT_TIMEOUT` and `RUNNER_AFTER_SCRIPT_TIMEOUT`. https://docs.gitlab.com/ci/runners/configure_runners/
- `autocor-2c-needs-artifacts-false`: distractor `needs` + `dependencies: []` replaced (GitLab only advises against it, it might work) by `optional: true`. https://docs.gitlab.com/ci/yaml/
- `autocor-2c-multi-default-keywords`: `timeout` removed from the explanation (its use under `default` is changing). https://docs.gitlab.com/ci/yaml/
- `autocor-2c-retry-runner`: the failure is now a job setup failure, the documented example of `runner_system_failure`; interruptions are `runner_interrupted` since GitLab 19.1. https://docs.gitlab.com/ci/yaml/
- `autocor-2c-dd-stage-commands`: full reference title; `genie learn` / `genie diff` named as equivalent commands in the explanation. https://docs.ansible.com/ansible/latest/cli/ansible-playbook.html
- `autocor-2c-multi-prevalidation-jobs`: full reference title. https://docs.ansible.com/ansible/latest/cli/ansible-playbook.html
- `autocor-2c-order-pyats-snapshots`: `genie` form named in the explanation. https://pubhub.devnetcloud.com/media/genie-docs/docs/cli/genie_diff.html
- `autocor-2c-cache-policy-pull`, `autocor-2c-stage-missing`: exhibits of 17 and 18 lines shortened, same content. https://docs.gitlab.com/ci/yaml/

Batch 2d
- `autocor-2d-after-script-exit`: rewritten (same decision as `autocor-2b-after-script-green`): make a failed teardown fail the job, `AFTER_SCRIPT_IGNORE_ERRORS: false`. https://docs.gitlab.com/ci/runners/configure_runners/
- `autocor-2d-after-script-shell`: rewritten (same decision as `autocor-2b-after-script-export`): get the lab back from its ID with `join_existing_lab()`. https://pubhub.devnetcloud.com/media/virl2-client/docs/latest/api/virl2_client.html
- `autocor-2d-client-version`: rewritten (same decision as `autocor-2b-virl2-old-controller`): client 2.10.1 has no `run_cli_command()` (checked in the source of tag v2.10.1). https://github.com/CiscoDevNet/virl2-client/blob/main/virl2_client/models/node.py
- `autocor-2d-node-def-iosxe`: rewritten (overlap with `autocor-2d-lab-fidelity`): CAT 9000v for Catalyst 9000 switching. https://developer.cisco.com/docs/modeling-labs/reference-platforms-and-images/
- `autocor-2d-cli-config-mode`, `autocor-2d-cli-api-isolated`, `autocor-2d-cli-api-504`: reference to the source file that documents `run_cli_command()`; the published models page covers 2.10 and does not list it. The 504 question already names CML 2.11.0. https://github.com/CiscoDevNet/virl2-client/blob/main/virl2_client/models/node.py
- `autocor-2d-cmlutils-provision`: reference with the help text of `--provision` added. https://github.com/CiscoDevNet/virlutils/blob/master/virl/cli/up/commands.py
- `autocor-2d-converge-max-tries`, `autocor-2d-ssl-verify-ca`, `autocor-2d-concurrent-labs`: reference to the page that documents `ClientLibrary` added or put in place of the models page. https://pubhub.devnetcloud.com/media/virl2-client/docs/latest/api/virl2_client.html
- `autocor-2d-env-credentials`: same reference; only the password is described as masked, since a short user name may not meet the masking rules. https://docs.gitlab.com/ci/variables/
- `autocor-2d-link-undeclared-iface`: exhibit cut from 17 to 15 lines (node definition lines omitted). https://github.com/CiscoDevNet/cml-community/blob/master/lab-topologies/ipsec-exploration.yaml

## Not confirmed / left as is

- `git reset --hard` questions (2a): not run, as instructed; they rest on the git-reset page and on Pro Git.
- `autocor-2b-python-match`: no Python 3.9 interpreter here; the error text follows the layout of https://docs.python.org/3.9/tutorial/errors.html.
- Ansible, Terraform and pyATS are not installed here: their lines were compared with the documentation or, for pip and Ansible messages, rest on the runs noted by Q-autocor-2b.
- `pyats learn` and `pyats diff` have no page of their own on pubhub (the documentation shows `genie learn` and `genie diff`). The `pyats` form is kept by decision; no question depends on the exit code of `pyats diff`.
- GitHub titles were read through a page reader, which shows only the first part of `node.py`; `run_cli_command()` was read in the raw file.
- No question depends on the version number of the CML topology schema.
- No GitLab instance or CML controller was available: the rewritten pipeline questions rest on the documentation and on parsing the YAML.

## For FIX-autocor-course

1. Chapter 22, "On a feature branch the same file produces a three-stage pipeline (build, prevalidation)". Correction: two-stage pipeline. https://docs.gitlab.com/ci/yaml/
2. Chapter 22, `after_script` "does not change the job result" (also in the key points, and in chapter 24, "a failed teardown does not change the job result"). Addition: by default; `AFTER_SCRIPT_IGNORE_ERRORS: false` makes the job fail. https://docs.gitlab.com/ci/runners/configure_runners/
3. Chapter 22, `after_script`. Addition: it does not run by default when the job times out; `RUNNER_SCRIPT_TIMEOUT` and `RUNNER_AFTER_SCRIPT_TIMEOUT` keep time for it (now tested by `autocor-2c-multi-after-script`). https://docs.gitlab.com/ci/runners/configure_runners/
4. Chapter 22, artifacts "30 days by default" (table and key points). Correction: without `expire_in`, the instance-wide setting applies. https://docs.gitlab.com/ci/yaml/
5. Chapter 22, "Do not combine `dependencies` and `needs`". Correction: GitLab writes "should not". https://docs.gitlab.com/ci/yaml/
6. Chapter 24, client section. Addition: `join_existing_lab(lab_id)` returns an existing lab from its ID (now tested by `autocor-2d-after-script-shell`). https://pubhub.devnetcloud.com/media/virl2-client/docs/latest/api/virl2_client.html
7. Chapters 21 and 23: no error found.
