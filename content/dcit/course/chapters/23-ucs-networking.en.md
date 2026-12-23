In a UCS domain, a server gets its network from objects: a VLAN, a pool, a policy, a template. When one of them is missing, empty or not deployed, the network looks broken although every cable is good. This chapter finds the wrong object, in UCS Manager and in Intersight Managed Mode (IMM). Chapter 25 follows the frame itself (pinning, uplinks, failover).

<!-- section: vlans | objectives: 2.2.2 -->
## VLANs: declared, given to the vNIC, allowed on the uplink

Normal state: a VLAN works for a server when it is present in **three** places. It is declared in the domain, it is carried by the vNIC, and it is allowed on at least one uplink of the fabric that the vNIC uses. The upstream switch must allow it too (chapter 14).

| Place | UCS Manager | IMM |
| --- | --- | --- |
| Domain | VLAN object, common to both fabrics or specific to one | **VLAN policy** of the domain profile |
| vNIC | VLANs selected in the vNIC or its template | **Ethernet Network Group** policy of the vNIC (allowed VLANs, native VLAN) |
| Uplink | All uplinks by default; explicit membership for a disjoint Layer 2 design | **Auto Allow on Uplinks**, or an Ethernet Network Group policy on the uplink |

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| One VLAN fails on all servers | Absent from the domain list | Never declared | Create the VLAN; in IMM, deploy the domain profile |
| One VLAN fails on servers of fabric B only | The VLAN exists as a fabric A object | Fabric-specific VLAN | Create it as common, or on B |
| One VLAN fails on one server | Other servers use it | Missing on the vNIC | Add it to the vNIC, its template or its group policy |
| The VLAN can't be created | ID 3915 to 4047, 4094 or 4095 | IDs reserved for the system | Choose another ID; in IMM, the **Switch Control** policy can move the range, with a reboot of the FIs |
| The VLAN is not operational | F0833, "because of conflicting vlan-id with a fcoe-vlan" | The ID is also that of the **FCoE VLAN** of a VSAN (not the VSAN ID) | Change the VLAN ID or the FCoE VLAN ID |
| One organization can't use an existing VLAN | VLAN permissions enabled (UCS Manager; off by default) | The organization is not in the list of this VLAN | Add it |
| Critical fault after many VLANs were added | F0549, "Vlan-Port Resource exceeded." | Too many VLAN and port combinations | Remove VLANs that are not needed on vNICs and uplinks |

Remove a VLAN from the vNICs and templates before you delete it. In a VLAN group, delete and add a VLAN in two separate transactions: together, they cause a pinning failure of the vNIC.

In a **disjoint Layer 2** design, some VLANs exist only behind some uplinks. Three rules cause most of the failures:

- all the VLANs of one vNIC must be on the **same** uplink or port channel;
- VLAN groups of different uplinks must not overlap partly: identical or fully separate;
- VLAN 1 can't be a disjoint VLAN.

In UCS Manager, if no uplink has all the VLANs of a vNIC with automatic pinning, the link of the vNIC goes down, and you see Link Down and VIF Down faults. No message names a VLAN. With a pin group (hard pinning), F0840 says that the target "does not have all the required vlans configured". The link stays up, and only the missing VLAN is dropped.

**Worked case.** Example Corp (IMM) adds a backup network, VLAN 470, behind dedicated uplinks. The VLAN policy contains 470 with **Auto Allow on Uplinks** enabled. An Ethernet Network Group policy with only 470 is attached to the new uplink port channel. The deployment of the domain profile fails.

- The two uplink groups (10-20 and 470) are fully separate, so there is no partial overlap.
- **Auto Allow on Uplinks** puts 470 on every uplink. This contradicts a disjoint VLAN.

Disable it for VLAN 470, then deploy the domain profile again.

> **Exam trap.** Editing a policy in Intersight changes nothing on the domain. The VLAN reaches the fabric interconnects only when the **domain profile** is deployed, and the vNIC only when the **server profile** is deployed.

<!-- section: pools | objectives: 2.2.2 -->
## Pools: no identity, no profile

Normal state: each vNIC gets a MAC address from a MAC pool, and each profile gets a UUID from its pool. A server keeps its identity when the pool changes: an address already given is not replaced.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| New profiles fail, old ones work | F0466, "MAC pool ... is empty." | All addresses are assigned | Add a block to the pool, or free unused profiles |
| New profiles fail | F0464 | UUID suffix pool empty | Add a block |
| No KVM address for new servers | F0465 | IP pool empty | Add a block |
| IMM: vNICs derived from a template are **Out of Sync** | Usage tab of the template: reason on the status | Not enough free addresses in the MAC pool | Extend the pool, then **Sync With Template** |
| Duplicate MAC addresses in the data center | The same MAC learned from two domains | Two domains use the same block | Create a separate block, **and** assign the vNICs to it: they keep their old address until then |

F0327, "Service profile ... configuration failed due to ...", is often the consequence. Its text gives the reason, so read it to the end before you search in the pools.

**Worked case.** An insurer creates twelve service profiles in UCS Manager, each with two vNICs. The first ten associate, the last two have a configuration failure (F0327).

- The MAC pool has one block of 40 addresses. Twenty were already in use by ten older servers.
- Ten new profiles need 10 x 2 = 20 addresses. The pool is then at 40 of 40. F0466 (minor) says that it is empty.

The fix is a new block of at least four addresses.

> **Exam tip.** A pool fault is **minor**, the profile failure that it causes is **major**. In a list sorted by severity, the cause is below its effect.

<!-- section: policies | objectives: 2.2.2 -->
## Policies: MTU, MAC addresses, uplink failure

Normal state: the vNIC refers to policies that exist, and their values agree with the domain. Many contradictions raise no fault.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Large frames are lost, small ones pass | vNIC MTU 9000, MTU of its QoS class 1500 | The vNIC MTU must be at most that of the class | Raise the MTU of the system class |
| Virtual machines behind a vSwitch have no network, the host works | Forged MAC addresses denied in the network control policy | Only the first MAC address of the vNIC is accepted | Allow forged MAC addresses |
| MAC addresses are registered in one VLAN only | **Only Native VLAN** (default) | MAC registration mode | Choose **All Host VLANs** where the design needs it |
| A host doesn't see that all uplinks are lost | **Action on Uplink Fail** set to **Warning** | The vNIC stays up; fabric failover is disabled too | Set **Link Down** (chapter 25) |
| Failover configured, association fails with a configuration fault | The adapter has no fabric failover | Adapter capability | Disable failover on the vNIC, or change the adapter |
| All vNICs of a profile disappeared | A LAN connectivity policy was just added, or the one in use was deleted | The policy replaces the local vNICs, and its deletion deletes its vNICs | Declare all the vNICs in the policy |
| A profile has vNICs that nobody created | **Default vNIC Behavior** is HW Inherit (the default) | UCS Manager creates them when none is defined | Choose **None** |

In IMM, the names differ, the logic doesn't: MTU and class are in the **Ethernet QoS** policy and the domain **System QoS** policy; CDP, MAC security and the uplink action are in the **Ethernet Network Control** policy.

Native VLANs need care in IMM. A vNIC can have several Ethernet Network Group policies. If two of them give **different** native VLANs, the update of the server policy fails. The same conflict on an uplink makes the domain profile fail. And a change of native VLAN flaps the port for about 20 to 40 seconds: plan it.

**Worked case.** A bank (IMM) installs ESXi on a blade. The host answers on its management address. The virtual machines, in the same VLAN and on the same vNIC, get no answer.

- The VLAN and the uplink are right: the host reaches its gateway through them.
- The virtual machines differ in one point: their MAC addresses are not that of the vNIC. In the Ethernet Network Control policy, MAC security is **Deny**.

With **Deny**, frames with another source MAC address are silently rejected, without a fault. The fix is **Allow**.

<!-- section: templates | objectives: 2.2.2 -->
## Templates and deployment: the right object, not applied

Normal state in UCS Manager: an object made from an **updating** template follows it. An object made from an **initial** template is a copy: it never changes afterwards. In IMM, vNIC templates and server profile templates send their changes to the derived objects, except for a value that was **overridden**, and the change still has to be deployed.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Template changed, vNICs unchanged | Template type **Initial** | Copies are independent | Change each vNIC, or bind it to an updating template |
| A vNIC of a profile can't be edited | It is bound to a template | The template holds the value | Edit the template, or unbind |
| IMM: one vNIC doesn't follow the template | **Overridden** label on the parameter | Local value kept | Remove the override |
| IMM: the profile is **Inconsistent** | Reason **Not Deployed**, **Not Activated** or **Out of Sync** | Policy changed only in Intersight; reboot missing; endpoint differs from the profile | Deploy; activate; compare, then deploy |
| IMM: a policy can't be changed | The message names a profile "in Validating state" | A profile that uses it is being deployed | Wait for the end of the deployment |
| UCS Manager: change made, server not updated | Pending activity on the service profile | Maintenance policy **User Ack** | Acknowledge the reboot |
| IMM: "Adapter slot 2, configured in the policy, is not present in the server." | Inventory of the server | Placement of the vNIC on an absent adapter | Correct the slot in the LAN Connectivity policy |

**Worked case.** In UCS Manager, a team adds VLAN 210 to the vNIC template `esx-a`. Servers 1 to 6 get it. Servers 7 and 8 don't.

- VLAN 210 works on servers 1 to 6 on the same fabric. The domain and the uplinks are good.
- Servers 7 and 8 have no fault and no pending activity.
- The vNICs of servers 7 and 8 are not bound to `esx-a`. They were unbound during an old test.

Bind the vNICs again, after a check of the other values: the template overwrites them, and the change can restart the server, according to the maintenance policy.

> **Exam trap.** "Pending" and "wrong" are two different diagnoses. If a change waits for a deployment or an acknowledgement, no configuration needs to be corrected.

<!-- section: key-points -->
## Key points

- Check a VLAN in three places: domain, vNIC, uplink. Who is affected (all, one fabric, one server) tells which one.
- VLAN IDs 3915 to 4047, 4094 and 4095 are reserved.
- Disjoint Layer 2: all the VLANs of a vNIC on one uplink, no partial overlap, and **Auto Allow on Uplinks** disabled in IMM.
- Automatic pinning failure: link down, and no word about a VLAN. Hard pinning: F0840, link up, one VLAN dropped.
- Empty pools affect only new profiles. F0466 is the MAC pool, F0464 the UUID pool, F0465 the IP pool.
- vNIC MTU: never above the MTU of its QoS class.
- MAC security **Deny** blocks virtual machines without a fault.
- A LAN connectivity policy replaces the local vNICs.
- Initial template: copy. Updating template: link. IMM: override, then deploy.
- **Inconsistent** in IMM: read the reason (Not Deployed, Not Activated, Out of Sync).
