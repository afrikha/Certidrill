When a switched network connects to an ACI fabric at Layer 2, two loop mechanisms meet: spanning tree on the external switches, and the Mis-Cabling Protocol (MCP) on the leafs. This chapter covers how the fabric transports BPDUs, what MST and topology changes require, how MCP detects a loop and what it does to the port, and how MCP compares with the other loop protections.

Topology for the chapter: two external switches, SW1 and SW2, run spanning tree. SW1 connects to Leaf101, SW2 connects to Leaf102, and VLAN 10 is extended through the fabric with the EPG `EPG-Legacy` in the bridge domain `BD-Legacy`. SW1 and SW2 may also have a direct link between them.

<!-- section: stp-in-aci | objectives: 3.1.1 -->
## The fabric does not run spanning tree

Leaf switches **do not take part in STP** and generate no BPDUs. Toward the external switches, the fabric behaves like a **hub for BPDUs**: it receives a BPDU on one port and floods it to other ports. SW1 and SW2 see each other's BPDUs through the fabric, detect the redundant path, and **an external switch blocks one of its ports**. A leaf never blocks a port because of spanning tree.

The scope of this flooding is the point to remember:

| Traffic | Flooded to |
| --- | --- |
| Ordinary broadcast in a bridge domain | All ports of the bridge domain, in all its EPGs and VLANs |
| BPDU | Only the ports with the **same encapsulation VLAN from the same VLAN pool** |

The leaf gives each encapsulation VLAN its own fabric identifier, the FD VLAN VNID, derived from the VLAN pool and the VLAN ID. BPDUs travel with this VNID, not with the bridge domain VNID. This leads to four rules:

- Connect all switches of one external Layer 2 domain with the **same encapsulation VLAN** and the **same physical domain and VLAN pool**.
- The same VLAN taken from two pools gives two VNIDs. The BPDUs do not cross, while data traffic does: a loop can form without STP seeing it.
- The same VLAN and pool used by two EPGs on different leafs lets BPDUs cross from one EPG to the other.
- An EPG with **intra-EPG isolation** does not forward BPDUs.

> **Exam trap.** "The leaf becomes the root bridge" and "the leaf blocks the redundant port" are always wrong. The root and the blocked port are on the external switches.

<!-- section: external-design | objectives: 3.1.1 -->
## Connecting external switches safely

A loop escapes STP when **two different VLANs of the same external network are mapped to one bridge domain**. Broadcast from VLAN 10 leaves the fabric on VLAN 20, but the BPDUs of VLAN 10 stay in VLAN 10. If something outside the fabric also bridges VLAN 10 with VLAN 20, for example a cable between an access port of each VLAN, the traffic circulates and no switch sees the loop. The fabric must be the only connection between the two VLANs.

| Recommendation | Reason |
| --- | --- |
| Connect each external switch pair to a leaf pair with a **vPC** | A single logical link: no redundant path to block |
| Use LACP, and keep **Suspend Individual Port** for switches | A miscabled or unconfigured link is suspended instead of forwarding |
| Map one VLAN to one EPG and one bridge domain for extended VLANs | BPDUs and broadcast traffic have the same scope |
| Set Layer 2 unknown unicast to Flood with Clear Remote MAC Entries | Fast convergence after an STP change (see the bridge domain chapter) |
| Enable **BPDU guard** on ports for servers | The port is error-disabled if someone connects a switch |

Two details of the spanning tree configuration on the external side:

- **Link type.** Rapid STP treats a full-duplex link as point-to-point, with one neighbor. The fabric can join **more than two switches** in the same VLAN. In that case, set the link type to **shared** on the ports of the external switches toward ACI.
- **Tagged and untagged ports.** If some ports of the EPG use the VLAN tagged and others untagged, a switch on an access port can receive a tagged BPDU and put its port in an inconsistent state. Use the same mode for all ports that connect to external switches.

BPDU guard and BPDU filter are in a **spanning tree interface policy** of the access policies, which you add to the leaf interface policy group. Both are disabled by default. BPDU guard is only for host ports: on a port to an external switch it would disable the connection at the first BPDU.

<!-- section: mst-tcn | objectives: 3.1.1 -->
## MST and topology changes

**PVST+ and Rapid PVST+** send BPDUs per VLAN with a tag, so they follow the encapsulation VLAN of the EPG. **MST** sends **untagged** BPDUs, on the native VLAN only. No EPG normally receives untagged traffic, so MST needs two extra objects:

1. **An EPG for the native VLAN.** Create an EPG, for example with `vlan-1`, and add a static port in an untagged or 802.1p mode on every port toward the MST switches. This EPG floods the MST BPDUs between the switches.
2. **An MST region policy.** In **Fabric > Access Policies > Policies > Switch > Spanning Tree**, enter the region name, the revision and the instance-to-VLAN mapping of the external network. Apply the policy to the leafs with a switch policy group.

The region policy exists for **topology change notifications (TCN)**. A leaf does not compute spanning tree, but it reads the TCN. It then **flushes the endpoints learned in the affected VLAN** of the bridge domain, so that traffic follows the new path. In MST, the TCN names an instance, not a VLAN: the mapping tells the leaf which VLANs to flush.

To limit the flushes, do not use the same encapsulation VLAN for local servers and for the external network.

> **Exam trap.** The MST region policy does not make the fabric join the region. Without the native VLAN EPG, the external switches do not exchange MST BPDUs through ACI.

<!-- section: mcp-operation | objectives: 3.1.1 -->
## How MCP detects a loop

MCP does not depend on STP. A leaf sends a small **Layer 2 MCP packet** on its access ports. If the fabric receives **one of its own MCP packets** back on an access port, a loop exists outside the fabric. The leaf then puts a port in the **error-disabled** state and raises fault **F2533**. A key in the policy identifies the packets of this fabric.

Enabling MCP takes two levels:

| Level | Policy | Default |
| --- | --- | --- |
| Global | **Fabric > Access Policies > Policies > Global > MCP Instance Policy default**: Admin State and Key | **Disabled** |
| Interface | **Fabric > Access Policies > Policies > Interface > MCP Interface**, added to the interface policy group | **Enabled** |

Enabling the global policy with a key therefore starts MCP on all access ports. Use an interface policy to exclude a port.

Parameters of the global policy:

| Parameter | Default | Meaning |
| --- | --- | --- |
| Transmission frequency | 2 seconds (range 100 ms to 300 s) | Interval between MCP packets |
| Loop detect multiplication factor | 3 | Number of packets received before the port is declared looped |
| Initial delay | Check the policy | Time after startup during which MCP takes no action, so that external STP can converge. Set 0 if the external network does not run STP |
| Loop protection action | Port Disable | Cleared: MCP only reports the loop |
| Enable MCP PDU per VLAN | Cleared | Sends tagged MCP packets in the EPG VLANs of the port |

With the default values, detection takes about **7 seconds**: (2 × 3) plus half an interval. Aggressive timers bring it to about 400 ms, at the cost of CPU load.

> **Exam trap.** MCP is enabled on every interface by default, yet it does nothing in a new fabric: the **global** policy is disabled. A question that shows "Interface MCP enabled" and a loop that is not detected usually points there.

<!-- section: mcp-vlan-strict | objectives: 3.1.1 -->
## Per-VLAN packets, strict mode and port choice

**Per-VLAN packets.** By default, MCP packets are **untagged**. A loop that exists only in a tagged VLAN, because the native VLAN is pruned or blocked, is not seen. **Enable MCP PDU per VLAN** sends a tagged packet in each EPG VLAN of the port. The option exists in the global policy (disabled by default) and in the interface policy (enabled by default), and both must be enabled. Two limits apply:

- 256 VLANs per interface by default: with more VLANs, only the first 256 are checked. Since release 6.0(2) the limit can be raised, up to 2000 VLANs on a port.
- The per-VLAN option changes the **detection**. The classic action still disables the **whole port**, with all its VLANs. Release 6.2(3) adds an interface option, **Per-VLAN Disable**, which suspends only the looped VLAN. It requires non-strict mode, and the VLAN is not restored automatically.

**Strict mode.** In the default non-strict mode, a port forwards data as soon as it is up, so a loop can exist until MCP detects it. In strict mode, set in the MCP interface policy, the port checks first and forwards afterwards:

1. The port comes up. During the **initial delay** (0 seconds by default), only control packets such as LLDP, CDP and STP pass. Set 45 to 60 seconds if the external network runs STP.
2. During the **grace period** (3 seconds by default), the port sends MCP packets at a fast rate. **One** returned packet is enough to error-disable the port, even if the global action is not Port Disable.
3. With no loop detected, the port starts to forward data and uses the global timers.

Strict mode set on a port that is already up has no effect until the port goes down and up again.

**Which port is disabled.** Disabling one port is enough to break the loop. The leafs compare a priority built from the fabric, the leaf, the vPC and the port identifiers. A vPC is kept in preference to a port channel, and a port channel in preference to a single port. You cannot choose the port. On a vPC, both peers send MCP packets. On a port channel, only the first operational member does.

<!-- section: recovery | objectives: 3.1.1 -->
## Recovery of a disabled port

A port disabled by MCP carries no user traffic until it is enabled again:

- **Manually**: remove the loop, then disable and enable the interface.
- **Automatically**: in **Fabric > Access Policies > Policies > Global > Error Disabled Recovery Policy**, enable recovery for the event. The interval is **300 seconds** by default, and **no event is enabled** by default. The events include a loop detected by MCP, BPDU guard and frequent endpoint moves.

<!-- section: loop-protection-compare | objectives: 3.1.1 -->
## Comparing the loop protections

| Mechanism | What it detects | Action | Default |
| --- | --- | --- | --- |
| STP on the external switches | Redundant Layer 2 path in a VLAN | An external port is blocked | External configuration |
| **MCP** | The fabric receives its own MCP packet | Port error-disabled | Disabled globally |
| EP Loop Protection | A MAC address moves too often | Port disabled, or learning disabled in the bridge domain | Disabled |
| Rogue EP Control | An endpoint moves too often | Only this endpoint is frozen | Disabled |
| BPDU guard | A BPDU on a host port | Port error-disabled | Disabled |
| Storm control | Broadcast, multicast or unknown unicast above a rate | Excess traffic dropped (the shutdown action is not supported since release 4.1(1)) | Not configured |
| LLDP wiring check | A cable between two leaf ports of the fabric | Port carries no data traffic | Built in |

These features are complementary. Enable MCP at least on every port that faces an external switch, within the scale limits. MCP finds the looped port, whereas endpoint controls and storm control limit the effects.

> **Exam tip.** Read the scope in the question. "Without affecting other endpoints" means Rogue EP Control. "Error-disable the interface when the fabric sees its own frame" means MCP. "A switch was plugged into a server port" means BPDU guard.

<!-- section: verify | objectives: 3.1.1 -->
## Verification

Extract of the command output on a leaf port with a loop:

```text
LEAF2#show mcp internal info interface eth 1/2
------------------------------------------
Interface: Ethernet1/2
BPDU Guard: disabled
BPDU Filter: disabled
Port State: down
Interface MCP enabled: true
------------------- STP STATS --------------------
RSTP Count: 4
RSTP TC Count: 4
--------------- LOOP-DETECTION STATS ---------------
MCP packets sent(Per-vlan): 1278
MCP packets received: 23
MCP loop detected at: Tue Jul 19 09:34:46 2022
MCP loop detected in VLAN: 100
```

- `MCP packets received` normally stays at 0.
- The STP counters show whether BPDUs and topology changes arrive from the external switch.
- `show mcp internal info vlan` with the internal VLAN number shows the topology changes for this VLAN.
- On the APIC, `moquery -c faultInst -f 'fault.Inst.code=="F2533"'` lists the loops that MCP detected.

<!-- section: key-points -->
## Key points

- The fabric does not run STP. It floods BPDUs, and the external switches block the redundant port.
- BPDUs are flooded per encapsulation VLAN and VLAN pool, not in the whole bridge domain. Use the same VLAN and the same domain for one external network.
- MST needs an EPG for the untagged native VLAN and an MST region policy on the leafs. A TCN flushes the endpoints of the VLAN.
- MCP: disabled globally, enabled on interfaces, needs a key. Detection takes about 7 seconds by default.
- The fabric receives its own MCP packet: port error-disabled and fault F2533.
- MCP packets are untagged unless MCP PDU per VLAN is enabled. The classic action disables the whole port.
- Strict mode checks for a loop before the port forwards data.
- Automatic recovery from the error-disabled state must be enabled per event and waits 300 seconds.
