Topic 2.1 asks you to **describe** infrastructure as code (IaC) and GitOps, not to write a pipeline. The questions give a situation in a data center fabric and ask which principle is respected or broken, where the truth is stored, or what happens to a change made by hand. The two terms are not synonyms. IaC says that the infrastructure is described in files that a tool applies. GitOps adds rules on where those files live and who applies them, and when. Git commands and GitLab pipeline syntax are assumed from AUTOCOR.

<!-- section: iac-principles | objectives: 2.1.1 -->
## What makes infrastructure "code"

A folder of Python scripts is not yet infrastructure as code. Four properties make the difference:

| Property | Meaning | Data center example |
| --- | --- | --- |
| Declarative | The files describe the result, not the steps | "VLAN 100 exists, its name is WEB, its VNI is 10100" |
| Idempotent | Applying the same files twice changes nothing the second time | A second run reports no change |
| Versioned | Each state of the files has an author, a date and a reason | A merge request that references the change ticket |
| Reproducible | The same files build the same fabric elsewhere | The test fabric and the production fabric differ by variables only |

**Declarative and imperative.** An imperative script says "create VLAN 100, then map the VNI". Run twice, it can fail or create a duplicate, and it never removes what you no longer want. A declarative definition gives the end state, and the tool computes the difference. Some work remains a sequence by nature, such as a software upgrade; use an ordered procedure for it.

| Tool on Cisco data center platforms | Style | Where the last known state is |
| --- | --- | --- |
| Terraform with `CiscoDevNet/nxos` or `CiscoDevNet/aci` | Declarative | In a **state file**, compared with the real objects at each plan |
| Ansible resource modules (`cisco.nxos`), `cisco.aci` modules with `state` | Each task is declarative, the playbook runs in order | On the device itself: read at each run |
| Python with `ncclient`, NX-API or gNMI | What you write | Wherever your code puts it |
| NX-OS `configure replace` | Declarative for a complete configuration file | The running configuration |

**Data apart from logic.** Engineers change the data often (VLANs, interfaces, EPGs) and the logic rarely (templates, modules, playbooks). Keep them in separate files. Cisco's own Network as Code approach is built on this idea: YAML files hold the desired state, and Terraform modules translate it.

```text
fabric-dc1/
  data/
    vlans.yaml          # what the network must be
    leaf101.yaml
  modules/              # how it is built, rarely modified
  tests/                # checks before and after a change
  .gitlab-ci.yml
```

> **Exam trap.** A nightly backup of `show running-config` in Git is version control, not infrastructure as code. The files follow the device; in IaC the device follows the files.

<!-- section: desired-actual-drift | objectives: 2.1.1 -->
## Desired state, actual state and drift

Three views of the same VLAN can disagree:

| View | Where | Changes when |
| --- | --- | --- |
| Desired state | Git repository | A merge request is merged |
| Recorded state | Terraform state file (no equivalent in Ansible) | Terraform applies or refreshes |
| Actual state | Switch, APIC or Nexus Dashboard | Anything writes to it, a person included |

**Drift** means that the actual state has moved away from the desired state. Typical causes are a CLI change during an incident, a second tool that writes to the same objects, or a deployment that failed halfway.

A Terraform plan with a detailed exit code turns drift into something that a program can test. Here the desired state contains a VLAN that is not deployed (the built-in `terraform_data` resource stands for the VLAN, output shortened):

```text
$ terraform plan -detailed-exitcode
  # terraform_data.vlan["120"] will be created
Plan: 1 to add, 0 to change, 0 to destroy.
$ echo $?
2
```

Exit code **0** means no difference, **1** an error, **2** a difference.

What each method can see is a classic question:

| Method | Detects a modified object that it manages | Detects an object that somebody added |
| --- | --- | --- |
| `terraform plan` | Yes | **No**: an object that is not in the state is unknown to Terraform |
| Ansible check mode, `state: merged` | Yes, if the attribute is in the task | No |
| Ansible check mode, `state: overridden` | Yes | Yes, for the resource of that module |
| Comparison of the complete intended and running configurations | Yes | Yes |

Cisco Nexus Dashboard compares the switches of its fabrics with its own intent, and marks a switch Out-of-Sync when a change **conflicts** with it. By default, it ignores most of the additional configuration that the intent doesn't mention; strict configuration compliance also covers that. It deploys no correction automatically: a user deploys the pending configuration. If a fabric belongs to a controller, automate the controller, not its switches.

> **Exam trap.** "The plan shows no changes, but VLAN 666 is on the switch" is not a Terraform bug. Nobody declared or imported that VLAN, so Terraform does not manage it. The opposite case: a VLAN that is declared but not imported is a new object for Terraform, so the plan proposes to create it although it exists.

<!-- section: gitops-principles | objectives: 2.1.1 -->
## The four GitOps principles

The OpenGitOps project, version 1.0.0, defines a GitOps system by four principles on its desired state:

| Principle | Text in short | In a data center fabric |
| --- | --- | --- |
| 1. Declarative | The desired state is expressed declaratively | YAML or HCL for VLANs, VRFs, EPGs; not a list of CLI steps |
| 2. Versioned and immutable | It is stored with immutability and a complete history | Protected `main` branch, no forced push, changes by merge request |
| 3. Pulled automatically | Software agents pull the desired state from the source | An agent near the fabric reads the repository |
| 4. Continuously reconciled | Agents observe the actual state all the time and try to apply the desired state | A change made by hand is noticed and corrected without a new commit |

Words that the definition uses:

- The **state store** keeps the immutable versions of the desired state. Git is the usual one, but any system with history, access control and audit can do it.
- **Reconciliation** makes the actual state match the desired state. It starts whenever the two diverge, for either reason: a new commit, or drift.
- **Continuous** means that reconciliation keeps happening. It does not mean instantaneous.

| Situation | IaC | Version control | GitOps |
| --- | --- | --- | --- |
| Playbooks on an engineer's laptop, run by hand | Partly: no shared history | No | No |
| Playbooks in Git, run by hand after a review | Yes | Yes | No: nothing is automatic |
| A pipeline applies `main` after each merge | Yes | Yes | Partly: principles 1 and 2, but a push, and no correction of drift between merges |
| An agent pulls `main` and corrects drift | Yes | Yes | Yes |

> **Exam trap.** "We use GitOps because our playbooks are in Git" confuses the store with the method. Ask what happens when somebody changes a switch by hand and nobody commits anything. If the answer is "nothing until the next merge", principle 4 is missing.

<!-- section: push-pull | objectives: 2.1.1 -->
## Push and pull

| | Push | Pull |
| --- | --- | --- |
| Who starts the change | The CI/CD pipeline, on an event such as a merge | An agent, on its own schedule, in a loop |
| Who holds the credentials of the fabric | The pipeline (CI/CD variables or a vault) | The agent, inside the management network |
| Network access | The runner must reach the switches, the APIC or Nexus Dashboard | The agent must reach Git; no inbound access from the CI platform |
| Drift between two commits | Not seen, unless you schedule a check | Seen at the next loop |
| Risk to control | Stolen pipeline credentials; a runner with wide access | An automatic correction at a bad moment |

NX-OS switches do not run a GitOps agent of their own. In a data center the agent is a program on a server or in a container that pulls the repository and calls Terraform, Ansible or a controller API.

Many network teams choose a middle way: a pipeline that pushes after a merge, a runner **inside** the management network, and a **scheduled** job that looks for drift. The schedule brings the result closer to principle 4, and a person still decides on the correction. This is the shape of such a pipeline:

```yaml
stages: [validate, deploy, drift]

default:
  image: registry.example.com/dc-iac:1
  tags: [dc1-management]
  before_script:
    - terraform init -input=false

validate:
  stage: validate
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
  script:
    - terraform validate
    - terraform plan -input=false

deploy:
  stage: deploy
  resource_group: dc1
  environment: dc1
  rules:
    - if: $CI_PIPELINE_SOURCE == "push" && $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
      when: manual
  script:
    - terraform apply -input=false -auto-approve

drift:
  stage: drift
  resource_group: dc1
  rules:
    - if: $CI_PIPELINE_SOURCE == "schedule"
  script:
    - terraform plan -input=false -detailed-exitcode
```

- `resource_group` prevents two jobs of the same group from running at the same time, so a drift check never reads a fabric in the middle of a deployment.
- `deploy` computes a new plan. If the fabric changed after the review, it can differ from the plan that the reviewers read. To apply exactly that plan, save it with `terraform plan -out` and give the file to `terraform apply`.
- The `drift` job fails on exit code 2, and the failure is the alert. It changes nothing.
- A scheduled pipeline runs with the permissions of the owner of the schedule: when that account is blocked, the schedule can become inactive, and no pipeline with the source `schedule` appears any more. A maintainer must take ownership of it.
- The Terraform state must be in a shared backend with locking, not in the runner and not in Git. State and saved plans can contain secrets in clear text.

> **Exam tip.** Requirements that point to pull: "no inbound connection to the management network", "the CI platform must not hold device credentials", "manual changes are corrected automatically". Requirements that point to push: "deploy only in the approved window", "a person approves each deployment".

<!-- section: change-rollback | objectives: 2.1.1 -->
## The life of a change, and the way back

1. An engineer creates a branch and edits **data**, for example one more VLAN in `vlans.yaml`.
2. The merge request starts the checks: syntax (schema), rules on the meaning of the data (VLAN in range, unique VNI), and a plan. Reviewers read the plan as well as the file.
3. A second person approves. The branch is protected, so nobody can push to it directly.
4. The merge changes the desired state. The pipeline or the agent applies it.
5. Tests after the change compare the network with what was expected: VLAN active, neighbors up, no new errors.

| Situation | Right reaction | Wrong reaction |
| --- | --- | --- |
| The last change causes an incident | `git revert` of the merge, then the normal pipeline | Correct the switch only: the next run brings the problem back |
| Somebody had to use the CLI at 3 a.m. | Put the change in Git the next day, or let the automation remove it | Leave the difference in place |
| The change cut the management access | A protection on the device: `configure replace` with `commit-timeout`, or a NETCONF confirmed commit | Rely on `git revert`: the pipeline cannot reach the switch any more |
| Two teams manage the same VRF, which appears and disappears with their runs | One owner for each object, in one repository | Two tools that undo each other's work |

A revert creates a **new** desired state, equal to the old one; the history keeps both commits. An object that was destroyed is created again, but learned state, such as MAC and ARP tables, must be learned again.

To see who owns an object on the APIC, look at its annotation: the `cisco.aci` modules write `orchestrator:ansible` by default.

**Secrets** never go into the repository, even a private one. The pipeline or the agent reads them at run time from a vault or from protected variables. If a password was committed, change the password: a revert leaves it in the history.

<!-- section: key-points -->
## Key points

- IaC: declarative, idempotent, versioned, reproducible; data separated from logic. A backup of configurations in Git is not IaC.
- Drift is a gap between the actual and the desired state. `terraform plan -detailed-exitcode` returns 0, 1 (error) or 2 (difference), and does not see objects it does not manage.
- GitOps: declarative, versioned and immutable, pulled automatically, continuously reconciled. Git alone is not enough.
- Reconciliation starts with any divergence, not only with a commit; continuous does not mean instantaneous.
- Push: the pipeline holds the credentials and acts on events. Pull: an agent near the fabric reads Git and corrects drift.
- One owner per object: if Nexus Dashboard manages the fabric, automate Nexus Dashboard, not the switches behind it.
- Go back with `git revert` and a normal deployment; keep a rollback on the device for the case where access is lost.
