A harbor wants Wi-Fi and cameras on a quay where nobody may dig a trench. A mesh replaces the missing cable by a radio link between access points. It also creates new limits: throughput falls at each hop, one failure can isolate a whole branch, and a wired device behind the mesh needs settings on every access point of the path. A machine that connects as a *client* is the subject of chapter 210.

<!-- section: when-mesh | objectives: 2.6.1 -->
## When mesh is the right answer

Mesh is a solution for a constraint: **no cable is possible**.

| Situation | Choice |
| --- | --- |
| A cable can be laid at a reasonable cost | Cable. A wired access point keeps all its airtime for the clients |
| Yard, quay, car park with power but no network | Mesh |
| Two buildings to connect, without a trench | Mesh used as a wireless bridge, or a dedicated bridge |
| A moving vehicle with wired equipment | Workgroup bridge (chapter 210) |

Collect four facts first: distance and line of sight between the points, permanent power, traffic at each point, and where a wired network already exists.

<!-- section: roles-modes | objectives: 2.6.1 -->
## Roles and modes of operation

Two **roles**:

- **Root access point (RAP)**: has the cable.
- **Mesh access point (MAP)**: reaches a RAP by radio, directly or through another MAP. It is the default role on a 9800, so the root role must be given.

The link between them is the **backhaul**. The AWPP protocol chooses the parent of each MAP. Every access point must be authorized on the controller by its MAC address.

Two **modes**:

| | Bridge | Flex+Bridge |
| --- | --- | --- |
| Typical site | Campus yard, close to the controller | Remote site behind a WAN |
| Client traffic of a WLAN | Tunneled to the controller | Can be switched locally: it enters the wired network at the switch port of the **RAP** |
| Native VLAN of the mesh | Set for the root access point | Set in the flex profile |
| Consequence for the RAP port | Trunk if VLANs are bridged | Trunk with the client VLANs too |

A remote quarry with a slow WAN and a local server points to Flex+Bridge. In bridge mode, the client traffic would cross the WAN and come back.

Flex+Bridge has a limit during a WAN failure. Without the controller, a MAP keeps its parent. But if it loses this parent, it can't connect to a new one until it reaches the controller again.

> **Exam trap.** RAP and MAP are roles; Bridge and Flex+Bridge are modes. "Change the MAP to Flex+Bridge" doesn't give it a cable, and doesn't make it a root.

<!-- section: backhaul | objectives: 2.6.1 -->
## Designing the backhaul

| Decision | Recommended choice | Reason |
| --- | --- | --- |
| Band | 5 GHz, the default. 2.4 GHz is possible | 2.4 GHz reaches farther, or replaces 5 GHz where a country doesn't allow it, but has few channels |
| Channel | Avoid DFS if the channel plan allows it | A radar event moves the whole branch |
| Width | 40 MHz | Cisco calls it the best balance between performance and congestion |
| Link quality | SNR of at least 25 dB; above 40 dB is optimal | A higher data rate on the link |
| Rate | Automatic | Each link uses the best rate that it can |
| Clients on the backhaul radio | Off, the default | Clients would take airtime from the link |

If the customer has only 5 GHz clients, the last line needs thought: with the backhaul on the 5 GHz radio and no client access on it, these clients find no 5 GHz service at the MAP. Choose a model with another radio for them, or enable *backhaul client access* and count their airtime. Enabling it restarts the MAPs, except those of a daisy chain.

**Line of sight.** Meraki's mesh guide wants 60 to 70 % of the Fresnel zone to be free. At 300 m in 5.5 GHz, this zone has a radius of about 2 m in the middle. A straight view isn't enough if trucks or stacked containers rise into it: place the antennas higher.

> **Exam trap.** A link surveyed in winter at 30 dB becomes unstable in summer: the trees have leaves. Foliage and moving obstacles belong to the constraints of an outdoor link.

<!-- section: hops-capacity | objectives: 2.6.1 -->
## Hops, children and capacity

With one backhaul radio, a relay receives a frame, then sends it again on the same channel. Meraki's guide counts a loss of **about 50 % at each hop**, and recommends only one hop. On the 9800, the outputs show a maximum of 4 hops, with 20 children recommended for a RAP and 10 for a MAP. These are limits, not targets.

A MAP with a slow backhaul can be a **leaf node**: it serves clients, but no other access point can choose it as a parent. For calls, mesh admission control needs one named site tag, not the default one, for the whole tree.

A harbor, with values given by the integrator:

```text
Root link                 400 Mbps usable
Gate, one hop             12 cameras x 6 Mbps = 72 Mbps
Crane, two hops           20 cameras x 6 Mbps = 120 Mbps, relayed by the gate

Available at one hop      400 / 2 = 200 Mbps
Available at two hops     200 / 2 = 100 Mbps    -> 120 Mbps doesn't fit
```

The crane fails by itself, before the traffic of the gate is counted. Solutions, from best to worst:

1. A second RAP near the crane, if the wired network exists there. The crane is now one hop away.
2. A direct link from the root to the crane, with directional antennas, if the line of sight is free. One hop, but the gate and the crane share one root.
3. **Serial backhaul**: the uplink and the downlink use different channels, so the relay no longer divides the airtime of one channel. It needs a model with this function.
4. Fewer cameras, or a lower rate. This changes the requirement: ask the customer.

> **Exam trap.** More power on the relay doesn't help: the limit is the airtime, not the signal.

<!-- section: redundancy | objectives: 2.6.1 -->
## When a parent fails

Every MAP should have more than one path to the controller.

| Rule for two roots in one area | Reason |
| --- | --- |
| **Same bridge group name** | A MAP looks for a parent of its own group |
| **Different channels** | The two branches don't share airtime |
| **Same VLAN and subnet** | A MAP keeps its address when it changes parent |
| **Background scanning on** | The MAP already knows other parents, without a full scan |

A **preferred parent** gives the mesh the shape that you designed, for example a line along a quay. The MAP still needs another parent within reach.

Four convergence methods set how fast a MAP notices that its parent is lost:

| Method | Loss detected after | Use |
| --- | --- | --- |
| Standard | 21 seconds | Stable links |
| Fast | 7 seconds | Shorter interruption |
| Very fast | 4 seconds | Shortest detection |
| Noise-tolerant fast | 21 seconds | Uses missed answers from the parent; for links with interference |

Detection isn't the whole interruption: the MAP must then find and join a parent. A fast method on a poor link can take noise for a failure. Improve the link first.

These methods watch the radio link to the parent. **Mesh fast teardown** detects another failure: the uplink of the root, for example a microwave link.

Capacity after a failure matters too. In the harbor with two roots, the loss of the crane's root puts the crane back behind the gate, at two hops: 100 Mbps for 120 Mbps of cameras. The design must say which cameras get a lower rate.

> **Exam trap.** A stateful switchover between two controllers keeps the **root** access points. The MAPs disconnect and join again. If the case demands no interruption for a crane behind a MAP, SSO alone doesn't meet it.

<!-- section: ethernet-bridging | objectives: 2.6.2 -->
## Ethernet bridging: wired devices behind the mesh

A camera or a switch connects to the Ethernet port of a MAP. For security, this port is **disabled by default**.

| Topology | Description | Point to check |
| --- | --- | --- |
| **Point-to-point** | One RAP, one MAP, a wired network at each end, no wireless clients | Narrow antennas on both sides |
| **Point-to-multipoint** | One RAP, several MAPs, a wired network behind each | One channel shared by all. A MAP on a high roof covers clients badly |

The conditions:

1. Ethernet bridging is enabled on the MAP, on the root, and on **every parent** between them.
2. The port of the switch behind the RAP is a trunk with the bridged VLANs.
3. The native VLAN is defined: on the root in bridge mode, in the flex profile in Flex+Bridge.

Then choose how VLANs cross:

| | VLAN transparent | VLAN-aware (transparent off) |
| --- | --- | --- |
| Behavior | Like a piece of wire: all the VLANs pass | Each port has a role |
| Port of the MAP | No choice per VLAN | **Access**: one VLAN, for a camera. **Trunk**: a list of allowed VLANs, for a switch |
| Filter | On the wired side only | At the port |
| Use | Extend one network simply | Separate cameras, barriers and offices |

In transparent mode, filter the VLANs on the wired switches. Otherwise every broadcast of the campus crosses the radio link and uses its airtime.

Bridged traffic doesn't go to the controller. It enters the wired network at the RAP.

> **Exam trap.** The camera works behind the first MAP and not behind the second. The first MAP is also the parent of the second: bridging must be enabled for every parent on the path, and the VLAN allowed.

<!-- section: multicast-chain | objectives: 2.6.2 -->
## Multicast and chained access points

A multicast mode decides where multicast from the bridged networks goes. It doesn't concern the traffic of the WLANs.

| Mode | From a MAP | From the RAP |
| --- | --- | --- |
| **In-out** (default) | To the RAP, not to other MAPs | To all the MAPs |
| **In-only** | To the RAP only | Not to the MAPs |
| **Regular** | Everywhere | Everywhere |

Cameras that send multicast to a recorder on the main network need in-only. A machine behind one MAP that sends multicast to a screen behind another needs regular. With several roots in in-out mode, Cisco asks you to partition the network, so that one root doesn't send back what another one has just received.

**Daisy chaining** connects access points to the Ethernet port of a MAP. It serves two needs: a serial backhaul, or an ordinary access point in local or FlexConnect mode where only the mesh arrives. It needs bridging, transparent mode off, a cable with four pairs at 1 Gb/s, and a model that supports it. The chained access point has the root role, a strict wired uplink and a power injector. Each access point in the chain makes convergence longer.

<!-- section: review | objectives: 2.6.1, 2.6.2 -->
## Reviewing a mesh design

| Proposal | Flaw |
| --- | --- |
| Three hops to a building with 15 cameras | Capacity: 1/8 of the root link by Meraki's rule |
| Two roots in different VLANs | The MAP needs a new address after a failure |
| Transparent mode, and "only VLAN 40 on this port" | A filter per port needs transparent mode off |
| Bridging enabled on the last MAP only | Every parent and the root need it |

<!-- section: key-points -->
## Key points

- Mesh answers "no cable possible". It needs power, line of sight and spare capacity.
- RAP with a cable, MAP without. Bridge: client traffic to the controller. Flex+Bridge: local switching, out at the RAP.
- Backhaul: 5 GHz, 40 MHz, no DFS if possible, SNR of 25 dB, no clients on it.
- About half the throughput is lost at each hop (Meraki). Add a root before a hop.
- Two roots: same bridge group name, same VLAN, different channels.
- SSO keeps the RAPs only.
- Bridging: off by default; on for the MAP, every parent and the root; trunk at the RAP; transparent mode off to filter VLANs.
