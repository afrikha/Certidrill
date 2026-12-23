A new hypervisor needs a server profile, a VLAN on two switches, a volume on an array, an operating system and a place in a cluster. Five tools, four teams, and three days of waiting between them. The work itself takes half an hour. **Cisco Intersight Cloud Orchestrator** links these steps into one **workflow**. This chapter covers objective 4.3.1: what a workflow is made of, how it starts, fails and is undone, who may run it, and when another tool is the better design. The exam keeps the name Intersight Cloud Orchestrator. Since 2025, the product has been called **Cisco Intersight Automation**.

<!-- section: building-blocks | objectives: 4.3.1 -->
## What a workflow is made of

A workflow is a sequence of tasks, drawn in the **Workflow Designer** by drag and drop, and run by Intersight. The [overview](https://intersight.com/help/saas/orchestration/configure) counts more than 300 tasks validated by Cisco, for compute, network, storage and virtualization.

| Block | Role | Design use |
| --- | --- | --- |
| Task | One operation: deploy a server profile, add a VLAN to a port, create a volume | Prefer a system task: it is validated, and can be cloned but not edited |
| Custom task | An operation that no system task covers, built in the Task Designer with an HTTP API call, an Ansible playbook, PowerShell or SSH | An in-house address manager, a firewall |
| Workflow input and output | What the person types, what the run returns | Few inputs, with lists (*Enum*), limits or a regular expression instead of free text |
| Variable | A value passed from task to task | The volume created in step 3, used in step 5 |
| Environment variable | A value shared by several workflows; it can be encrypted | A server URL, a password |
| Condition | Chooses a path at run time | Production or test storage |
| Loop | Repeats the content | One pass per server |
| Sub-workflow | A workflow used as a task in another one | Build once, reuse, test alone |

**Serial or parallel loop?** The two loops aren't interchangeable:

| | Serial loop | Parallel loop |
| --- | --- | --- |
| Runs | One pass after the other | All passes together |
| May contain | One or more tasks, with conditions; no sub-workflow, fork or [nested loop](https://intersight.com/help/saas/orchestration/workflow_designer) | **One** task or **one** sub-workflow |
| Repeats | A count of at most 100, or while a condition is true | A count of at most 100 |
| Failure | Later passes haven't started: small damage | The loop ends when every pass has finished; one failed pass makes it fail |
| Suits | An order to respect, a pool of hosts emptied one by one | Independent servers and a short window |

> **Exam trap.** Several steps per server, on many servers at once, need a **sub-workflow** for one server, placed in a parallel loop. The steps can't be put directly in the loop.

<!-- section: start-and-rights | objectives: 4.3.1 -->
## Who starts it, when, and with which rights

A workflow starts by hand, on a schedule, or after an event such as a hardware alert. The open API lets other tools integrate with it. A [schedule](https://intersight.com/help/saas/orchestration/run_automation_workflows/schedule_workflow) runs once or repeats, every 15 minutes at the most frequent. A repeated schedule is **suspended** after a number of consecutive failures: 1 by default, 10 at most. A nightly job that failed once therefore stops until someone resumes it. Raise the threshold only if a failed run does no harm.

**Rights.** Three facts shape the roles:

1. The function needs the **Advantage** license.
2. Creating and editing a workflow needs an account administrator, or the *Workflow Designer* privilege.
3. The person who runs a workflow must hold **every** privilege that its tasks need. With storage and virtualization tasks, a user who is only a virtualization administrator doesn't even see the Execute button.

The third fact contradicts a common idea of self-service. A workflow doesn't lend its rights to the user. If a team must run a workflow that crosses domains, create a user-defined role that groups the privileges, and limit it to the right organization.

> **Exam trap.** "The virtualization team runs the complete workflow, but has no storage privilege at all" isn't met by an ordinary execution. Change the role or split the workflow.

**Sharing.** A workflow created in a shared organization can be found and executed from the organizations that have access to it, if the user's role covers its tasks and resources. A custom task, on the other hand, serves only the workflows of its own organization. Between two accounts, workflows are exported and imported as JSON files.

<!-- section: failure-design | objectives: 4.3.1 -->
## Design for the failure at step 4

A script that stops halfway leaves a volume without an owner and a VLAN without a server. Decide what happens before the first run.

| Tool | What it does | Limit |
| --- | --- | --- |
| Task retry | Tries the task again, after a delay | Useful for a slow device, useless for a wrong value |
| **Enable Retry** on the workflow | Restarts from the point of failure, or from the beginning, up to two weeks later | Must be enabled in the workflow |
| **Rollback** | Undoes tasks already done, by hand or automatically on failure, on cancel, or both | Works task by task, and only for tasks that have a rollback |
| [Versions](https://intersight.com/help/saas/orchestration/managing_workflows) | A new version can be executed without being the default, then becomes the default | The default version can't be deleted directly: first make another one the default |
| Debug logs | More details for each task | Enable them for tests |

Two consequences for the design:

- **A custom task has no way back unless you give it one.** Create the "remove" task at the same time as the "add" task. In a requirement such as "no object remains after a failure", one task without rollback breaks the promise.
- **A rollback can stop.** With the option *Abort rollback, if rollback for a task fails*, the failure of one rollback leaves the next ones not started. The operations team needs a check at the end, not only a green button.

Put the steps that can't be undone, such as erasing a disk, at the end or behind a condition.

<!-- section: reach | objectives: 4.3.1 -->
## What can a workflow reach?

Intersight acts on **targets** claimed in the account. Cisco servers contact Intersight by themselves. A storage array, a hypervisor manager or a custom HTTP target in the data center is reached through **Intersight Assist**, a virtual appliance on site.

For a design, this means one more component to host for each isolated site, and outbound HTTPS from that site. It also means that a run depends on several systems at once: a workflow with five targets fails if one of the five is in maintenance.

Before promising an integration, check the task list for the exact product. The help page of sample workflows shows storage samples that are deprecated for some vendors. For custom HTTP targets, it gives Basic Authentication over HTTPS as the supported method, so an application that accepts only another method needs a different path, for example an Ansible playbook called by the workflow.

<!-- section: right-tool | objectives: 4.3.1 -->
## Workflow, template or code?

| Requirement in the stem | Choice | Why the workflow isn't, or is, the answer |
| --- | --- | --- |
| 200 servers keep the same settings over time | Server profile template (chapter 44) | A workflow acts once per run; the template keeps the link |
| Servers, VLAN, storage and virtual machines, in a fixed order, with few programming skills | **Intersight workflow** | It crosses domains, with inputs, conditions and history |
| Desired state in files, reviewed in Git, with a plan before each change | Terraform (chapter 43) | A workflow describes steps, not a final state |
| One NX-OS fabric with its underlay, overlay and drift control | Nexus Dashboard (chapter 47) | A task can add a VLAN to a port. It doesn't own the fabric |
| Playbooks already exist and work | Ansible, alone or called by a workflow | Don't rewrite what works; the workflow can add the inputs and the history |

A workflow is **imperative**: do this, then that. A template, a Terraform file and a Nexus Dashboard fabric are **declarative**: this is the state I want. Many designs use both: the workflow *deploys a profile derived from a template*. It then gives the order, and the template gives the content.

> **Exam trap.** "Prevent configuration drift" is not a workflow requirement. A workflow that ran correctly in March knows nothing of a manual change in April, unless a scheduled one checks for it.

<!-- section: worked-example | objectives: 4.3.1 -->
## Worked example: 24 hosts in one evening

A hospital adds 24 hypervisors to an Intersight account.

```text
R1  For each host, in this order: deploy the server profile, add the VLANs
    on the Nexus ports, create a boot volume, install the system
R2  One host takes 35 minutes. All hosts are ready within 4 hours
R3  After a failure, no volume and no VLAN remains without a host
R4  The team doesn't write code and won't run an automation server
R5  The virtualization team starts the operation
```

| Option | Result |
| --- | --- |
| A. Server profile template and 24 derived profiles | Fails R1: no volume and no switch port |
| B. Ansible playbooks on a control node | Fails R4 |
| C. Workflow with a serial loop | Fails R2: 24 × 35 = 840 minutes, that is 14 hours |
| D. **Sub-workflow for one host, in a parallel loop of 24, rollback enabled, and a role with the needed privileges** | Meets all |

**Check R2.** In parallel, the time is close to 35 minutes if the array, the network and the image server accept 24 jobs together. They might not. Two runs of 12 take 70 minutes and three runs of 8 take 105 minutes, still far below 240. The design keeps **three runs of 8**. It also limits the effect of one failed host, since a failed pass fails its loop.

**Check R3.** Every task of the sub-workflow must have a rollback. The team tests it on one host, by giving a wrong image address on purpose, then looks at the array and at the switch.

**Check R5.** The workflow contains compute, network, storage and virtualization tasks. The virtualization role alone isn't enough: the hospital creates a role with the needed privileges, limited to one organization.

**Accepted cost.** Advantage licenses, one Intersight Assist appliance for the array, and a workflow to maintain when one of the targets changes its version.

After the installation, the workflow has finished its job. The settings of the 24 servers stay equal thanks to their **template**, not thanks to the workflow.

<!-- section: key-points -->
## Key points

- Intersight Cloud Orchestrator is now Cisco Intersight Automation: tasks, workflows and sub-workflows in a graphical designer, with the Advantage license.
- It suits ordered work across compute, network, storage and virtualization, without much code.
- Parallel loop: one task or one sub-workflow, at most 100 passes, and one failure fails the loop.
- Start: by hand, on a schedule or after an event. A repeated schedule is suspended after 1 failure by default.
- The person who runs it needs all the privileges of its tasks.
- Retry and rollback are options to enable. Rollback works only for tasks that define it.
- Arrays, hypervisor managers and custom targets on site are reached through Intersight Assist.
- A workflow gives an order of actions. Templates, Terraform and Nexus Dashboard keep a state.
