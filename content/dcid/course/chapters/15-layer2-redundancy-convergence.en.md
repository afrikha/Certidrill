Layer 2 has no hop count to stop a loop. A redundant Layer 2 network must therefore either **block** a link or make several links **look like one**. This choice fixes the usable bandwidth, the time to recover and, above all, how many devices suffer from one mistake. This chapter compares the designs. Chapter 14 holds the details of vPC, chapter 16 the mobility of endpoints, and chapter 110 the extension between sites.

<!-- section: options | objectives: 1.3.2 -->
## Five ways to make Layer 2 redundant

| Design | How it avoids loops | Links in use | Survives | Main limit |
| --- | --- | --- | --- | --- |
| Spanning tree, two uplinks | Blocks one uplink per VLAN | Half, for a given VLAN | One link or one switch | Reconvergence of the whole Layer 2 domain |
| Active/standby network cards | The host uses one card | Half | One link or one switch | The host must notice the failure |
| Port channel to **one** switch | One logical link | All | One link | The switch is a single point of failure |
| **vPC** to a switch pair | One logical link to two switches | All | One link or one switch | Two switches, no more |
| **EVPN multihoming** (Ethernet segment) | One port channel to several leaves, synchronized by BGP | All | One link or one switch, with up to four leaves | Supported models; NX-OS 10.6(1)F or later |

EVPN multihoming is more recent than the exam topics. It needs no peer link and accepts two, three or four leaf switches, all active: active/standby isn't supported. vPC and EVPN multihoming can live in the same fabric, but a leaf uses **one or the other**. It can't be used on a Multi-Site border gateway.

Behind these access designs, the network between the switches is the second choice:

| Between the switches | Links in use | Failure domain of Layer 2 |
| --- | --- | --- |
| Trunks with spanning tree | Some are blocked | Every switch that carries the VLAN |
| Trunks in a double-sided vPC | All | Every switch that carries the VLAN |
| **Routed links and VXLAN EVPN** | All, by equal-cost routing | The leaves that have the segment; no spanning tree between the leaves and the spines |

> **Exam trap.** "The server must survive the loss of a switch" excludes a port channel to one switch, even with four links and LACP. Links protect against links; only a second switch protects against a switch.

<!-- section: capacity | objectives: 1.3.2 -->
## Redundant is not the same as sufficient

A design that survives a failure may still be too small after it. Compare the capacity **before** and **after**.

```text
Access switch with 2 uplinks of 100 Gb/s; measured peak 130 Gb/s

                         Normal       One uplink lost
Spanning tree, 1 VLAN    100 Gb/s     100 Gb/s
vPC, all VLANs           200 Gb/s     100 Gb/s
vPC, 4 x 100 Gb/s        400 Gb/s     300 Gb/s (200 if a switch is lost)
```

With spanning tree and all VLANs on one root, the peak of 130 Gb/s doesn't fit, even on a normal day. With a vPC of two links, it fits until the first failure. If the requirement is "full performance after the loss of any switch", four links are needed, two on each switch: 200 Gb/s remain.

Spanning tree can share the load by giving each half of the VLANs a different root. Both uplinks then carry traffic, but a single busy VLAN still uses one link, and the operations team must keep the distribution balanced.

<!-- section: convergence | objectives: 1.3.3 -->
## What converges after a failure, and how fast

Convergence has three parts: **detect** the failure, **choose** another path, **relearn** the addresses. The best design removes the second part.

| Event | What happens | Design lever |
| --- | --- | --- |
| Member of a port channel or vPC fails | The hash moves the flows to the other members; the spanning tree topology **doesn't change** when the bundle is the only path. With two bundles in parallel, the lost bandwidth raises the cost of one and can change the choice | Port channels everywhere |
| Uplink of a spanning tree switch fails | An alternate port takes over; MAC addresses are flushed and learned again, with flooding | Rapid PVST+ or MST on all switches |
| Root bridge fails | New election | Place the root and its backup on purpose; `peer-switch` on a vPC pair |
| A host port comes up | An ordinary port goes through the spanning tree states | Edge ports for hosts: they forward at once and generate no topology changes |
| A vPC peer returns | It attracts traffic before its routing is ready | Delay the vPC ports (`delay restore`) |

Orders of magnitude from the Nexus guides:

- Classic 802.1D needs about **50 seconds** with its default timers. Rapid PVST+ can reconfigure in **less than 1 second**. Its fast transition is a handshake between two bridges on a **point-to-point** link. A half-duplex port counts as shared and falls back to 802.1D behavior.
- One old 802.1D switch brings back the slow timers on its links. Use the same mode in the whole Layer 2 domain.
- On a vPC pair without `peer-switch`, the failure or the return of the primary, when it is the root, can interrupt traffic for about 3 seconds. With `peer-switch`, both peers appear as one root and nothing has to be recalculated (vPC design guide, written for Nexus 7000).

A port channel that loses a member remaps flows. With ordinary hashing, **all** flows can be distributed again over the remaining links. With **resilient hashing**, which is disabled by default, only the flows of the failed link move. Ask for it when reordered packets or moved flows are a stated problem.

> **Exam trap.** The *return* of a device can cost more than its failure. If a stem says "traffic is lost for one minute after the repaired switch comes back", faster failure detection changes nothing. The answer is a delay that keeps the ports down until routing is ready.

<!-- section: spanning-tree-role | objectives: 1.3.2, 1.3.3 -->
## Spanning tree as a safety net

In a vPC design, spanning tree no longer chooses the paths, but it **stays enabled** on every VLAN. It is the only protection against a cable plugged in the wrong place.

| Requirement | Choice |
| --- | --- |
| Many VLANs, large Layer 2 domain | **MST**: 800 VLANs in two instances (plus instance 0) instead of 800 instances |
| Few VLANs, different paths per VLAN, simple operations | Rapid PVST+ (the NX-OS default) |
| Stable root | Root on the aggregation pair, root guard toward the access switches: it blocks a port that receives superior BPDUs, then unblocks it by itself when they stop |
| A host must never influence the topology | Edge port with BPDU guard, which shuts the port down when a BPDU arrives |
| Detect a link that works in one direction only | Bridge Assurance between switches, not on vPC member ports |

Decide the MST regions **early**. The region definition must be identical on both vPC peers. Changing it later on a running pair creates an inconsistency that can suspend vPC ports, so it becomes a maintenance operation.

<!-- section: failure-domain | objectives: 1.3.2 -->
## The size of the failure domain

A broadcast storm, a loop or a duplicate address reaches **every port of the VLAN**, whatever the number of links. Redundancy doesn't limit it, and adds paths for it to follow. The lever is the span of the segment.

```text
40 racks, 30 servers per rack

VLAN present in every rack:         40 x 30 = 1,200 servers in one flood domain
VLAN limited to a pod of 8 racks:    8 x 30 =   240 servers; 5 pods
VLAN limited to one rack:                 30 servers; every move is a new address
```

| Boundary | What it stops | What it costs |
| --- | --- | --- |
| VLANs allowed only where needed on the trunks | Useless flooding | Discipline at each change |
| Routing at the leaf or at the pod | All Layer 2 faults | No Layer 2 mobility beyond it |
| VXLAN EVPN segment on chosen leaves | Loops across the core; less unknown unicast flooding | **Broadcast is still flooded** inside the segment |
| Storm control on the access ports | The excess of a storm: it is dropped, and the port stays up by default | A threshold that must fit normal traffic |
| Multi-Site border gateways (chapter 110) | They separate the flood domains of the sites and can limit the rate of broadcast, unknown unicast and multicast traffic | Border gateways and a second level of operations |

VXLAN EVPN is often presented as the end of Layer 2 problems. It removes spanning tree from the core and spreads MAC addresses with BGP. A segment present on all leaves nevertheless remains **one broadcast domain**. A stretched fabric over two sites also stretches this domain; Cisco describes separate fabrics as the way to contain a failure.

> **Exam trap.** "A storm in one building must not reach the other" is not a redundancy requirement. More links, faster convergence and vPC all fail it. Look for the option that **ends the flood domain** or limits it at the boundary.

<!-- section: worked-example | objectives: 1.3.2, 1.3.3 -->
## Worked example: a new server hall

A logistics company builds a hall of 24 racks. Its virtual machines move between racks.

```text
R1  A server keeps its network after the loss of any one switch
R2  Both links of a server carry traffic in normal operation
R3  The loss of a link between switches changes no spanning tree topology
R4  A virtual machine can move to any rack without a new address
R5  No blocked links between the racks and the core
R6  The core may grow to four switches
```

| Option | Verdict |
| --- | --- |
| Rapid PVST+ with two aggregation switches, active/standby cards | Fails R2, R3 and R5 |
| Servers in a port channel to one leaf, VXLAN EVPN core | Fails R1 |
| Access and aggregation in a double-sided vPC | Meets R1 to R5; fails R6, since a vPC domain has two switches |
| Routed leaves, one subnet per rack, no overlay | Fails R4 |
| **Servers in vPC to leaf pairs, routed core with VXLAN EVPN** | Meets all six |

The chosen design still needs two decisions. First, extend each segment only to the racks that need it: R4 mentions "any rack", so the flood domain is the price of this requirement, and it should be stated to the customer. Second, protect the server ports with BPDU guard and storm control, because a loop below the leaves isn't stopped by the routed core.

> **Exam tip.** Read R3 again: a requirement about *topology changes* points to logical links (port channels, vPC) or to routed links, not to a faster spanning tree.

<!-- section: key-points -->
## Key points

- Layer 2 redundancy: block a link, or make several links look like one. vPC and EVPN multihoming use all links and survive a switch.
- vPC: exactly two switches. EVPN multihoming: up to four, no peer link, recent releases, one mode per leaf.
- Check the capacity after the failure, not only the number of paths.
- The loss of a member of the only port channel causes no spanning tree change; the loss of a spanning tree uplink flushes addresses.
- 802.1D: about 50 seconds. Rapid PVST+: less than 1 second on point-to-point links, in a domain without old switches.
- Edge ports for hosts, `peer-switch` for the root on a vPC pair, `delay restore` for the return of a peer.
- Keep spanning tree enabled as a safety net. MST suits large domains; fix its regions before production.
- Redundancy doesn't reduce the failure domain. Limiting the span of VLANs, routing and separate flood domains do.
- VXLAN EVPN removes blocked links from the core, but a segment is still a broadcast domain.
