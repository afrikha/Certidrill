A network automation repository holds playbooks, Terraform files, templates, inventories and tests; a GitLab CE pipeline turns every commit into a controlled change. Topic 2.3 asks you to **construct** that pipeline with four stages: **build**, **prevalidation**, **deploy** and **post-validation**. On the exam you complete a `.gitlab-ci.yml`, choose the keyword that gives the required behaviour (order, parallelism, file passing, manual approval, branch filter) and place each check in the right stage. Everything below uses keywords of the GitLab CI/CD YAML reference (`docs.gitlab.com`, GitLab 19.x) available in the Free tier, which is what GitLab Community Edition offers. Chapter 23 diagnoses the failures of the same pipelines.

<!-- section: pipeline-building-blocks | objectives: 2.3.1 -->
## How a GitLab pipeline is built

The pipeline is defined in `.gitlab-ci.yml` at the root of the repository. Each push (or merge request, or schedule) creates a **pipeline**; the pipeline is made of **jobs**; each job is picked up by a **runner** (GitLab Runner), which runs its commands, usually inside the container image named by `image`.

| Keyword | Level | What it does |
| --- | --- | --- |
| `stages` | Global | Names and order of the stages |
| `stage` | Job | Stage of the job; a job without `stage` goes to `test` |
| `script` | Job | Shell commands of the job (required, unless the job is a `trigger` job) |
| `before_script` / `after_script` | Job or `default` | Commands before `script`; commands after it, in a separate shell |
| `image` / `services` | Job or `default` | Container image of the job; extra containers linked to it |
| `tags` | Job or `default` | Selects the runners allowed to run the job |
| `variables` | Global or job | CI/CD variables; a job variable overrides a global one of the same name |
| `default` | Global | Default values (`image`, `before_script`, `tags`…) for every job |
| `artifacts`, `cache`, `needs`, `dependencies` | Job | Files passed between jobs, and job order (next sections) |
| `rules`, `when`, `allow_failure`, `environment`, `resource_group` | Job | Whether, when and where a job runs (gating section) |

Execution rules worth memorising:

- If `stages` is not defined, the stages are `.pre`, `build`, `test`, `deploy`, `.post`. `.pre` always runs first and `.post` last without being listed; a pipeline that contains only `.pre` or `.post` jobs does not run.
- Jobs of the same stage run in parallel (given enough runners); the next stage starts when the jobs of the previous stage have **completed successfully**. A failed job stops the later stages unless it has `allow_failure: true`.
- When a command of `script` returns a non-zero exit code, the job fails and the following commands are not executed. That is how every lint, test and validation tool gates a pipeline: through its exit code.
- `after_script` runs after `before_script` and `script`, also when the job is cancelled or fails with a script failure. It runs in a new shell (variables exported in `script` are gone), has its own timeout (5 minutes by default) and, by default, **does not change the job result**: a failing `after_script` leaves a successful job successful, unless the variable `AFTER_SCRIPT_IGNORE_ERRORS` is `false`. It does not run by default when the job reaches its timeout: a shorter `RUNNER_SCRIPT_TIMEOUT` keeps time for it (`RUNNER_AFTER_SCRIPT_TIMEOUT` changes the 5 minutes).
- A job value replaces the `default` value; the two are not merged (a job with its own `image` ignores `default:image`).

> **Exam trap.** Defining `stages` replaces the default list. A job without `stage:` is still placed in `test`, so with `stages: [build, prevalidation, deploy, post-validation]` every job needs an explicit `stage`.

<!-- section: four-stages | objectives: 2.3.1 -->
## The four stages of a network automation pipeline

| Stage | Purpose | Typical jobs for network automation |
| --- | --- | --- |
| **build** | Produce what later jobs use, the same way every time | Install pinned dependencies (`ansible-galaxy collection install -r requirements.yml`, `pip install -r requirements.txt`, `terraform init`); render configurations from templates or from resource-module `state: rendered`; build the toolchain image |
| **prevalidation** | Prove the change is correct **before** production is touched | Syntax and style (`ansible-lint`, `ansible-playbook --syntax-check`, `terraform fmt -check`, `terraform validate`); unit tests of custom code (`pytest --junitxml=report.xml`); inventory and reachability (`pyats validate testbed testbed.yaml --connect`); dry run against production (`ansible-playbook --check --diff`, `terraform plan -out=tfplan`); full test in a CML lab (chapter 24) |
| **deploy** | Apply the change to production | `ansible-playbook site.yml`, `terraform apply tfplan`, controller API calls; usually manual and limited to the default branch |
| **post-validation** | Prove production is in the intended state **after** the change | pyATS job (`pyats run job ... --testbed-file ...`, exit code 0 only at 100 % success), before/after snapshots and diff (chapter 33), idempotence re-run expecting `changed=0` (a run with `changed` tasks still returns 0, so the job must check the recap), `terraform plan -detailed-exitcode` expecting exit code 0 (no drift) |

The order is the point of the design: cheap checks that touch nothing (lint, validate, unit tests) run first, the read-only dry run against real devices next, the change last, then the verification. A problem found in prevalidation costs a red pipeline; the same problem found after deploy costs an outage.

> **Exam tip.** Ask "does this job change a device?" Only the deploy stage may answer yes. `--check --diff`, `terraform plan`, `pyats validate testbed --connect` and `state: rendered` read or simulate; they belong to prevalidation. A pyATS job or a drift check that runs after the change is post-validation.

<!-- section: complete-pipeline | objectives: 2.3.1 -->
## A complete pipeline for an Ansible solution

The repository has `site.yml` (switch port and OSPF configuration with `cisco.ios` resource modules), `render.yml` (the same data with `state: rendered`, no device connection), `requirements.yml` (collections), `inventory/production.yml`, `testbed/production.yaml` and pyATS tests in `tests/`.

```yaml
stages:
  - build
  - prevalidation
  - deploy
  - post-validation

default:
  image: registry.example.com/netops/automation:2.4.1
  tags:
    - netops

build:
  stage: build
  script:
    - ansible-galaxy collection install -r requirements.yml -p ./collections
    - ansible-playbook render.yml
  artifacts:
    paths:
      - collections/
      - build/
    expire_in: 1 week

lint:
  stage: prevalidation
  needs: [build]
  script:
    - ansible-playbook site.yml -i inventory/production.yml --syntax-check
    - ansible-lint site.yml

unit-tests:
  stage: prevalidation
  needs: []
  script:
    - pytest --junitxml=report.xml
  artifacts:
    when: always
    reports:
      junit: report.xml

dry-run:
  stage: prevalidation
  needs: [build]
  script:
    - pyats validate testbed testbed/production.yaml --connect
    - ansible-playbook site.yml -i inventory/production.yml --check --diff

deploy-production:
  stage: deploy
  script:
    - ansible-playbook site.yml -i inventory/production.yml
  environment: production
  resource_group: production
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
      when: manual

verify-production:
  stage: post-validation
  script:
    - pyats run job tests/ospf_job.py --testbed-file testbed/production.yaml --html-logs reports/
  artifacts:
    when: always
    paths:
      - reports/
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
```

How it runs:

1. **build** installs the collections next to the playbooks (`-p ./collections` adds `ansible_collections` to the path, the layout Ansible finds beside a playbook) and renders the intended configuration into `build/`. Both directories become artifacts, so every later job uses exactly these collection versions.
2. **prevalidation** runs three jobs in parallel. `unit-tests` has `needs: []`, so it starts as soon as the pipeline is created, without waiting for `build`. `lint` and `dry-run` start as soon as `build` finishes and download its artifacts (`needs` downloads artifacts of the listed jobs by default).
3. **deploy** exists only in pipelines for the default branch. Its rule says `when: manual`, which inside `rules` makes a **blocking** manual job: the pipeline waits at this stage until someone runs it. `resource_group: production` makes sure two pipelines never deploy at the same time; `environment: production` records the deployment in GitLab.
4. **post-validation** runs after the manual deploy has succeeded. `pyats run job` returns 1 if any test is not passed, which fails the job; `artifacts:when: always` keeps the HTML logs even then.

On a feature branch the same file produces a two-stage pipeline (build, prevalidation): developers get the lint, tests and dry run on every push, production is untouched.

<!-- section: passing-files | objectives: 2.3.1 -->
## Passing files between jobs: artifacts, cache, needs

Each job starts in a fresh environment: files created by one job are not visible to the next unless they are passed explicitly.

| | Artifacts | Cache |
| --- | --- | --- |
| Use for | Results of a job that later jobs or people need: rendered configs, plan files, reports, logs | Downloaded dependencies reused between pipelines: pip cache, packages |
| Stored | In GitLab, downloadable from the job page | Where the runner is installed (or a distributed cache) |
| Scope | Later stages of the same pipeline (and downloads afterwards) | Later pipelines and jobs with the same `cache:key` |
| Guarantee | Present unless expired | Best effort: a job must work without it |
| Lifetime | `expire_in` (`never` keeps them); without it, the instance-wide setting applies, 30 days in the GitLab documentation | Until the cache is cleared or the key changes |
| Keywords | `artifacts:paths`, `when` (`on_success` default, `on_failure`, `always`), `expire_in`, `reports:junit` | `cache:key` (default key `default`), `cache:paths`, `cache:policy` (`pull-push` default, `pull`, `push`) |

Which artifacts a job receives:

- Without `dependencies` or `needs`: the artifacts of **all jobs of earlier stages**.
- `dependencies: [build]`: only those of `build` (which must be in an earlier stage); `dependencies: []`: none.
- `needs: [build]`: the job starts as soon as `build` finishes (it ignores stage order) and downloads only the artifacts of the jobs it needs; `needs: [{job: build, artifacts: false}]` keeps the order without the download. `needs` may point to a job of the same stage, and accepts up to 50 jobs. GitLab advises against combining `dependencies` and `needs` in one job.

A Terraform variant shows why artifacts matter: the plan reviewed in prevalidation is the one applied in deploy.

```yaml
plan:
  stage: prevalidation
  script:
    - terraform init -input=false
    - terraform validate
    - terraform plan -input=false -out=tfplan
  artifacts:
    paths:
      - tfplan
    expire_in: 1 day

apply:
  stage: deploy
  script:
    - terraform init -input=false
    - terraform apply -input=false tfplan
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
      when: manual

drift-check:
  stage: post-validation
  needs: [apply]
  script:
    - terraform init -input=false
    - terraform plan -input=false -detailed-exitcode
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
```

`-input=false` stops Terraform from prompting, which would hang a job. `terraform apply tfplan` applies the saved plan without asking for confirmation. In `drift-check`, `-detailed-exitcode` returns 0 when the devices match the configuration, 2 when changes are still pending (the job fails), 1 on error. `apply` has no `needs`, so it waits for the whole prevalidation stage and still downloads `tfplan`. The state must live in a remote backend so that the three jobs share it. HashiCorp warns that a saved plan contains the full configuration and variable values in clear text: keep its `expire_in` short and treat it as sensitive.

> **Exam trap.** `needs: [plan]` on `apply` would ignore the stage order: the deployment could start while another prevalidation check is still running, or after it has failed. On a deploy job, use no `needs`, or list every prevalidation job.

> **Exam trap.** Cache is not a way to pass the plan or the rendered configurations to the next stage: it may be missing, and protected and unprotected branches do not share it by default. Results go in artifacts, dependencies in cache.

<!-- section: gating-rules | objectives: 2.3.1 -->
## Controlling when jobs run: rules, manual jobs, environments

`rules` are evaluated in order when the pipeline is created; the first matching rule decides, and **if no rule matches, the job is not added**. A rule matches on `if` (variable expression), `changes` (files modified) or `exists` (files present), and sets `when`: `on_success` (default), `manual`, `delayed`, `always` or `never`.

| Requirement | Rule |
| --- | --- |
| Deploy only from the default branch | `if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH` |
| Run in merge request pipelines | `if: $CI_PIPELINE_SOURCE == "merge_request_event"` |
| Run the Terraform jobs only when Terraform files change | `changes:` with `terraform/**/*` |
| Never run on scheduled pipelines | `if: $CI_PIPELINE_SOURCE == "schedule"` with `when: never`, placed before the other rules |
| Whole pipeline only for MRs and the default branch | the same `if` lines under `workflow:rules` |

Manual jobs are the approval gate of GitLab CE (protected environments with approvers are a Premium feature):

| Where `when: manual` is written | Default `allow_failure` | Effect |
| --- | --- | --- |
| Inside `rules` | `false` | **Blocking**: the pipeline stops at that stage until someone runs the job; later stages wait |
| At job level | `true` | **Optional**: the pipeline continues and can succeed without the job ever running |

> **Exam trap.** With a job-level `when: manual` on the deploy job, the post-validation stage runs immediately and "validates" a network that was never changed. Write `when: manual` inside `rules`, or add `allow_failure: false`, so that post-validation waits for the deployment.

A job that fails with `allow_failure: true` counts as successful for the jobs that follow, so a rollback job with `when: on_failure` does not start because of it.

Other gating keywords: `environment: production` records deployments per environment; `resource_group` lets only one job of the group run at a time across pipelines (two merges in a row cannot push configurations to the same routers simultaneously); `retry` re-runs a failed job up to 2 more times (default 0); `timeout` caps a job's duration within the runner's limit.

<!-- section: secrets-in-pipelines | objectives: 2.3.1 -->
## Credentials and variables in the pipeline

Device passwords, API tokens and the CML credentials are **project CI/CD variables** (Settings → CI/CD → Variables), never values in `.gitlab-ci.yml`, which is committed to Git.

| Setting | Effect |
| --- | --- |
| Visibility: Masked (default since GitLab 18.3) or Masked and hidden | Value replaced in job logs |
| Protect variable | Only available in pipelines on protected branches or protected tags |
| Type: File | The variable holds a path to a temporary file containing the value, for tools that read a file (a CA certificate, a key) |

A protected variable for production credentials, plus a protected default branch, ensures that only reviewed code that reached `main` can log in to production; a pipeline on a feature branch simply does not receive the value. Variables defined in the project settings take precedence over variables written in `.gitlab-ci.yml`, and a job's own `variables` override the global ones of the file. Do not write secrets into artifacts: anyone who can see the pipeline can download them.

<!-- section: key-points -->
## Key points

- `.gitlab-ci.yml` at the repository root; jobs run on runners selected by `tags`, inside `image`.
- Default stages `.pre`, `build`, `test`, `deploy`, `.post`; jobs of one stage in parallel; next stage after success; a job without `stage` goes to `test`; a non-zero exit code fails the job.
- Build: pinned dependencies and rendered configs as artifacts. Prevalidation: lint, syntax check, unit tests, `pyats validate testbed --connect`, `--check --diff`, `terraform plan -out`. Deploy: apply, manual, default branch. Post-validation: `pyats run job`, snapshots and diff, `changed=0`, `plan -detailed-exitcode` = 0.
- Artifacts pass results to later stages (`expire_in` sets their lifetime); cache speeds up dependency downloads and is not guaranteed.
- `needs` starts a job early and downloads only the needed jobs' artifacts; `needs: []` starts at pipeline creation; a deploy job with `needs` can bypass the other checks; `dependencies` filters artifacts from earlier stages.
- `rules`: first match wins, no match = job not added. `when: manual` in `rules` blocks; at job level it is optional (`allow_failure: true`).
- `resource_group` serialises deployments; `after_script` does not change the job result by default; `artifacts:when: always` keeps logs of failed jobs.
- Secrets in masked, protected CI/CD variables; saved Terraform plans and artifacts are sensitive.
