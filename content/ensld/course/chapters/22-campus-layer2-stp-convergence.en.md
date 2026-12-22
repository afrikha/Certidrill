A campus Layer 2 design answers three questions. Must a VLAN reach more than one access switch? How many VLANs, trunks and closets must the control plane carry? How long may a failure last? The answers lead to one of four designs: looped with spanning tree, loop-free with local VLANs, a logical distribution pair with multichassis EtherChannel, or routed access. RSTP and MST operation is ENCOR knowledge; this chapter covers their scale limits, their convergence, and the topologies that avoid depending on them.

<!-- section: stp-scalability | objectives: 2.2.1 -->
## Spanning tree scalability: instances, virtual ports, diameter

Three quantities limit a spanning tree design.

| Quantity | How it grows | How to reduce it |
| --- | --- | --- |
| **Instances** | Rapid PVST+: one per VLAN. MST: one per group of VLANs | Fewer VLANs per block, or MST |
| **Virtual ports** (ports x VLANs) | Every VLAN carried on every trunk counts | Prune trunks to the VLANs really used |
| **Diameter** | Number of switches between two end stations; the `diameter` keyword accepts 2 to 7 | Hierarchy: no daisy-chained access switches |

The limits are platform values, so check them before choosing the mode (Cisco pages do not agree on the MST maximum: an older tech note gives 16). Published examples:

| Platform | Rapid PVST+ instances | MST instances |
| --- | --- | --- |
| Catalyst 9500, standard models | 300 | 64 |
| Catalyst 9500, High Performance models | 1,000 by default, 4,000 with a customized template | 64 |
| Catalyst 9300 (data sheet) | 300, and 13,000 virtual ports | 13,000 virtual ports as well |

**Example.** An aggregation switch has 40 trunks that each allow 350 VLANs: 40 x 350 = 14,000 virtual ports, and 350 instances. On a platform limited to 300 instances and 13,000 virtual ports, the design fails twice. Moving to MST solves the instances but not the virtual ports. Pruning each trunk to the 20 VLANs of its closet gives 40 x 20 = 800 virtual ports, but the 350 instances remain if all the VLANs still exist on the aggregation switch. Both changes are needed.

**Pruning with MST.** MST blocks a port for a whole instance, whatever VLANs the trunk allows. If two separate uplinks allow different VLANs of one instance, some VLANs end on a blocked port and are cut off. Cisco's rule is to remove all the VLANs of an instance from a trunk, or none. Pruning per closet stays safe when both uplinks allow the same VLANs or form one bundle.

> **Exam trap.** MST and pruning are not interchangeable. MST reduces the number of **trees**; pruning reduces the number of **VLANs per trunk**, and the broadcast traffic with it.

<!-- section: rapid-pvst-or-mst | objectives: 2.2.1 -->
## Rapid PVST+ or MST

| Criterion | Rapid PVST+ | MST |
| --- | --- | --- |
| Load sharing between two uplinks | Per VLAN, simple | Per instance: two instances are enough for two uplinks |
| Control-plane load | Grows with every VLAN | Grows with the number of instances |
| Standard | Cisco | IEEE, suited to several vendors |
| Configuration risk | Low: each VLAN is independent | Region name, revision and VLAN mapping must match on every switch |
| Adding a VLAN | Create it, set its root | Map it on every switch: one with a different mapping leaves the region |
| Choose when | A few dozen VLANs per block, Cisco switches | Hundreds of VLANs, or a multivendor Layer 2 domain |

Cisco's campus guide prefers Rapid PVST+ where spanning tree must resolve failures, because it converges like RSTP without the complexity of MST. That recommendation supposes that VLAN counts stay moderate, which a hierarchical design ensures: VLANs end at the distribution layer and the core is routed.

To limit the operational cost of MST, map **ranges** of VLANs to instances in advance, including VLANs that do not exist yet. New VLANs then need no change of the region configuration. Leave no VLAN in instance 0, which is active on all the ports of the region. Keep the root bridge of the region on the distribution switches, and set the secondary root explicitly.

> **Exam tip.** "The solution must work with switches from two vendors" and "VLANs will grow from 150 to 700" both point to MST. "The simplest operation, 30 VLANs, Cisco only" points to Rapid PVST+.

<!-- section: fast-convergence | objectives: 2.2.2 -->
## Fast convergence at Layer 2

| Mechanism | Repairs | Order of magnitude |
| --- | --- | --- |
| 802.1D timers | Root port or root loss | 30 s for two forward delays of 15 s, up to 50 s with a max age of 20 s |
| RSTP (Rapid PVST+, MST) | The same, by alternate port and handshake | Fast on full-duplex point-to-point links; falls back to timers with a legacy neighbor |
| EtherChannel | Loss of one member link | Sub-second, without any spanning tree event |
| StackWise Virtual with MEC | Loss of one uplink or one distribution switch | Near-second or sub-second, with little tuning |
| Routed access with equal-cost uplinks | Loss of one uplink or one distribution switch | Less than 200 ms in Cisco's routed access tests |

Total recovery also includes the gateway: in a traditional design the FHRP failover (about 800 to 900 ms with tuned HSRP timers) is often the longest step, not spanning tree.

What to put in the design:

- **Point-to-point, full-duplex links** between switches: the RSTP handshake needs them (a half-duplex link counts as shared and waits for the timers), and a failure appears as a link-down event. If a media converter hides the failure, the switch waits for three missing hellos: 6 seconds by default.
- **Edge ports** (PortFast) on every host port. Without them, each PC start is a topology change and waits for the timers. Protect them with BPDU guard.
- **Fixed root placement** on the distribution pair, aligned with the FHRP active role, and root guard toward the access layer.
- **Loop guard and UDLD** on fiber uplinks. A fiber that works in one direction only can make a blocked port forward. Loop guard reacts to missing BPDUs, even from a software fault in the neighbor; it acts per VLAN and recovers by itself. UDLD checks the link: it finds wrong cabling, and a link that is one-way from the start. Only its **aggressive** mode detects one-way traffic on correctly connected fibers. With a message every 15 seconds by default and about three intervals to expire, UDLD protects against a hidden fault; it is not a fast convergence tool.

> **Exam trap.** UplinkFast and BackboneFast accelerate 802.1D. If the design already uses Rapid PVST+ or MST, they bring nothing. An option that adds them to "improve RSTP" is wrong.

<!-- section: loop-free-technologies | objectives: 2.2.3 -->
## Looped, loop-free, logical pair or routed access

| Design | VLAN across closets | Both uplinks forward | Depends on STP to reroute | Main cost or limit |
| --- | --- | --- | --- | --- |
| **Looped**: Layer 2 link between the distribution switches, VLANs span closets | Yes | Per VLAN only | Yes | Slow and multiple convergence events; root and FHRP to align; unicast flooding |
| **Loop-free**: Layer 3 link between the distribution switches, one VLAN per closet | No | Yes | No | FHRP and its timers; no stretched VLAN |
| **Logical pair**: StackWise Virtual or a stack, MEC to each closet | Yes | Yes | No | One control plane; same model; dual-active detection |
| **Routed access**: Layer 3 uplinks | No | Yes | No | Routing design and skills in the access layer; more subnets |

An overlay fabric (SD-Access or BGP EVPN VXLAN, chapters 26 and 27) keeps a routed underlay and still extends subnets. Choose it for the segmentation and automation it brings, not only to stretch one VLAN.

**Why the looped design is the last choice.** Cisco's guide advises using it only if it cannot be avoided. Spanning tree fails "open": when BPDUs are lost, a blocked port starts to forward and the loop affects the whole domain. Routing fails "closed": a lost neighbor isolates one device.

**Unicast flooding** is the hidden cost of VLANs that span closets. Return traffic arrives on both distribution switches, but hosts send only to the active gateway. On the standby switch the MAC entry expires after five minutes while the ARP entry lives four hours; the switch then floods each packet to all ports of the VLAN. The remedies are to avoid spanning VLANs, or to make the ARP timeout equal to or shorter than the MAC aging time.

**Keep spanning tree enabled everywhere**, even in a loop-free or routed design. It no longer reroutes traffic, but it is the protection against a cable that a user plugs into two wall outlets.

> **Exam trap.** "Loop-free" does not mean "spanning tree disabled". An option that removes spanning tree because all uplinks are routed or bundled fails any requirement about user-side loops.

**Access switches in a daisy chain** break the loop-free design. With a Layer 3 link between the distribution switches, a break in the middle of the chain leaves each distribution switch connected to only half of the closet, while both still advertise the subnet: about half of the return traffic is dropped. Use a real stack (StackWise), whose ring closes the path, instead of a chain. The opposite error exists too: if a VLAN spans several closets and the distribution switches have no Layer 2 link, an access switch becomes the transit between them after an uplink failure.

**Ring sites.** Where the cabling is a ring of switches, as in industrial sites, Resilient Ethernet Protocol (REP) is a Cisco alternative to spanning tree: a segment blocks one port and opens it when a link fails. It works on trunk ports, repairs one failure per segment, removes its ports from spanning tree, and is not supported on switches in StackWise Virtual.

<!-- section: decision-table | objectives: 2.2.1, 2.2.2, 2.2.3 -->
## Requirement to answer

| Requirement in the stem | Answer | Rejected because |
| --- | --- | --- |
| A VLAN on many closets, all uplinks forwarding | Logical distribution pair with MEC | Rapid PVST+ blocks per VLAN; routed access cannot stretch |
| Reroute in less than 200 ms, no stretched VLAN | Routed access with two equal-cost uplinks | HSRP tuning ends near 800 ms |
| No routing in the access layer, no stretched VLAN, two standalone distribution switches | Loop-free design, Layer 3 link between them | A Layer 2 link would add a loop without any benefit |
| 600 VLANs in one Layer 2 domain, platform limit of 300 instances | MST | Rapid PVST+ exceeds the limit |
| Uplink protection without spanning tree on a trunk ring | REP | StackWise needs stack cabling in one location |

A logical pair with MEC still runs spanning tree, so the instance limit still applies: 600 VLANs on StackWise Virtual with Rapid PVST+ means 600 instances.

<!-- section: worked-example | objectives: 2.2.1, 2.2.2, 2.2.3 -->
## Worked example: a university faculty block

**Requirements.** (1) 420 VLANs end on the distribution pair; 12 of them must exist in all 30 closets. (2) Both uplinks of each closet forward for every VLAN. (3) The failure of a distribution switch is repaired in about one second without tuning gateway timers for 420 VLANs. (4) The distribution platform supports 300 spanning tree instances and 64 MST instances. (5) The access layer stays Layer 2.

| Option | Verdict |
| --- | --- |
| Standalone pair, Rapid PVST+, HSRP split between odd and even VLANs | Fails 2 (each uplink blocks for half of the VLANs), 3 (420 HSRP groups to tune) and 4 (420 instances) |
| Routed access with equal-cost uplinks | Fails 1 (12 VLANs in 30 closets) and 5 |
| StackWise Virtual, MEC, Rapid PVST+ | Fails 4: spanning tree still runs 420 instances |
| StackWise Virtual, MEC, MST with VLAN ranges mapped to a few instances, pruned trunks | **Meets all five** |

**What to write in the design.** The region name, revision and mapping are managed as one template for all switches. Trunks carry only the 12 common VLANs and those of the closet. Dual-active detection is configured. BPDU guard protects the user ports. Per-closet pruning is safe here because each closet has one bundle. The cost is the MST discipline and a shared control plane in the distribution layer.

If requirement 4 said 1,000 instances, the third option would also be valid, and simpler. One number decides.

<!-- section: key-points -->
## Key points

- Scale limits: instances (VLANs or MST groups), virtual ports (trunks x VLANs) and diameter. MST reduces the first, pruning the second, hierarchy the third.
- Rapid PVST+ for moderate VLAN counts on Cisco switches; MST for hundreds of VLANs or several vendors, with identical region settings everywhere.
- Fast convergence comes from point-to-point links, EtherChannel and equal-cost paths more than from spanning tree tuning.
- A looped design is the last choice; loop-free and routed access keep VLANs in one closet; StackWise Virtual with MEC stretches them with all uplinks forwarding.
- StackWise Virtual does not remove the spanning tree instance limit.
- Keep spanning tree on, with BPDU guard on user ports, in every design.
- VLANs across closets with an FHRP can cause unicast flooding: ARP timeout not longer than MAC aging.
- Never daisy-chain access switches under a Layer 3 distribution link.
