An ACI upgrade is a sequence, not a click: validate, upgrade the APIC cluster, then upgrade the switches in groups chosen so that every host, pod and controller keeps a working path. This chapter gives the order of operations, the validation tools, the rules for building update groups, what is allowed while two releases coexist, and what to do when a step stops.

<!-- section: order | objectives: 5.5.1 -->
## The order of operations

Two images are needed for a target release: one for the controllers (`aci-apic-dk9…iso`) and one for the switches (`aci-n9000-dk9…bin`). Their numbers go together: APIC release 6.2(1) manages switch release 16.2(1).

| Step | Action | Why |
| --- | --- | --- |
| 1 | Choose the target; check the upgrade path in the support matrix and read the release notes | An unsupported jump needs intermediate releases |
| 2 | Export the configuration **with AES encryption** to a remote location | Without it, the passwords are not in the backup |
| 3 | Add the images to the firmware repository of the APIC | The switches download them from there. APICs on 5.2(7) or earlier, or on 6.0(1), that go to 6.0(2) or later: add the switch images only **after** step 7 |
| 4 | Run the **pre-upgrade validation** and correct the findings | Most failures come from a condition that existed before |
| 5 | Upgrade the server firmware (CIMC) of the APICs if the matrix asks for it | The controller release depends on it |
| 6 | Upgrade the **APIC cluster** | Controllers must know the new object model first |
| 7 | Wait until every controller is **Fully Fit** and the post-upgrade activities are complete | A converging cluster cannot drive the switches |
| 8 | Validate again, then upgrade the **switches**, group by group | Redundant paths stay up |

The order controllers first, switches second is the same for a **downgrade**.

If the path has an intermediate release, complete it for the **whole fabric**, controllers and switches, before the next jump. Upgrading the APICs twice and the switches once at the end is not a supported shortcut.

> **Exam trap.** "Upgrade the leaves first, because they can be upgraded in parallel" is always wrong in ACI. The APIC cluster goes first, and no switch starts before the cluster is fully fit.

<!-- section: validation | objectives: 5.5.1 -->
## Pre-upgrade validation

Basic conditions to meet, whatever the tool:

- Faults are cleared, or understood.
- A recent encrypted export exists outside the cluster.
- Out-of-band access works for **all nodes**, CIMC access for the APICs, console access for the switches. During the upgrade, in-band paths come and go.
- Release notes are read for behavior changes and open issues.

Then the automatic checks:

| Tool | When |
| --- | --- |
| **Built-in validator** of the APIC | Runs by itself in the workflow, when you prepare the controller upgrade or a switch update group |
| **ACI pre-upgrade validation script** | Run by hand on an APIC, ideally at least two weeks before the window; it knows more, and more recent, failure conditions |

Since release 6.2(1), the workflow of the GUI can also load the rules of the script, from Cisco Intersight or from an uploaded bundle. A failure classed as **Catastrophic** blocks the upgrade.

Typical findings: a controller that is not fully fit, a switch with a full bootflash, overlapping VLAN pools, vPC peers in the same update group, all route reflectors in the same group, NTP not synchronized, hardware not supported by the target release. They cost minutes before the window and hours during it, hence the two weeks.

<!-- section: apic-cluster | objectives: 5.5.1 -->
## Upgrading the APIC cluster

1. **Admin > Firmware > Images**: add the image from a local file, or by secure copy or HTTP from a server. It is replicated to the controllers.
2. **Admin > Firmware > Controllers**: start the workflow, select the target release, read the validation result, confirm the installation, follow the status.

The administrator selects one target release for the **cluster**; there is no group to build. The controllers are upgraded one after the other, so the cluster stays available, and each must come back before the next one leaves. Since release 6.2(1), APIC1 conducts the operation: use the GUI of APIC1.

The switches do not notice: the APIC is not in the data path, so **traffic continues** while controllers reload. What must stop is change: do not modify the configuration, and do not add or remove nodes during this phase.

If the upgrade of a controller seems stuck:

- Do **not** reload or decommission controllers, and do not set the target release back.
- Collect the logs and call Cisco TAC. These actions turn a delay into a damaged database.

> **Exam tip.** The state to look for before any switch upgrade is **Fully Fit** on all controllers (**System > Controllers**). A cluster that is still converging keeps the switches in the queue.

<!-- section: switch-groups | objectives: 5.5.1 -->
## Update groups for the switches

A switch reloads when it is upgraded. The only protection is redundancy, so the design of the **update groups** (maintenance groups) is the heart of the subject. Use at least two groups; a common choice is odd and even node IDs, but the rules below can require a third one.

| Never upgrade together | Because |
| --- | --- |
| The two leaves of a **vPC pair** | Dual-homed hosts lose both links |
| All leaves that connect one **APIC** | The controller loses the fabric |
| All **spines** of a pod | The pod loses its fabric forwarding |
| All **MP-BGP route reflector** spines of a pod | External routes are no longer distributed |
| All spines connected to the **inter-pod network** | The pod is isolated from the others |
| All border leaves of an L3Out | External connectivity is lost |

The APIC has a safety net: if both vPC peers are in the same group, it upgrades only one at a time. Do not design with it; separate groups are clearer.

Example for a pod with leaves 101 to 104 (vPC pairs 101-102 and 103-104) and spines 201 and 202, both route reflectors:

| Group | Nodes |
| --- | --- |
| `Leaf-Odd` | 101, 103 |
| `Leaf-Even` | 102, 104 |
| `Spine-Odd` | 201 |
| `Spine-Even` | 202 |

Four groups are not mandatory: `Odd` with 101, 103 and 201, and `Even` with 102, 104 and 202, respects the same rules in two windows.

Within a group, all switches can be upgraded in parallel, in all pods. A concurrency limit can be set, but separate groups give better control.

<!-- section: switch-upgrade | objectives: 5.5.1 -->
## Running a switch upgrade

The workflow separates the long part from the disruptive part:

1. **Admin > Firmware > Switches**, then **Actions > Create Update Group**: name, switches, target release, advanced settings.
2. **Begin Download**: the image is copied to the switches. They **keep forwarding**. Do this hours before the window for the switches. When the target is 6.0(2) or later, it is possible only once the APICs run 6.0(2) or later.
3. Wait for the status **Ready to Install**.
4. In the maintenance window, **Actions > Begin Install**: the switches install and reload.
5. Check the health of the fabric, the vPC states and the endpoints, then start the next group.

| Advanced setting | Default | Meaning |
| --- | --- | --- |
| Compatibility check | Enforced | Refuses a release that the path does not support |
| Graceful upgrade | Not enforced | Isolates the switch from routing before it reloads |
| Run mode | Depends on the workflow | Pause when an upgrade or an install fails, or never pause |

**Graceful upgrade** makes the neighbors move traffic away before the reload, which reduces the loss. It needs a redundant path: do not use it for the only spine of a pod, or for all the spines of a pod at once. Do not confuse it with **maintenance mode** (Graceful Insertion and Removal), which isolates a switch for troubleshooting: a switch in maintenance mode must not be upgraded.

Through REST, a maintenance group relates a node block to a maintenance policy, which holds the version. The payload is posted to `uni/fabric`:

```json
{
  "fabricInst": {
    "children": [
      { "maintMaintP": {
          "attributes": { "name": "Even", "version": "n9000-16.2(1)", "runMode": "pauseOnlyOnFailures", "adminSt": "triggered" } } },
      { "maintMaintGrp": {
          "attributes": { "name": "Even" },
          "children": [
            { "fabricNodeBlk": { "attributes": { "name": "b102", "from_": "102", "to_": "102" } } },
            { "fabricNodeBlk": { "attributes": { "name": "b104", "from_": "104", "to_": "104" } } },
            { "maintRsMgrpp": { "attributes": { "tnMaintMaintPName": "Even" } } }
          ] } }
    ]
  }
}
```

To verify, read three classes: `firmwareCtrlrRunning` (release running on each controller), `firmwareRunning` (on each switch) and `maintUpgJob` (state of the upgrade jobs). For example, `/api/node/class/firmwareRunning.json`.

> **Exam trap.** "Shorten the maintenance window without more risk" is answered by the **pre-download** of the image, not by putting both vPC peers in one group or by raising the concurrency.

<!-- section: mixed-versions | objectives: 5.5.1 -->
## While two releases coexist

Between the first and the last group, the fabric runs in **mixed versions**. This is expected and supported, within limits:

- At most **two** releases, with the APICs on the newer one.
- The two switches of a vPC pair should run the same release: finish the pairs quickly.
- A limited list of operations is supported, such as changes to EPGs, bridge domains and contracts. Postpone everything else, in particular new features of the target release.
- From release 6.2(1), an *enhanced* mixed mode allows the features of the older release without a time limit, but only for the pairs of releases that Cisco lists.

Other mechanisms that appear in questions:

| Mechanism | Purpose |
| --- | --- |
| **Auto Firmware Update on Switch Discovery** | A new or replaced switch receives the release of its update group, or a default release, when it joins the fabric |
| **Software maintenance upgrade** (SMU) | A patch for a specific defect, without features; it needs a reload and is removed by the next full upgrade |
| **Scheduler** | Automatic start at a given time; no longer supported from release 6.2(1), so start the installation by hand or by an API call |

<!-- section: troubleshooting | objectives: 5.5.1 -->
## When it stops

| Symptom | Probable cause and action |
| --- | --- |
| Validation fails | Correct the condition, run it again; do not ignore it |
| Switches stay **queued** | The cluster is not fully fit, or the group is paused after a failure |
| Group paused | One switch failed: repair it, then resume. The pause prevents the failure from spreading |
| Download fails | Free space on the bootflash, reachability between the switch and the APICs |
| Switch cannot join after replacement | Its release is too different: use automatic update at discovery |
| Host isolated during the window | It is single-homed, or both of its leaves were in one group |
| Controller upgrade not progressing | No reload, no decommission: logs and TAC |

A complete example: Example Corp must move a two-pod fabric to a release that its current one cannot reach directly. The correct plan is: encrypted export; validation; APIC cluster to the intermediate release; all switches to it, in odd and even groups; validation again; APIC cluster to the final release; all switches again. In each pod, one route reflector spine and one spine connected to the inter-pod network stay in service at every moment.

<!-- section: key-points -->
## Key points

- Encrypted export, validation, APIC cluster, **Fully Fit**, then switches. Downgrades follow the same order.
- Intermediate releases are completed on controllers **and** switches.
- One target release for the cluster; controllers upgrade one at a time, and traffic is not affected.
- At least two update groups: vPC peers, route reflectors, inter-pod spines and the leaves of each APIC are split.
- Begin Download is harmless, Begin Install reloads.
- Graceful upgrade needs a redundant path and is not maintenance mode.
- Mixed versions: two releases at most, the APIC on the newer, few changes.
- A stuck controller: do not touch it, call TAC.

Sources: Cisco APIC Installation and ACI Upgrade and Downgrade Guide: [Workflow to upgrade or downgrade](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-installation-aci-upgrade-downgrade/Cisco-APIC-Installation-ACI-Upgrade-Downgrade-Guide/g-aci-firmware-upgrade-overview/workflow-to-upgrade-downgrade-apic.html), [Guidelines for ACI switch upgrades](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-installation-aci-upgrade-downgrade/Cisco-APIC-Installation-ACI-Upgrade-Downgrade-Guide/g-aci-firmware-upgrade-overview/guidelines-for-aci-switch-upgrades.html), [Multistep upgrades](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-installation-aci-upgrade-downgrade/Cisco-APIC-Installation-ACI-Upgrade-Downgrade-Guide/g-aci-firmware-upgrade-overview/multistep-upgrades.html), [Checklists for upgrade](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-installation-aci-upgrade-downgrade/Cisco-APIC-Installation-ACI-Upgrade-Downgrade-Guide/g-pre-upgrade-checklists/checklists-for-upgrade.html), [Mixed versions](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-installation-aci-upgrade-downgrade/Cisco-APIC-Installation-ACI-Upgrade-Downgrade-Guide/g-operations-allowed-during-mixed-versions-on-cisco-aci-switches/mixed-os-support.html), [Upgrading switches with the REST API](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-installation-aci-upgrade-downgrade/Cisco-APIC-Installation-ACI-Upgrade-Downgrade-Guide/g-upgrading-the-software-using-the-rest-api/upgrading-switches-software-using-api.html), [General failure considerations](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-installation-aci-upgrade-downgrade/Cisco-APIC-Installation-ACI-Upgrade-Downgrade-Guide/g-troubleshooting-failures-during-the-upgrade-process/general-failure-considerations.html); [Guidelines and limitations for upgrading or downgrading](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-installation-aci-upgrade-downgrade/Cisco-APIC-Installation-ACI-Upgrade-Downgrade-Guide/g-aci-upgrade-architecture/guidelines-and-limitations-for-upgrading-downgrading.html).
