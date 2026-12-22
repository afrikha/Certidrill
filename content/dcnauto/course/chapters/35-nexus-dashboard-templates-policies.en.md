Cisco Nexus Dashboard configures NX-OS LAN fabrics from templates. Nobody types `feature bgp` on each leaf: a template holds the commands, a policy gives it values for one switch, and the controller compares the sum of the policies with the running configuration. This chapter describes that chain: the template library, the template types, the policy instance and its priority, deployment, deletion and drift. Writing a template is the subject of chapter 36. It follows the Nexus Dashboard 4.3.x articles on the template library, configuration policies and configuration compliance; the Fabric Controller of older documents is now a function of Nexus Dashboard.

<!-- section: chain | objectives: 3.4.1 -->
## From template to switch

| Step | Object | Example |
| --- | --- | --- |
| 1 | **Template**: commands or code with variables | A VLAN template with `$$VLAN_ID$$` |
| 2 | **Policy**, or policy template instance (PTI): the template plus the values for one switch | That template on `Leaf101` with `VLAN_ID` = 50 |
| 3 | **Intent**, or expected configuration: everything the policies of the switch generate | The full configuration `Leaf101` should have |
| 4 | **Pending configuration**: the difference between intent and running configuration | `vlan 50` |
| 5 | **Deployment**: the pending commands are sent | `Leaf101` becomes In-Sync |

One template can have many instances, on the same switch or on others. Each instance has its own policy ID, values and priority. Two policies are therefore not distinguished by their template name.

Many policies are not added by hand: Nexus Dashboard generates them from the design of the fabric, that is its settings, the roles of the switches, the links and the interfaces. You add policies yourself for what this design does not cover.

> **Exam trap.** Saving a policy changes the **intent**, not the switch. Until a deployment, the running configuration of the switch does not change.

<!-- section: template-types | objectives: 3.4.1 -->
## Template types

| Type | Purpose | Content |
| --- | --- | --- |
| `POLICY` | A piece of configuration for a switch or an interface | `TEMPLATE_CLI`, `PYTHON`, `PYTHON_CLI` |
| `PROFILE` | Overlay networks and VRFs | `TEMPLATE_CLI`, `PYTHON` |
| `FABRIC` | The rules of a whole fabric: underlay, roles, resources, intent of every switch | `PYTHON` (Jython) |
| `REPORT` | Reports, and checks before and after an upgrade | `PYTHON` |
| `SHOW` | Show commands | `TEMPLATE_CLI` |

**CLI policy templates** are small: a few commands with parameters, usually without conditions or loops. **Python policy templates** combine several CLI policies under a common **source**, so that they are applied and removed together. Cisco's example is a vPC host port, which must be configured symmetrically on the two vPC peers: the Python policy creates the CLI policies for both switches, and removing it removes them all.

**Profile templates** exist because an overlay network is several pieces: VLAN, SVI, NVE member and EVPN route targets. The profile applies them as one unit, which avoids a half-configured network. There are four kinds:

| Profile | Applied to |
| --- | --- |
| Network Profile, VRF Profile | Leaf devices |
| Network Extension Profile, VRF Extension Profile | Border devices |

**Fabric templates** encode Cisco best practices for a fabric type, for example Data Center VXLAN EVPN. You fill in their settings; you normally do not write one.

The **subtype** decides where a policy template is offered. A `DEVICE` policy appears among the policies of a switch; an interface policy (`INTERFACE_ETHERNET`, `INTERFACE_VPC`...) appears only where interfaces are edited.

> **Exam tip.** "Several CLI policies on two peers, applied and removed as one" points to a Python policy template. "Overlay networks and VRFs" points to a profile template.

<!-- section: library | objectives: 3.4.1 -->
## The template library

**Manage > Template Library** lists every template with its platforms, type, subtype, tags and **reference count**, the number of times it is used. Templates cover Nexus, MDS, IOS XE and IOS XR platforms.

| Action | Rule |
| --- | --- |
| Create, edit, duplicate, import | Off by default since release 4.1.1, because a template can execute scripts. A Super Administrator allows it in the advanced fabric management settings |
| Edit | User-defined templates only. Predefined and published templates are read-only |
| Delete | User-defined templates that are not in use |
| Import, export | Single file, zip archive, or a Git repository. A template with errors cannot be imported |
| Access by role | Observer (`network-operator` before release 4.1) can only view templates; Designer (formerly `network-stager`) can create and edit them |

To adapt a Cisco template, **duplicate** it, give the copy a new name and edit the copy. A change made to an original can be lost at the next upgrade.

A template that already has instances cannot normally be changed. The documented exception is the **Template In-Use Override** setting: edit the template, then run **Recalculate and deploy**, which regenerates its instances. The change can therefore reach every switch that uses the template, not only the one you had in mind. Put the setting back afterwards, as the article asks, because the wrong value forces a full and slow regeneration of all policies at each recalculation.

The Git actions make the library part of an infrastructure as code process: templates are exported to a repository, reviewed there, and imported into another Nexus Dashboard. They move templates, not policies or values.

<!-- section: add-policy | objectives: 3.4.1 -->
## Adding a policy and choosing its priority

Policies are in **Manage > Fabrics**, inside the fabric, on the **Configuration policies** tab. Adding one means selecting the switches, setting the priority and a description, choosing the template, and filling in its variables.

**Priority** orders the policies of a switch:

| Property | Value |
| --- | --- |
| Range | 1 to 1000 |
| Default | 500 |
| Meaning | The **lower** number has the higher priority: its commands come first in the generated configuration, and in the startup configuration given by POAP |

Priority expresses dependencies, because NX-OS refuses a command whose feature or object does not exist yet. Cisco's examples follow that logic:

| Content | Priority |
| --- | --- |
| `feature` commands | 50 |
| Route maps | 100 |
| vPC domain | 200 |
| Other policies | 500 |

A custom policy that enters `router bgp` with priority 40 would be generated before a `feature bgp` policy with priority 50, and its commands would fail on a new switch.

A **policy group** applies one template with the same values to several switches of a fabric, such as a common syslog server. **Edit membership** adds or removes switches. A removed switch stays visible in the group, marked for deletion, until the change is deployed. Some templates do not support groups. When switches need different values, use separate policies.

The **switch_freeform** template takes CLI commands as they are, for what no template offers. It is quick, but the values are buried in text and Nexus Dashboard cannot check their type. Prefer a template with variables for anything repeated.

> **Exam trap.** Priority 10 is stronger than priority 500. The number is an order of execution, not a score.

<!-- section: deployment | objectives: 3.4.1 -->
## Generated config, Push Config, Recalculate and deploy

| Action | What it does | Compliance check |
| --- | --- | --- |
| **Generated Config** | Shows the commands a policy produces | None, nothing is sent |
| **Preview** | Shows the pending configuration of a switch | Compares intent and running configuration, nothing is sent |
| **Push Config** | Sends the commands of the selected policies | **No** |
| **Recalculate and deploy** | Recomputes the intent and the differences, then deploys them | **Yes** |

Recalculate and deploy is the normal path: it looks at the whole switch, sends only the differences and verifies the result. Cisco reserves Push Config for the commands that compliance ignores: those that contain `username` with `password`, and those that start with `snmp-server user <username> <role> auth`. They never appear in the pending configuration, so Recalculate and deploy does not send them.

Push Config is unavailable when deployments are disabled on the fabric (freeze mode) and for a policy marked for deletion.

The typical sequence for a new policy is therefore: add the policy, read **Generated Config** for errors in the values, read **Preview** for unexpected lines, then deploy.

<!-- section: deletion | objectives: 3.4.1 -->
## Deleting a policy

Removing the policy from the database at once would forget which commands to remove from the switch. Nexus Dashboard therefore works in two stages:

1. **Delete policy** on a CLI policy sets **Mark Deleted** to true. Its generated configuration is now the **removal** of its commands.
2. A deployment sends the removal to the switch.

For a policy group built on a Python template, the source instance is removed and the child policies remain with a negative configuration. They disappear by themselves after the deployment.

Three details decide exam questions:

- A policy marked deleted can be neither edited nor pushed.
- Deleting an entry whose Mark Deleted is **already true** only removes it from the database. **Nothing** is sent to the switch, so commands not yet removed stay there.
- A policy shown in italics, with Editable = false, cannot be edited by hand. Look for the setting that created it, in the fabric or on the interface, and change it there.

> **Exam trap.** Deleting twice in a row is not a faster deletion. The second one can leave the configuration on the switch without any policy that describes it.

<!-- section: drift | objectives: 3.4.1 -->
## Compliance and drift

Configuration compliance compares intent and running configuration at each deployment and, by default, every **24 hours**; the interval can be set from 30 to 3600 minutes. **Resync** starts a check on demand.

| Situation | Result |
| --- | --- |
| Both match | In-Sync |
| Someone changes, on the switch, a line that the intent defines | Out-of-Sync. The pending configuration restores the intent, at the next deployment and not automatically |
| **Strict configuration compliance** is enabled (off by default) and the switch has lines that no policy defines | Recalculate and deploy removes them, except the default commands on its exclusion list. Strict compliance exists for Data Center VXLAN EVPN and Routed (BGP) fabrics |

If the local change is right, bring it into the intent: edit the policy, or use the reconciliation that Data Center VXLAN EVPN fabrics offer. Otherwise the next deployment undoes it.

Freeform text must match the output of `show running-config` exactly, leading spaces included, since they express the hierarchy. An interface command without its two spaces, or an ACL name in the wrong case, creates a difference that comes back after every deployment. The side-by-side comparison shows it: red lines exist only on the switch, green lines only in the intent.

<!-- section: key-points -->
## Key points

- Template + values for a switch = policy (PTI); all the policies = intent; intent minus running configuration = pending configuration.
- CLI policies are small snippets, Python policies group several under one source, profiles carry networks and VRFs, fabric templates carry the whole design.
- Duplicate predefined templates instead of editing them; creation and editing are off by default since 4.1.1.
- Priority runs from 1 to 1000, default 500, lower number first.
- Push Config skips compliance checks; Recalculate and deploy performs them.
- Deleting sets Mark Deleted, the deployment removes the commands, and deleting a marked entry touches only the database.
