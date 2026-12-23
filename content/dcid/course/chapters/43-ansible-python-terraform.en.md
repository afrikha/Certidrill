Ansible, Python and Terraform can all create the same VLAN on the same switch. The design question is different: what happens at the second run, when somebody has changed the switch by hand, when leaf 23 doesn't answer, and when the author leaves the company. This chapter evaluates the three tools of objectives 4.1.4 (Ansible), 4.1.5 (Python) and 4.1.6 (Terraform CLI) with these criteria. DCCOR teaches their commands and files. Chapter 41 covered the APIs that they call, and chapter 47 covers Nexus Dashboard, which can replace them for a complete fabric.

<!-- section: criteria | objectives: 4.1.4, 4.1.5, 4.1.6 -->
## Five questions before the name of a tool

| Question | Why it decides |
| --- | --- |
| Do you describe **a result** or **steps**? | An upgrade is a sequence. A set of VLANs is a result |
| Who remembers what was created? | Deleting what leaves the files needs a memory, or a full comparison with the device |
| What must be reviewed **before** the change? | Some teams need an exact list to approve |
| What happens after a failure in the middle? | No tool in this chapter returns every device to its previous state by itself |
| Who maintains it? | Files that the team can read last longer than a clever program |

Words to know: a **declarative** tool receives the desired state and finds the actions. An **imperative** program receives the actions. An operation is **idempotent** if a second run changes nothing.

> **Exam trap.** Idempotent and declarative aren't synonyms. An Ansible playbook is a list of tasks in order, yet most of its modules are idempotent. A Python script can be idempotent if its author checks the state before each change.

<!-- section: ansible | objectives: 4.1.4 -->
## Ansible: tasks in order, no memory

Ansible reads an inventory and runs the tasks of a playbook, written in YAML. Nothing is installed on the switches: [network modules](https://docs.ansible.com/projects/ansible/latest/network/getting_started/network_differences.html) run on the **control node**, and reach NX-OS by SSH (CLI) or NX-API.

| Design point | Consequence |
| --- | --- |
| No state file | Each run compares with the device. Nothing to store or lock, but no list of what was created |
| `merged`, the default state of resource modules | Adds and updates. What leaves the file **stays** on the switch |
| [`replaced`](https://docs.ansible.com/projects/ansible/latest/network/user_guide/network_resource_modules.html) | Each element named in the task matches the file. The other elements stay as they are |
| `overridden` | The switch matches the file. Everything else of this type is removed, even what another team created |
| Check mode (`--check`) | Modules that support it say what they would change. Tasks that depend on earlier results may give an incomplete picture |
| One tool for servers, switches, UCS and storage | Fewer tools; collections with different quality and versions |

An [execution environment](https://docs.ansible.com/projects/ansible/latest/getting_started_ee/introduction.html), a container image with Ansible, its collections and its Python libraries, gives every engineer the same versions.

**Strong at** ordered operations on existing devices: save the configuration, change, test, continue. **Weak at** complex logic, and at deleting cleanly what is no longer wanted.

**Size of the run and of the error.** [By default](https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_strategies.html), Ansible works on **5** devices at a time (`forks`) and finishes a task on all devices before the next task. The `serial` keyword divides the devices into batches; the last value of a list is repeated. `any_errors_fatal` stops the run after the first failure. [`max_fail_percentage`](https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_error_handling.html) applies to each batch and must be **exceeded**: with 4 devices in the batch, write 49 to stop at 2 failures.

```text
96 leaves, 3 minutes of work for each

5 forks                 96 / 5 = 19.2 -> 20 groups x 3 min = 60 min
24 forks                96 / 24 = 4 groups x 3 min         = 12 min
24 forks, serial: 24    12 min, and a bad change can stop
                        after the first 24 leaves
serial: [1, 5, 30]      1 + 5 + 30 + 30 + 30 leaves: one leaf tests first
```

With `strategy: free`, a slow device doesn't delay the others, but the tasks no longer advance together. A [`rescue` section](https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_blocks.html) handles a failed task, not a device that became **unreachable**. A change that can cut the access needs a return on the switch itself, such as a confirmed commit (chapter 42).

With vPC pairs, separate the two members into two groups that never run together. Otherwise, one batch can contain both, and the two paths of a server change at the same time.

<!-- section: python | objectives: 4.1.5 -->
## Python: anything, at the price of ownership

A Python program calls any API: NX-API with an HTTP library, NETCONF with `ncclient`, Intersight with its SDK. It can join several sources, calculate and decide.

What Ansible and Terraform provide, the author must write: inventory, secrets, parallel connections, retries, idempotency, logs, a dry run. That work is reasonable when the logic itself is the need:

| Good reason | Bad reason |
| --- | --- |
| Compare switch data with an asset database, then open a ticket | "We need 30 VLANs on 40 switches" |
| A calculation that no module offers | Avoid learning YAML |
| A small library reused by the other tools | A script on one engineer's laptop |
| Collect and transform large amounts of data | Replace the reviewed files of the team |

**On-box or off-box.** A script on the switch reacts without the network, for example when an event occurs, but it must be installed and updated on every switch. An off-box script is maintained in one place and needs access to the switches. For new on-box scripts, [NX-OS 10.6(x)](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-n9k-python-api-101x.html) recommends `python3`: Python 2.7 is at its end of support.

**Failure modes.** A script that stops in the middle leaves a part of the change. A new version of a library or of an API changes the result. The answer is the one used for software: version control, tests, code review, fixed versions, a [virtual environment](https://docs.python.org/3/tutorial/venv.html) for each program, a named owner.

> **Exam trap.** "Most flexible" is an argument for Python only if the requirement needs flexibility. When the stem says "network team without programmers", flexibility is a cost.

<!-- section: terraform | objectives: 4.1.6 -->
## Terraform CLI: a plan, and a state to protect

Terraform compares three things: the files, its **state**, and the real objects. A **provider** calls the platform's API: `CiscoDevNet/nxos` through NX-API REST, `CiscoDevNet/aci`, `CiscoDevNet/intersight`.

| CLI step | What it brings to the design |
| --- | --- |
| `terraform init` | Installs the providers; the lock file fixes their versions |
| `terraform plan -out=FILE` | The exact list of creations, changes and deletions, to be approved |
| `terraform apply FILE` | Executes this plan, without another question, on the [same operating system and architecture](https://developer.hashicorp.com/terraform/tutorials/automation/automate-terraform) |
| `terraform plan -detailed-exitcode` | Code 0: no difference; 1: error; 2: differences. A nightly job can detect drift |
| `terraform destroy` | Removes everything that the state contains |

An object removed from the files is removed from the platform at the next `apply`. This suits things with a life cycle: tenants, VRFs, server profiles, test environments.

**The state is the price.** [By default](https://developer.hashicorp.com/terraform/language/state) it is a local file, in clear text, which can contain secrets. For a team:

- store it in a **remote backend** with locking, encryption and access control, not in Git;
- back it up. Without it, Terraform no longer knows that the objects are its own;
- divide it: one state for each fabric or site limits the size of an error, and lets two teams work at the same time. [CLI workspaces](https://developer.hashicorp.com/terraform/cli/workspaces) share one backend, so they don't separate access rights;
- protect the saved plan too, since it contains a copy of the configuration and of the state;
- share values between teams with care: the `terraform_remote_state` data source needs access to the [complete state](https://developer.hashicorp.com/terraform/language/state/remote-state-data).

**Limits.** Terraform ignores what was created outside it, until the object is imported. A partly executed `apply` [isn't rolled back](https://developer.hashicorp.com/terraform/cli/commands/apply): correct the problem and apply again. Ordered operations, such as "test, then continue", aren't its purpose.

```text
Plan: 2 to add, 1 to change, 14 to destroy.
```

This line, for a request to add two VLANs, is the value of the plan: the reviewer refuses, because 14 deletions weren't requested.

> **Exam trap.** A saved plan describes the objects at the time of the plan, not a manual change made after it. Limit the delay between plan and apply, and let nobody change these objects by hand. A manual change that must stay is written in the files: `-refresh-only` updates the state, not the files, and the next plan would cancel the change.

<!-- section: together | objectives: 4.1.4, 4.1.5, 4.1.6 -->
## Using several tools without conflict

| | Ansible | Python | Terraform CLI |
| --- | --- | --- | --- |
| Style | Ordered tasks, mostly idempotent | Imperative | Declarative |
| Memory | None | What the author writes | State file |
| Removes what leaves the files | With `overridden` or `deleted` | If coded | Yes |
| Preview | Check mode, by module | If coded | Plan, which can be saved |
| Operational tasks | Yes | Yes | Not its purpose |
| Main risk | A wide `overridden`; a batch too large | Dependence on one author | Lost or shared state; unreviewed deletions |

Many teams combine them: Terraform creates the objects, Ansible executes the maintenance procedures, Python feeds both from the source of truth. One rule makes it work: **one object, one owner**. If Terraform manages the VLANs and an Ansible playbook changes them, the next plan shows a difference and proposes to cancel the playbook's work.

The same rule applies to platforms. For switches managed by Nexus Dashboard or APIC, direct the tool to the platform, not to each switch.

<!-- section: decision | objectives: 4.1.4, 4.1.5, 4.1.6 -->
## Decision table

| Requirement in the stem | Choice |
| --- | --- |
| Upgrade 60 switches in batches, test after each one, stop on failure | Ansible |
| Approve the exact changes, then remove an environment completely | Terraform CLI |
| Read three systems, decide with a calculation, open a ticket | Python |
| Change existing switches, team that reads YAML, no state to store | Ansible |
| Detect manual changes on the objects that you created | Terraform CLI, scheduled plan |
| Same VLANs everywhere, and remove those that nobody declared | Ansible with `overridden`, after a check |
| Server profiles as code for five UCS sites | Terraform or Ansible, through Intersight |

<!-- section: worked-example | objectives: 4.1.4, 4.1.5, 4.1.6 -->
## Worked example: tenants for a hosting company

```text
One ACI fabric. 15 new customers and 10 departures each month
Existing customers were created with a Python script

R1  A second person approves the exact creations and deletions
R2  A departure removes every object that was created for the customer
R3  Two engineers work the same day, without overwriting each other
R4  A nightly check reports manual changes on these objects
R5  The team doesn't maintain its own program
```

| Option | Result |
| --- | --- |
| A. Improve the Python script | Can meet R1 to R4 after development. Fails R5 |
| B. Ansible, playbooks that create | Meets R5. Fails R2: removal needs a second playbook, kept identical by hand |
| C. Terraform CLI, state on a shared folder without locking | Fails R3: two runs can write the state together |
| D. Terraform CLI, one state per customer in a remote backend with locking; the saved plan is approved, then applied; a scheduled plan each night | Meets all |

**Costs of option D.** A backend to operate and back up, access rights on states that contain secrets, and the **import** of the existing customers: until then, Terraform neither sees nor removes their objects. The team imports a customer when it next changes, or all of them in one project.

**What changes the answer.** If the request becomes "upgrade the switches of the fabric in two groups, with a check between them", the state brings nothing, and Ansible is the better choice. The two can coexist, because one manages tenants and the other runs a procedure.

<!-- section: key-points -->
## Key points

- Ansible: ordered tasks, no state, idempotent modules. `merged` never removes; `overridden` removes what isn't in the file.
- Ansible works on 5 devices at a time by default. `serial` limits the size of an error; keep vPC peers in different batches.
- Python: any logic and any API, but idempotency, retries and maintenance belong to the team.
- Terraform CLI: declarative, with a plan to approve and a state that allows removal and drift detection.
- Protect the state: remote backend, locking, encryption, backup, one per fabric, site or customer.
- None of them undoes a partial change on its own.
- One object, one owner. Go through the platform when there is one.
