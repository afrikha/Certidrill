DCCOR objective 2.2.3 asks you to manage the LAN side of a UCS domain from Cisco UCS Manager: VLANs, identity pools and policies, vNIC templates and quality of service. UCS Manager runs on the fabric interconnect pair: you define named VLANs, MAC pools, policies and templates once, and service profiles consume them. Exam items give a requirement (keep a VLAN off one uplink, change the VLANs of 40 servers at once, keep a vNIC up when fabric A fails, give storage traffic a no-drop class) and ask which object, setting or order of operations meets it. This chapter follows the Cisco UCS Manager 4.3 Network Management Guide (GUI and CLI). The B-Series blades and the 5108 chassis are end of sale since 2025-12-31, but topic 2.2 still names these UCS Manager objects.

<!-- section: switching-modes-uplinks | objectives: 2.2.3 -->
## Ethernet switching mode, uplinks and pinning

Each fabric interconnect runs in one of two **Ethernet switching modes** (Equipment > Fabric Interconnects > *FI* > General > Set Ethernet Switching Mode / Set Ethernet End-Host Mode):

| | End-host mode (default) | Switch mode |
| --- | --- | --- |
| Behavior toward the LAN | Acts as an end host that represents all servers; vNICs are pinned to uplinks | Traditional Layer 2 switch |
| Spanning Tree | Not run; loops avoided by never forwarding uplink to uplink and by sending a server's traffic out one uplink at a time | Runs STP |
| Use when upstream is | Layer 2 aggregation, VSS | Directly connected router, Layer 3 aggregation, "VLAN in a box" |
| vNIC fabric failover | Supported | Not supported |
| Disjoint Layer 2 networks | Supported | Not supported |

Changing the mode restarts the fabric interconnects (subordinate first, the primary after you acknowledge it in Pending Activities): plan an outage. In both modes, server-to-server unicast in the server array is switched by the fabric interconnect and never sent through uplink ports, while server-to-server multicast and broadcast go out all uplinks of the VLAN.

Fabric interconnect ports are **unconfigured** by default. For the LAN you set them as **server ports** (toward the IOMs or IFMs of a chassis) or **uplink ports** (toward the upstream switches, always trunks). Uplinks can be single links or port channels, including port channels to an upstream vPC pair; the port channel ID should match the upstream side. A **LACP policy** (created by default) sets **suspend-individual** (a member that receives no LACP PDUs is suspended instead of forwarding as an independent uplink) and the timer: **rate-fast** expects a PDU every second (3-second timeout), **rate-normal** every 30 seconds (90-second timeout). A **flow control policy** (root organization only) decides whether uplink ports send and honor IEEE 802.3x pause frames.

**Pinning.** Without a LAN pin group, UCS Manager pins each vNIC dynamically to an uplink port or port channel, and the choice can change after a flap or a reboot. A **LAN pin group** names a target uplink per fabric; the vNIC template references it (hard pinning). An uplink in a pin group still serves dynamically pinned vNICs.

> **Exam trap.** With hard pinning in end-host mode, if the pinned uplink goes down, the vNIC is not repinned and stays down. Dynamic pinning, or a port channel as the pin target, avoids that single point of failure.

<!-- section: vlans | objectives: 2.2.3 -->
## Named VLANs, VLAN groups and disjoint Layer 2

A **named VLAN** gives a name to a VLAN ID (LAN > LAN Cloud > VLANs). Service profiles reference the name, so changing the ID behind the name updates every server that uses it. Several names can share an ID (HR and Finance on VLAN 300 today, separate tomorrow), and names are case sensitive. The scope is **Common/Global** (both fabrics, same settings, recommended), **Fabric A**, **Fabric B**, or **Both Fabrics Configured Differently**.

```text
UCS-A# scope eth-uplink
UCS-A /eth-uplink # create vlan accounting 2112
UCS-A /eth-uplink/vlan* # set sharing none
UCS-A /eth-uplink/vlan* # commit-buffer
UCS-A /eth-uplink/vlan #
```

Created under `scope eth-uplink`, the VLAN is global; under `scope fabric a` inside `eth-uplink`, it exists on fabric A only. Nothing is applied until `commit-buffer` (the `*` in the prompt marks uncommitted changes). `set sharing` is `none` for a regular VLAN, `primary` or `isolated` for private VLANs.

| VLAN rule (UCS Manager 4.3) | Value |
| --- | --- |
| Default VLAN | VLAN 1; cannot be created, deleted or suspended; implicitly on every uplink and cannot be assigned or removed explicitly |
| Reserved block | 3915 to 4042 by default (128 IDs); the start is changeable in LAN > Global Policies, Reserved VLAN Start ID (2 to 3915), a change that reboots the fabric interconnects |
| Always reserved | 4043 to 4047 and 4094 to 4095; 1002 to 1005 on 6400, 6500 and 9108 100G fabric interconnects |
| FCoE VLAN overlap | A LAN VLAN and the FCoE VLAN of a VSAN must not share an ID (critical fault, traffic dropped) |
| Native VLAN | One per vNIC (radio button); changing it flaps the port |

**VLAN groups** bundle VLANs and assign them to uplink ports or port channels in one step (maximum 200 groups). An uplink that is not selected for a group stops carrying that group's VLANs. **VLAN permissions** (disabled by default) restrict which organizations can use a VLAN; a permitted organization's descendants inherit the permission. **VLAN port count** limits the number of port-VLAN instances per fabric interconnect (16,000 on current models without optimization); **VLAN port count optimization**, disabled by default, groups VLANs to raise it (108,000 on 6400, 6500 and 9108 100G).

**Disjoint Layer 2 networks** connect one domain to upstream networks that never meet (production and backup, two customers). By default every VLAN goes out every uplink (mutual inclusion). Once you assign uplinks to a VLAN, that VLAN uses only those uplinks (selective exclusion), and VLANs assigned to no uplink still use all uplinks. You assign uplinks to VLANs (LAN Uplinks Manager or VLAN groups), not the reverse. Requirements: end-host mode, the same VLANs on both fabrics, no VLAN shared between two disjoint networks, and one vNIC per disjoint network (a vNIC reaches only one).

> **Exam trap.** With soft pinning, if no uplink carries **all** VLANs of a vNIC, UCS Manager brings the vNIC down and raises Link Down and VIF Down faults, with no fault about the VLAN configuration. With hard pinning (LAN pin group), a mismatch raises a Pinning VLAN Mismatch warning and drops only the affected VLAN.

<!-- section: mac-pools | objectives: 2.2.3 -->
## MAC pools

A **MAC pool** (LAN > Pools > *organization* > MAC Pools) holds MAC addresses that UCS Manager hands to vNICs, so a service profile carries its MAC addresses from one blade to the next. Pools are defined in blocks:

| Setting | Detail |
| --- | --- |
| Block | First MAC address and size, **1 to 1,000** addresses per block; a pool can have several blocks |
| Prefix | Cisco recommends **00:25:B5** for unique addresses in the LAN fabric |
| Assignment order | **Default**: a random identity from the pool; **Sequential**: the lowest available identity |
| Name | 1 to 32 characters, not changeable after save |
| Organizations | In a multitenant system, the organization hierarchy restricts which applications or business services can use a pool |

```text
UCS-A# scope org /
UCS-A /org # create mac-pool MAC-FAB-A
UCS-A /org/mac-pool* # set assignmentorder sequential
UCS-A /org/mac-pool* # create block 00:25:B5:0A:00:00 00:25:B5:0A:00:FF
UCS-A /org/mac-pool/block* # commit-buffer
```

Cisco recommends embedding domain IDs in the blocks and using fabric-specific MAC and WWPN pools (Fabric-A, Fabric-B). Deleting a pool does not reclaim addresses already given out: a vNIC keeps its MAC address until its service profile or the vNIC is deleted, or the vNIC moves to another pool.

> **Exam tip.** A pool is used only when a vNIC (through a vNIC template, a LAN connectivity policy or the service profile) references it. A MAC pool alone assigns nothing.

<!-- section: network-policies | objectives: 2.2.3 -->
## Network control, adapter and LAN connectivity policies

The **network control policy** is referenced by vNICs:

| Setting | Options and default |
| --- | --- |
| CDP | Enabled or disabled |
| LLDP | Transmit and Receive, each enabled or disabled |
| Action on Uplink Fail | **link-down** by default: the vEthernet interface goes down when its uplink (border port) fails, so host teaming fails over; **warning** keeps the link up |
| MAC Security (forge) | **Allow** any source MAC; **Deny** accepts only the first MAC learned (port security). Use Allow for a VMware ESX installation and for NIC teaming |
| MAC Registration Mode | MAC addresses are installed on the native VLAN only by default; the other setting registers them on all VLANs of the vNIC, for hosts that run a trunking driver (the GUI and CLI guides word the recommended case differently, promiscuous mode or not) |

**Ethernet adapter policies** tune the host side of the adapter (queues, interrupts, RSS, offloads). The **default vNIC behavior policy** (root only) is **None** (no vNIC unless you define one) or **HW Inherit** (UCS Manager creates vNICs from the adapter when a service profile defines none); the Network Management Guide adds that HW Inherit is used when you do not specify a default vNIC behavior policy.

A **LAN connectivity policy** packages the vNICs of a server, so that a user with only `ls-compute` privileges can add network connections to service profiles (creating the policy takes `admin`, `ls-server` or `ls-network`). A service profile uses either a LAN connectivity policy or locally defined vNICs, never both: adding the policy **erases** the existing local vNIC configuration.

<!-- section: vnic-templates | objectives: 2.2.3 -->
## vNIC templates: initial, updating and redundancy pairs

A **vNIC template** (LAN > Policies > *organization* > vNIC Templates) defines how a vNIC connects to the LAN. It requires the named VLANs, MAC pool, QoS policy, LAN pin group, statistics threshold policy and network control policy it references to exist.

| Field | Meaning |
| --- | --- |
| Fabric ID, Enable Failover | Fabric A or B; failover lets the vNIC move to the other fabric interconnect when its own fails (CLI `set fabric a-b`) |
| Redundancy Type | **Primary** template (shares settings with its peer), **Secondary** (inherits shared settings), or **No Redundancy** |
| Target | **Adapter** (physical vNICs) or **VM** |
| Template Type | **Initial Template**: vNICs created from it are not updated when it changes. **Updating Template**: they are |
| VLANs, VLAN groups | Allowed VLANs, one marked native |
| MTU | **1500 to 9000**; must not exceed the MTU of the QoS system class used by its QoS policy |
| Policies | MAC pool, QoS policy, network control policy, pin group, stats threshold policy |

In a redundancy pair, VLANs, template type, MTU, network control, connection, QoS and statistics policies are synchronized from the primary; fabric ID (opposite fabric, set automatically), MAC pool, CDN source, description and pin group are not. Updating templates are recommended for production; a change to an updating template reaches every vNIC created from it, and changes that require a reboot are applied according to each service profile's maintenance policy (chapter 25).

```text
UCS-A# scope org /
UCS-A /org # create vnic-templ ESX-DATA-A
UCS-A /org/vnic-templ* # set fabric a
UCS-A /org/vnic-templ* # set mac-pool MAC-FAB-A
UCS-A /org/vnic-templ* # set mtu 9000
UCS-A /org/vnic-templ* # set nw-control-policy CDP-ON
UCS-A /org/vnic-templ* # set qos-policy GOLD
UCS-A /org/vnic-templ* # set type updating-template
UCS-A /org/vnic-templ* # commit-buffer
```

Binding an existing vNIC to a template reconfigures it to match, and if anything changes UCS Manager **reboots the server**. A bound vNIC can then only be changed through the template.

> **Exam trap.** Fabric failover is a vNIC feature in end-host mode only. A design that enables failover with the fabric interconnects in Ethernet switch mode does not fail over; one that wants SAN redundancy uses two vHBAs, one per fabric (chapter 24).

<!-- section: qos | objectives: 2.2.3 -->
## QoS system classes, QoS policies and MTU

Inside the domain, UCS splits each Ethernet link into eight virtual lanes. Two carry internal system and management traffic; six are the **QoS system classes** (LAN > LAN Cloud > QoS System Class):

| Class | Properties |
| --- | --- |
| Platinum, Gold, Silver, Bronze | Disabled until you enable them; configurable CoS (0 to 6), weight (0 to 10, `best-effort` or `none`), drop or no-drop, MTU |
| Best Effort | Basic Ethernet lane; drop class; default MTU 1500; enabled and cannot be disabled |
| Fibre Channel | Lane for vHBA traffic; no-drop; MTU fixed (2240 bytes internally on 6400, 6536 and 9108 100G); enabled and cannot be disabled |

On current fabric interconnects every class except Fibre Channel defaults to MTU 1500 and accepts up to 9216 bytes; a vNIC accepts up to 9000. Jumbo frames therefore need **both** an enabled class with a large MTU and a vNIC MTU at or below it. Changing the MTU, the drop setting or the CoS of an enabled class briefly interrupts traffic for the whole domain. For end-to-end no-drop (PFC), configure the same CoS values on UCS and on the upstream Nexus switches.

```text
UCS-A# scope eth-server
UCS-A /eth-server # scope qos
UCS-A /eth-server/qos # scope eth-classified gold
UCS-A /eth-server/qos/eth-classified # enable
UCS-A /eth-server/qos/eth-classified* # set mtu 9216
UCS-A /eth-server/qos/eth-classified* # set weight 5
UCS-A /eth-server/qos/eth-classified* # commit-buffer
```

A **QoS policy** (`create qos-policy`, then `create egress-policy`) maps a vNIC or vHBA to a class with `set prio`: Platinum, Gold, Silver or Bronze for vNICs, FC for vHBAs only (a vNIC cannot use a policy whose priority is fc). **Host control** (`set host-cos-control {full | none}` in the egress policy, no effect on vHBAs) `full` lets the host's CoS marking stand; `none` (UCS Manager controls) applies the class's CoS. `set rate` limits the average rate (default `line-rate`) with a burst size. The policy reaches a vNIC through its vNIC template.

> **Exam trap.** If you delete a QoS policy in use, the affected vNICs and vHBAs are assigned to Best Effort. If you disable a class that a policy uses, they also leave that class: in most cases they land in Best Effort, and the GUI and CLI guides word the CoS 0 exception differently (a class configured with CoS 0 may be used instead). Either way, traffic keeps flowing with a priority you did not plan, and no error stops the change.

<!-- section: key-points -->
## Key points

- End-host mode is the default: no STP, vNICs pinned to uplinks, required for fabric failover and disjoint Layer 2. Switch mode runs STP and suits a directly connected router or Layer 3 aggregation. Changing modes reboots the fabric interconnects.
- Named VLANs abstract IDs; VLAN 1 is implicit on every uplink; 3915-4042 (movable), 4043-4047 and 4094-4095 are reserved; LAN VLANs must not overlap FCoE VLAN IDs.
- Disjoint Layer 2: assign uplinks to VLANs; a vNIC reaches one disjoint network; soft-pinning mismatch brings the vNIC down, hard-pinning mismatch drops the VLAN with a warning.
- MAC pools: blocks of up to 1,000, prefix 00:25:B5, Default (random) or Sequential assignment, fabric-specific pools recommended.
- Network control policy: CDP and LLDP, Action on Uplink Fail (link-down by default), MAC Security Allow/Deny, MAC registration on the native VLAN by default.
- vNIC templates: initial (one-time copy) vs updating (changes propagate), fabric failover in end-host mode only, primary/secondary redundancy pairs, MTU 1500-9000 within the class MTU.
- QoS: six configurable lanes (Platinum, Gold, Silver, Bronze, Best Effort, Fibre Channel); Best Effort and Fibre Channel always on; QoS policies select the class; vNICs of a deleted policy or a disabled class lose their class and fall back (Best Effort in most cases).
