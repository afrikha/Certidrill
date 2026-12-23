Detection rules, playbooks, server images and firewall rules are more and more often delivered like software: a file in a repository, tests, an approval, an automatic deployment. Topic 4.11 asks you to describe the components of a CI/CD pipeline, topic 4.12 to apply DevOps principles to a situation, and topic 4.13 to describe Infrastructure as Code (IaC). Cisco names no tool. GitLab CI/CD, Terraform and Ansible appear here as examples; the exam tests the principles.

<!-- section: pipeline-components | objectives: 4.11.1 -->
## The components of a pipeline

A pipeline turns a change in the source code into a tested and deployed version, in the same way every time.

| Component | Role | Security question |
| --- | --- | --- |
| Source repository | Holds code, tests, configuration and the pipeline definition | Who can merge into the main branch? |
| Trigger | Starts the pipeline: a push, a merge request, a schedule, a person | Can an outside contribution start a job that sees secrets? |
| Runner (agent) | Machine or container that executes the jobs | Is it isolated, up to date, cleaned after each job? |
| Stages and jobs | Jobs run commands; stages order them | Does a failed check really stop the next stage? |
| Automated tests | Unit, integration, security | Is somebody looking at the results? |
| Artifact | The result of the build: package, image, rule bundle. Not a **cache**, which only speeds up jobs and may be missing | Is what we deploy exactly what we tested? |
| Artifact repository or registry | Stores the versions | Signed? Scanned? Who can replace a version? |
| Environments | Test, staging, production | Same process everywhere, separate credentials? |
| Approval gate | A person authorizes the next step | Is the approver someone other than the author? |
| Secrets store | Gives credentials to the jobs | Masked in the logs, limited to protected branches? |
| Feedback | Result to the author, monitoring after deployment | How do we know, and how do we go back? |

The security checks fit at different points, because each one needs something different:

| Check | Needs | Finds |
| --- | --- | --- |
| Secret scanning | The commits | Keys and tokens committed by mistake |
| SAST | The source code | Dangerous code, without running it |
| SCA | The list of dependencies, indirect ones included | Known vulnerabilities in third-party components |
| Image scan | The built image | Vulnerable packages in the image |
| DAST | A **running** application, so a test environment | Faults visible from outside |

NIST SP 800-204D recommends running SAST and DAST in the pipelines, evaluating dependencies with SCA, blocking secrets when code is pushed, and being able to refuse an artifact that the trusted build process didn't produce.

> **Exam trap.** DAST can't run before deployment to a test environment: it needs a running application. SAST and SCA can run on every commit.

<!-- section: read-pipeline | objectives: 4.11.1 -->
## Reading a pipeline file

```yaml
stages: [build, test, staging, production]

build-image:
  stage: build
  script:
    - docker build -t "$CI_REGISTRY_IMAGE:$CI_COMMIT_SHORT_SHA" .
    - docker push "$CI_REGISTRY_IMAGE:$CI_COMMIT_SHORT_SHA"

unit-tests:
  stage: test
  script:
    - ./ci/run-tests.sh

dependency-scan:
  stage: test
  allow_failure: true
  script:
    - ./ci/scan-dependencies.sh --fail-on high

deploy-staging:
  stage: staging
  environment: staging
  script:
    - ./ci/deploy.sh staging "$CI_COMMIT_SHORT_SHA"

deploy-production:
  stage: production
  environment: production
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
      when: manual
  script:
    - ./ci/deploy.sh production "$CI_COMMIT_SHORT_SHA"
```

In GitLab CI/CD, jobs of the same stage run in parallel, and a stage starts when the jobs of the previous stage have succeeded. If a job fails, later stages don't start, but the running jobs of the same stage continue. Exception: a job with `needs` starts as soon as the jobs in its list have succeeded, even if a scan of an earlier stage is still running or has failed. So:

- `unit-tests` and `dependency-scan` run together, after the build.
- `allow_failure: true` turns the scan into **information**: a high vulnerability gives a warning, and the deployment continues. To make it a gate, remove this line.
- The same image, identified by the commit, goes to staging and to production. It isn't rebuilt.
- Production waits for a person (`when: manual`) and exists only for the main branch: this is continuous **delivery**, not continuous **deployment**. Without `when`, the rule would use `on_success`: the job would start by itself after the success of the earlier stages.
- An older pipeline that ends last can replace a newer version, unless outdated deployments are refused.

A green pipeline proves that the checks which exist have passed. It doesn't prove that the code is safe, that the scanner covers this language, or that production still matches.

| Practice | What is automatic | Last step to production |
| --- | --- | --- |
| Continuous integration (CI) | Merge often, build and test each change | Not included |
| Continuous delivery | CI, plus a version always **ready** to be released | A decision |
| Continuous deployment | Everything | No manual step: each change that passes goes live |

The pipeline itself is a target: it holds production credentials and its output is trusted. Protect it with reviewed changes to the pipeline file, isolated runners, short-lived credentials limited to one environment, dependencies and images pinned by digest rather than by a movable tag, and signed artifacts. GitLab replaces a masked variable by `[MASKED]` in job logs, and warns that masking doesn't stop somebody who can change the job.

> **Exam trap.** When a pipeline deployed vulnerable code "although the scanner found the problem", look at the gate, not at the scanner: `allow_failure`, a threshold set too high, a command that hides the exit code of the scan (`|| echo`), or a scan placed after the deployment.

<!-- section: devops-principles | objectives: 4.12.1 -->
## Applying DevOps principles

DevOps brings development and operations together around the same goal: deliver small changes often, safely, and learn from production. DevSecOps adds security to the same flow instead of a control at the end.

| Principle | In practice | Situation it corrects |
| --- | --- | --- |
| Small batches | Merge into the main branch at least daily, short-lived branches. A **feature toggle** hides unfinished work in production | A quarterly release nobody can analyze when it fails |
| Everything in version control | Code, tests, configuration, scripts, detection rules | "Who changed this rule, and why?" |
| Automation of repeated work | Build, tests, deployment, evidence | Manual steps forgotten at night |
| Fast feedback | Tests within minutes, alerts to the team that made the change | Faults discovered by customers |
| A broken build comes first | The team repairs or reverts before other work | A pipeline that everyone ignores |
| Build once, deploy the same package everywhere | Environment settings kept apart from the package | "It worked in staging" |
| Shared responsibility | Developers, operations and security share objectives and alerts | Tickets passed from team to team |
| Security early (shift left) | Approved libraries and tools, tests in the pipeline, security present at design | A blocking audit the day before release |
| Peer review | Someone other than the author approves, recorded in the tool | A weekly committee that approves without reading |
| Learning without blame | Post-incident review of the process, actions followed up | The same incident every month |

DORA's research measures delivery with five metrics:

| Group | Metric | Definition |
| --- | --- | --- |
| Throughput | Change lead time | From the commit to running in production |
| Throughput | Deployment frequency | Deployments over a period |
| Throughput | Failed deployment recovery time | Time to recover from a deployment that needs immediate intervention |
| Instability | Change fail rate | Share of deployments that need immediate intervention |
| Instability | Deployment rework rate | Share of deployments that are unplanned and caused by a production incident |

Read them together. Frequency that rises while the change fail rate also rises means that the tests or the batch size need work, not that the team should stop deploying. Share all the metrics between the teams, and compare an application with its own past, not with another one.

A database change follows the same idea of small steps (**expand and contract**): add the new structure, write to both, and remove the old one in a later change. The previous version still works in between.

**Applied to the SOC: detection as code.** Each detection rule is a file with its author, its purpose and its test data. A merge request starts a syntax check, then a test on events that must match and events that must not. A second analyst reviews it. The rule goes first to a test index or to alert-only mode, then to production, and its false positive rate is watched. If it floods the analysts, reverting the commit restores the previous version.

> **Exam trap.** DevOps doesn't remove separation of duties. Peer review plus an automated, recorded pipeline provides it: the author can't deploy alone, and each step leaves evidence. An answer that gives every developer permanent production administrator rights "to go faster" is wrong.

> **Exam tip.** For "the team wants fewer failed releases", choose smaller changes with automated tests and a quick way back, before heavier approval. DORA lists the reliance on a central change board to catch errors as a common pitfall.

<!-- section: iac-principles | objectives: 4.13.1 -->
## Infrastructure as Code: principles

IaC describes servers, networks, access rules and settings in files that a tool applies, instead of manual actions in a console.

| Principle | Meaning | Benefit for security |
| --- | --- | --- |
| Versioned source of truth | The repository describes the expected state | History, review, attribution of each change |
| Declarative description | You state the **result**; the tool finds the actions | Readable and comparable with reality |
| Idempotence | Applying the same definition again changes nothing | Can run often, repairs differences |
| Repeatability | Same files, same environment | Test equals production, fast rebuild after an incident |
| Preview before change | A plan shows what will be created, changed, destroyed | Review before the effect |
| Reusable modules | Approved building blocks | Hardening done once, applied everywhere. Pin the exact version: Terraform's lock file covers providers, not remote modules |
| Immutable infrastructure | Replace a server by a new version instead of modifying it | No accumulated changes, simple way back |
| Automated checks | Policies tested on the files | A public storage or an open port refused before it exists |

**Declarative** or **imperative**: "port 22 is open only to 10.20.0.0/24" describes a state; "add this rule, then delete that one" is a list of steps. An imperative script run twice can create a duplicate or fail, unless its author handled that case.

Idempotence is visible in this Ansible task, which sets one line of an SSH configuration:

```yaml
- name: Baseline for administration hosts
  hosts: admin_hosts
  become: true
  gather_facts: false
  tasks:
    - name: Refuse direct root logins over SSH
      ansible.builtin.lineinfile:
        path: /etc/ssh/sshd_config
        regexp: '^#?PermitRootLogin'
        line: PermitRootLogin no
```

```text
# first run
admin1    : ok=1    changed=1    unreachable=0    failed=0    skipped=0    rescued=0    ignored=0
# second run
admin1    : ok=1    changed=0    unreachable=0    failed=0    skipped=0    rescued=0    ignored=0
```

Without `gather_facts: false`, the collection of facts would count as one more `ok`. `changed=0` proves that the line was already correct. It doesn't prove that the SSH service uses it: the service must reload its configuration, a step missing from this playbook. A **handler** does this: it runs only when a task that notifies it reports a change, so a handler added later doesn't catch up on an earlier change. To preview, `--check` simulates and `--diff` shows the lines before and after. A `shell` task is normally skipped in the simulation, so the preview says nothing about it. If a third run shows `changed=1`, something or someone modified the file in between.

<!-- section: drift-state | objectives: 4.13.1 -->
## Drift, state and way back

**Drift** is the difference between the described state and the real one, often after an urgent change in the console. Terraform keeps a **state** file that links its definitions to the real resources. `terraform plan` reads the real objects, compares and proposes actions, without carrying them out:

```text
  # aws_vpc_security_group_ingress_rule.admin_ssh will be updated in-place
  ~ resource "aws_vpc_security_group_ingress_rule" "admin_ssh" {
      ~ cidr_ipv4              = "0.0.0.0/0" -> "10.20.0.0/24"
        id                     = "sgr-0f1e2d3c4b5a69788"
        # (8 unchanged attributes hidden)
    }

Plan: 0 to add, 1 to change, 0 to destroy.
```

Read `current -> described`. SSH is open to the whole internet today, and the code wants 10.20.0.0/24.

- **Proves**: the known state of the rule differs from the code.
- **Does not prove**: who changed it, whether the code or the console is right, or that nobody used the opening.
- **Next**: if the code hasn't changed recently, somebody modified the rule by hand. Find the author in the cloud audit logs and look for connections during the exposure. Then apply the plan to close the port, or put the change into the code if it was legitimate.

A plan covers only the resources in the code and in the state: something created by hand doesn't appear. `-refresh-only` updates the state, never the code. After a review, apply the **saved** plan that was approved, not a new one.

In a plan, `+` creates, `-` destroys, `~` changes in place and `-/+` **replaces**: destroys, then creates. Look for the last one on a database or a server under investigation, because the data or the evidence disappears with it.

| Risk | Protection |
| --- | --- |
| The state file contains secret values in plain text, even those marked `sensitive` | Remote storage, encryption, restricted access, never in Git |
| Two people apply at the same time | State locking |
| A secret written in the code | Reference to a secrets manager, secret scanning |
| An error copied to 200 servers | Review, plan, test environment, progressive deployment |
| The tool's account can do everything | A role per environment, short-lived credentials, use through the pipeline only |

**Way back.** Reverting the commit and applying again restores the described configuration. It doesn't restore deleted data: that needs a backup. NIST SP 800-204D asks for changes to go through the repository rather than being made by hand at runtime, so that commits remain the single source of truth. For drift, it leaves two options: resynchronize automatically, or notify and correct by hand.

> **Exam trap.** Correcting drift only in the console brings the problem back: the next deployment applies the code again. An emergency change made by hand must be copied into the repository the same day.

> **Exam trap.** During an incident, automatic resynchronization can erase traces or undo a containment rule added by hand. Suspend it for the resources concerned, or make the containment itself through the code.

<!-- section: key-points -->
## Key points

- Pipeline: repository, trigger, runner, stages and jobs, tests, artifact, registry, environments, approval, secrets, feedback.
- SAST reads source code, SCA dependencies, DAST a running application. A check that can't stop the pipeline is information, not a gate.
- Continuous delivery keeps a version ready and a person decides; continuous deployment has no manual step.
- Build once, then promote the same artifact.
- DevOps: small batches, version control, automation, fast feedback, shared responsibility, learning without blame. DORA: three throughput and two instability metrics.
- Detection as code applies the same method to SIEM rules: file, tests, review, progressive deployment, revert.
- IaC: versioned, declarative, idempotent, repeatable, previewed. `changed=0` means that the described state was already there.
- Drift: investigate before correcting, then correct in the code. The state file is sensitive data. Reverting code doesn't restore data.
