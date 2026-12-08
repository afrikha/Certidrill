Objective 3.1.c asks you to configure and verify the two spanning-tree protocols a modern campus runs, Rapid PVST+ (Cisco's per-VLAN RSTP) and MST (IEEE 802.1s, one tree per group of VLANs), and the enhancements that protect the topology: BPDU guard, root guard, loop guard, BPDU filter and EtherChannel guard. The CCNA basics (bridge ID, root election, port costs) are assumed; ENCOR items test why RSTP converges quickly, how an MST region is defined, what breaks when two switches disagree on it, and which guard matches a symptom. Examples use Catalyst 9000 switches, where Rapid PVST+ is the default mode.

<!-- section: rstp-operation | objectives: 3.1.3 -->
## RSTP: roles, states and rapid convergence

RSTP keeps the 802.1D root election and path costs but replaces timer-driven convergence with a handshake.

| Port role | Definition | State in a stable topology |
| --- | --- | --- |
| Root | Best path to the root bridge, one per non-root switch | Forwarding |
| Designated | Best port toward a segment, one per segment | Forwarding |
| Alternate | Receives a better BPDU from another switch; standby for the root port | Discarding |
| Backup | Receives a better BPDU from another port of the same switch (shared segment) | Discarding |
| Disabled | Administratively down | — |

RSTP has three port states: **discarding** (replaces disabled, blocking and listening), **learning** and **forwarding**. Every switch sends BPDUs every hello time (2 seconds by default), and information is aged out after three missed hellos.

What makes it rapid:

- **Proposal/agreement** on point-to-point links. A designated port proposes; the neighbor synchronizes (puts its non-edge designated ports in discarding or keeps them as edge ports), answers with an agreement, and the designated port forwards at once. The handshake moves from the root toward the leaves.
- **Alternate port takeover.** When the root port fails, the alternate port becomes root port and forwards immediately.
- **Link type.** Full-duplex ports are point-to-point and half-duplex ports shared by default. Only point-to-point links use proposal/agreement; a shared link or a legacy 802.1D neighbor falls back to timers (forward delay 15 seconds per phase). `spanning-tree link-type point-to-point` forces the type.
- **Edge ports** (`spanning-tree portfast`) forward immediately and connect a single end station.

**Topology changes.** In RSTP, only a non-edge port moving to forwarding is a topology change; an edge port going up or down is not. The switch that detects it flushes MAC addresses learned on its non-edge ports and propagates BPDUs with the TC flag set, instead of 802.1D's separate TCN BPDUs (still processed for compatibility).

Rapid PVST+ runs one RSTP instance per VLAN:

```text
DSW1(config)# spanning-tree mode rapid-pvst
DSW1(config)# spanning-tree vlan 10,30 root primary
DSW1(config)# spanning-tree vlan 20,40 root secondary
DSW2(config)# spanning-tree vlan 20,40 root primary
DSW2(config)# spanning-tree vlan 10,30 root secondary
```

Each distribution switch is root for half the VLANs, so each access uplink forwards for some VLANs and is alternate for the others. The cost: one instance, and one set of BPDUs, per VLAN.

> **Exam trap.** UplinkFast and BackboneFast are 802.1D add-ons. On Catalyst 9000 they can be configured in Rapid PVST+ or MST mode, but stay inactive until the mode is changed to PVST+: RSTP already includes their behaviour (alternate port takeover, faster aging of lost information). They are never the answer for an RSTP convergence problem.

<!-- section: mst-configuration | objectives: 3.1.3 -->
## MST: regions, instances and configuration

MST maps many VLANs onto a few spanning-tree instances, each an RSTP tree. A campus with 400 VLANs and two distribution switches needs two topologies, not 400.

| Term | Meaning |
| --- | --- |
| MST region | Switches with the **same region name, revision number and VLAN-to-instance mapping** |
| IST (instance 0) | Internal spanning tree of the region; the only instance that sends and receives BPDUs; carries the other instances' information as M-records |
| MSTI (instances 1–4094) | User instances, local to the region; share the IST's timers |
| CST | The tree that connects regions and non-MST switches |
| CIST | The ISTs of all regions plus the CST |

Limits and defaults on Catalyst 9000: up to **65 instances** per region, instance IDs 0 to 4094; a VLAN belongs to one instance only; all VLANs are mapped to the IST until you map them elsewhere; region name case-sensitive, up to 32 characters; revision 0 to 65535; bridge priority 32768 in steps of 4096; port priority 128; max hops 20.

```text
DSW1(config)# spanning-tree mst configuration
DSW1(config-mst)# name CAMPUS
DSW1(config-mst)# revision 1
DSW1(config-mst)# instance 1 vlan 10-19
DSW1(config-mst)# instance 2 vlan 20-29
DSW1(config-mst)# show pending
DSW1(config-mst)# exit
DSW1(config)# spanning-tree mode mst
DSW1(config)# spanning-tree mst 0 root primary
DSW1(config)# spanning-tree mst 1 root primary
DSW1(config)# spanning-tree mst 2 root secondary
```

DSW2 receives the same region block with `spanning-tree mst 2 root primary` and `root secondary` for instances 0 and 1; every access switch receives the same region block and `spanning-tree mode mst`.

- Changes made in `config-mst` mode are applied on `exit`; `show pending` displays them before they apply.
- `spanning-tree mst N priority` takes 0 to 61440 in steps of 4096; `root secondary` sets 28672; `spanning-tree mst max-hops` (1–255) bounds how far a BPDU travels inside the region.
- Changing the spanning-tree mode restarts every instance and disrupts traffic; MST and Rapid PVST+ cannot run on the same switch at the same time.
- Verify with `show spanning-tree mst configuration` (name, revision, mapping), `show spanning-tree mst 1` and `show spanning-tree mst interface`.

> **Exam trap.** MST costs and priorities are per **instance**, not per VLAN. `spanning-tree vlan 10 priority 4096` does nothing for MST; the command is `spanning-tree mst 1 priority 4096`, and it affects every VLAN mapped to instance 1.

<!-- section: mst-boundaries | objectives: 3.1.3 -->
## MST boundaries and interoperation

A port that connects to a switch outside the region is a **boundary port**: a neighbor in another MST region (different name, revision or mapping) or a switch running RSTP, PVST+ or Rapid PVST+. MSTIs are local to their region: across a boundary, only the IST, as part of the CIST, interacts with the outside.

Consequences that exam items build on:

- **A configuration mismatch splits the region.** One access switch configured with `revision 2`, or with VLAN 25 mapped to instance 1, is a separate region. Its uplinks become boundary ports, its VLAN-to-instance load balancing no longer follows the design, and traffic can take unexpected paths, although nothing appears "down".
- **Interoperation with PVST+.** For load balancing between a PVST+ or Rapid PVST+ domain and an MST region, all MST boundary ports must forward; that happens when the IST root is also the CST root, so place the root inside the MST region. With several MST regions, one region contains the CST root and the others need a better path to it through the MST cloud than through the PVST+ cloud.
- **Root guard on a boundary port** that would become root port blocks it in **all** instances.

| Symptom | Likely cause |
| --- | --- |
| A switch shows uplinks as boundary ports toward neighbors that run MST | Region name, revision or VLAN mapping differs; compare `show spanning-tree mst configuration` |
| VLAN 25 follows instance 0's path instead of instance 2's on one switch | VLAN 25 not mapped on that switch, so it stays in the IST |
| Instance 2 load balancing works inside the region but not toward a legacy switch | Expected: MSTIs do not cross the boundary |
| `spanning-tree vlan` commands accepted but no effect | Switch runs MST; use `spanning-tree mst` commands |

Technician's note: when adding VLANs to an MST campus, map them on every switch in the same change window: the first switch updated becomes a one-switch region until the others match.

<!-- section: stp-enhancements | objectives: 3.1.3 -->
## Root guard, BPDU guard and the other enhancements

Every enhancement below works in PVST+, Rapid PVST+ and MST.

| Feature | Command | Configure on | Trigger | Result |
| --- | --- | --- | --- | --- |
| BPDU guard | `spanning-tree bpduguard enable` (interface) or `spanning-tree portfast bpduguard default` (global, PortFast ports) | Host ports | Any BPDU received | Whole port **error-disabled** |
| Root guard | `spanning-tree guard root` (interface) | Designated ports toward switches that must never lead to the root (distribution downlinks) | Superior BPDU that would make it a root port | Port **root-inconsistent** (blocked), recovers when superior BPDUs stop |
| Loop guard | `spanning-tree guard loop` (interface) or `spanning-tree loopguard default` (global) | Root and alternate ports on point-to-point links | BPDUs stop arriving on a root or alternate port | Port **loop-inconsistent** (blocked) instead of becoming designated |
| BPDU filter | `spanning-tree portfast bpdufilter default` (global) or `spanning-tree bpdufilter enable` (interface) | Rarely; see below | — | Stops sending (and receiving) BPDUs |
| EtherChannel guard | `spanning-tree etherchannel guard misconfig` (global) | Switch | One side bundles (`on`), the other does not | Ports error-disabled |

```text
ASW1(config)# spanning-tree portfast default
ASW1(config)# spanning-tree portfast bpduguard default
ASW1(config)# interface TenGigabitEthernet1/1/1
ASW1(config-if)# spanning-tree guard loop
DSW1(config)# interface range GigabitEthernet1/0/1 - 24
DSW1(config-if-range)# spanning-tree guard root
```

Details that decide answers:

- **BPDU guard** at interface level works with or without PortFast; the global form applies to ports that are operationally PortFast. Recovery is manual (`shutdown` then `no shutdown`) unless `errdisable recovery cause bpduguard` is configured. `errdisable detect cause bpduguard shutdown vlan` shuts down only the offending VLAN instead of the port.
- **Root guard** and **loop guard** cannot be enabled on the same port. Root guard applies to all VLANs of the interface.
- **BPDU filter, global vs interface.** The global form acts only on PortFast-operational ports: they send a few BPDUs at link-up, and a received BPDU removes PortFast and the filter, so the port takes part in spanning tree again. The interface form stops sending and receiving BPDUs unconditionally, which effectively disables spanning tree on the port and can create loops.
- **PortFast** on a trunk toward a hypervisor needs `spanning-tree portfast trunk`; plain `spanning-tree portfast` does not apply to trunk ports.

| Scenario | Answer |
| --- | --- |
| A user connects a small switch; the port must shut down | BPDU guard |
| A new access switch with priority 0 must not take the root role | Root guard on the distribution ports facing it |
| A fiber uplink fails in one direction; the blocked port must not start forwarding | Loop guard on the uplinks |
| A port to a service provider must neither send nor process BPDUs | Interface `spanning-tree bpdufilter enable`, knowing the loop risk |
| A misconfigured `on` channel against a switch without a channel | EtherChannel guard |

Verification: `show spanning-tree summary` (mode and global PortFast, BPDU guard, BPDU filter and loop guard defaults), `show spanning-tree interface GigabitEthernet1/0/5 detail`, `show interfaces status err-disabled`.

> **Exam trap.** Root guard does not stop BPDUs and does not err-disable anything. A root-inconsistent port is blocked only while it receives superior BPDUs and recovers by itself. If the stem says the port is **err-disabled**, the feature is BPDU guard (or EtherChannel guard), not root guard.

<!-- section: key-points -->
## Key points

- RSTP roles: root, designated, alternate, backup; states: discarding, learning, forwarding.
- Rapid convergence = proposal/agreement on point-to-point links, alternate port takeover, edge ports; shared links and 802.1D neighbors use timers.
- RSTP topology change: non-edge port to forwarding only; TC flag in BPDUs; flush on non-edge ports.
- UplinkFast and BackboneFast are inactive in Rapid PVST+ and MST.
- MST region = same name, revision and VLAN-to-instance mapping; IST = instance 0; up to 65 instances; all VLANs in the IST by default; max hops 20.
- `spanning-tree mst configuration`, `instance N vlan`, `name`, `revision`, `show pending`, `exit` applies; then `spanning-tree mode mst`.
- Mismatched region = boundary ports; MSTIs stop at the boundary; keep the CST root inside the MST region when interoperating with PVST+.
- BPDU guard → err-disabled; root guard → root-inconsistent; loop guard → loop-inconsistent; root guard and loop guard exclusive.
- BPDU filter global = PortFast ports, reverts on BPDU receipt; interface = no BPDUs at all.
