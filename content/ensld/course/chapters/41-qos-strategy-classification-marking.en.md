QoS creates no bandwidth. It decides who suffers when bandwidth runs out, and that is a business decision before it is a configuration. A design therefore starts with the applications that matter, chooses a model that can protect them, then fixes the point where the network stops believing what endpoints say about their own traffic.

<!-- section: requirements-first | objectives: 4.1.1 -->
## From business intent to a QoS strategy

Work in this order; each step removes options from the next.

1. **Which applications does the business need?** Cisco's [EasyQoS design guide](https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Dec2017/APIC-EM-EasyQoS-DesignGuide-Dec2017.pdf) sorts them into relevant, default and irrelevant. The ranking is also a political question: get executive endorsement early.
2. **What does each one tolerate?** Voice cares about delay, jitter and loss; a backup cares about total throughput. Cisco's [planning targets for voice](https://www.cisco.com/en/US/technologies/tk543/tk759/technologies_white_paper0900aecd80295aa1.pdf) are 150 ms one-way delay, 30 ms jitter and 1 % loss.
3. **Where can congestion occur?** Anywhere a fast link feeds a slower one: WAN edge, hub towards a small branch, access uplinks, wireless.
4. **What do the constraints allow?** Queues per switch port, classes sold by the provider, skills of the team.

The strategy is end to end and independent of platforms. The tactics adapt it to each device: twelve classes on a WAN router, eight queues on a switch port, four classes in the provider network.

> **Exam trap.** QoS doesn't repair a link that is permanently full, a path that is too long, or a CPU problem. When the stem describes constant saturation by business traffic, the answer is capacity.

<!-- section: diffserv-intserv | objectives: 4.1.1 -->
## Best effort, IntServ or DiffServ

| | Best effort | IntServ | DiffServ |
|---|---|---|---|
| Principle | No distinction | Each flow requests resources with RSVP; every router accepts or refuses | Packets carry a class; each hop applies the behavior of that class |
| State in routers | None | Per flow, on the whole path | Per class only |
| Meets | Ample bandwidth, no real-time traffic | A quantified guarantee **per flow**, with a refusal when capacity is missing | Relative or provisioned guarantees **per class**, for thousands of flows |
| Limits | No protection under congestion | Scale; applications and every hop must take part | No admission: a class can be oversubscribed |
| Cost | None | Signaling, state, support on every hop | Consistent marking and policy everywhere |
| Failure mode | Everything degrades together | A hop without RSVP passes its messages on but gives no guarantee; a reroute needs a new reservation | One badly sized or wrongly marked class spoils all its flows |

Enterprises choose **DiffServ** by default because it scales: the core reads six bits and knows nothing about flows. [RFC 2998](https://www.rfc-editor.org/rfc/rfc2998.txt) presents the two models as complementary, not as rivals: IntServ gives explicit admission, DiffServ gives scale. IntServ offers two services: *guaranteed*, with a calculated bound on queuing delay, and *controlled load*, which only imitates an unloaded network. In DiffServ, the edge classifies, meters, marks, shapes or drops; each hop then applies a *per-hop behavior*.

**What DiffServ cannot do** is say no. Suppose that the priority class is sized for 30 calls. Call 31 is marked exactly like the others, so the excess drops hit all 31 conversations, not only the last one. Two answers exist:

- **Call admission control in the application.** The call agent counts calls per location, or per link of a [network model](https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/srnd/collab10/collab10/cac.pdf), and refuses the next one. It is simple, but static: it doesn't see the real path or a failed link. Limits per site don't protect a link shared by several sites; that link needs its own limit.
- **RSVP for admission, DiffServ for forwarding.** RSVP checks the path and a bandwidth pool, while class-based queuing works on DSCP without per-flow classification. Cisco documents this combination as [RSVP scalability enhancements](https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_rsvp/configuration/xe-17/qos-rsvp-xe-17-book/rsvp-scalability-xe.html). It suits complex topologies where capacity depends on the active path. The RSVP pool must match the size of the priority queue.

| Requirement in the stem | Strategy |
|---|---|
| Hundreds of sites, classes of applications, small team | DiffServ |
| "Each session must be guaranteed or refused", all hops under your control | IntServ |
| Many sites, but calls must be refused when the path is full | DiffServ plus admission control (RSVP or call agent) |
| Provider network in the middle, no RSVP support | DiffServ, mapped to provider classes |

> **Exam trap.** "Guaranteed bandwidth" doesn't mean IntServ. DiffServ with a queue guarantees bandwidth to a **class**. Only "per flow" or "reject when full" points to IntServ or admission control.

<!-- section: class-model | objectives: 4.2.1 -->
## How many classes, and which markings

More classes mean finer control and more to maintain, verify and explain. Grow the model only when a requirement cannot be met by the current one.

| Model | Typical classes | Fits |
|---|---|---|
| 4 classes | Real time, signaling and control, critical data, default | First deployment; small provider contract |
| 8 classes | Adds separate video, network control, scavenger, bulk or streaming | Voice and video in production |
| 12 classes | One per class of the RFC 4594 model | Large networks with several kinds of video |

You can mark finely and queue coarsely: use the detailed DSCP values from day one and merge several of them into one queue. Splitting a queue later is then a local change. Re-marking every edge would be a project.

Cisco follows [RFC 4594](https://www.rfc-editor.org/rfc/rfc4594.txt) with one deliberate swap:

| Traffic | RFC 4594 | Cisco recommendation |
|---|---|---|
| Voice | EF | EF |
| **Call signaling** | CS5 | **CS3** |
| **Broadcast video** | CS3 | **CS5** |
| Real-time interactive video | CS4 | CS4 |
| Multimedia conferencing | AF4x | AF4x |
| Multimedia streaming | AF3x | AF3x |
| Transactional data | AF2x | AF2x |
| Bulk data | AF1x | AF1x |
| Routing | CS6 | CS6 |
| Network management (OAM) | CS2 | CS2 |
| Scavenger | CS1 | CS1 |
| Everything else | DF (0) | DF (0) |

The swap is harmless inside one network and dangerous **between two**. After a merger, or towards a partner, a CS3 packet can be signaling on one side and broadcast video on the other. The exhibit shows two marking plans; the answer is a translation at the border.

For scavenger traffic, [RFC 8622](https://www.rfc-editor.org/rfc/rfc8622.txt) now recommends the LE code point (decimal 1) instead of CS1, because some older networks treat CS1 as **better** than best effort. Follow the plan that your platforms and provider honor. If a provider serves CS1 above its default class, rewrite the outer header at the WAN edge.

> **Exam tip.** Check which source the stem follows. If it says "Cisco recommendations", signaling is CS3. If it quotes RFC 4594, signaling is CS5.

<!-- section: classification-point | objectives: 4.2.1 -->
## Classify and mark once, close to the source

Classification is the expensive operation: inspecting ports or applications costs memory, hardware entries or CPU. Do it once at the edge, write the result into the DSCP, and let every other device read the DSCP.

| Classify by | Strength | Limits |
|---|---|---|
| Existing DSCP | Cheapest, works at every hop | Only as honest as the device that wrote it |
| VLAN or port | Simple; good for voice VLANs, cameras, printers | One class per device; wrong for a PC with many applications |
| Access list (addresses, ports) | Predictable, done in hardware | Applications that share port 443 look alike; lists age |
| Application recognition (NBAR) | Separates applications that share a port | Platform support and load; needs the unencrypted flow and a symmetric path |

**Prefer DSCP to Layer 2 markings.** CoS exists only on tagged frames and has three bits, like MPLS EXP and Wi-Fi priorities: eight values at most, and no drop precedence. A design that relies on CoS loses the marking at the first routed or untagged link.

**Prefer hardware.** If both the access switch and the branch router can classify, do it on the switch. Keep the router for what only it can recognize.

**Tunnels.** Encapsulation hides ports. By default the DSCP of the inner packet is [copied to the outer header](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-mrkg.html), so queuing on DSCP still works after GRE or IPsec. Queuing on addresses or ports doesn't, unless you classify before encapsulation (`qos pre-classify`). If only the provider needs another value, change the **outer** DSCP and keep the inner one for the far site.

<!-- section: trust-boundary | objectives: 4.2.1 -->
## Place the trust boundary

The trust boundary is the point where received markings are accepted or rewritten. Beyond it, devices only queue.

| Boundary | Meets | Risk or cost |
|---|---|---|
| At the endpoint (its marking is trusted) | Managed devices: phones, video rooms, servers under policy | A user who marks everything EF takes the priority queue |
| **Access switch port** | The general case: scales, stops abuse at the first hop | A policy on every access port |
| Conditional: trust only if a Cisco phone is detected | Phone with a PC behind it, on ports that change use | The port loses its trust when no phone is detected. Detection relies on Cisco Discovery Protocol: a convenience, not strong security |
| Distribution or WAN edge | Access switches that cannot mark | Local traffic is already mixed; more load on fewer devices |
| Provider edge | Nothing you control | The provider re-marks or drops according to its contract |

**Know the default.** On a [Catalyst 9300](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-14/configuration_guide/qos/b_1714_qos_9300_cg/configuring_qos.html) the default trust mode of a port is DSCP: with no policy, a PC's EF marking crosses the switch intact. Older Catalyst switches with `mls qos` reset it. A hardware refresh can therefore move the trust boundary from the access port to the user's laptop without anyone deciding it.

Three rules complete the design:

- **Police what you trust.** On a phone port, limit EF to the rate of a call. A hijacked port then costs little. RFC 4594 asks for policing of telephony at the edge.
- **Trust between network devices.** Uplinks and routed links keep DSCP, or every hop reclassifies.
- **Reset, don't drop.** Set unknown markings to 0 at the edge: the traffic still passes, without privilege.

```text
policy-map USER-PORT-IN
 class VOICE-FROM-PHONE
  set dscp ef
  police 128000 conform-action transmit exceed-action drop
 class SIGNALING
  set dscp cs3
 class class-default
  set dscp default
```

The design point is the last class: without it, any marking that you did not foresee enters the network.

<!-- section: worked-example | objectives: 4.1.1, 4.2.1 -->
## Worked example: a regional hospital

**Requirements.**

1. 45 clinics; voice, telemedicine video and patient records must survive congestion.
2. At a clinic, call number 21 must be refused rather than degrade the first 20. The path can change to a smaller backup link.
3. Users administer their own PCs; many run unknown software.
4. Phones have a PC plugged behind them.
5. The provider offers four DSCP-based classes and doesn't take part in RSVP.

| Option | Verdict |
|---|---|
| DiffServ, trust DSCP everywhere | Fails 3: a PC can claim EF. Fails 2: nothing refuses a call |
| End-to-end IntServ | Fails 5: provider routers ignore reservations. Per-flow state for records traffic has no benefit |
| DiffServ, boundary at the access port, fixed call count per site | Meets 1, 3, 4 and 5. Fails 2 on the backup link: the count was set for the primary |
| DiffServ, boundary at the WAN router only | Fails 3 inside the clinic: PCs compete with phones on the uplink |
| **DiffServ, boundary at the access port, RSVP admission at the clinic routers** | Meets all |

**Choice.** Access ports mark voice by VLAN and police it, recognize records traffic by server address, and reset the rest to 0. The clinic and data center routers perform RSVP admission against the pool of the link in use; forwarding stays class-based, so the provider sees only DSCP. A rewrite at the WAN edge fits eight internal classes into four.

**Accepted cost.** Admission depends on call agents and routers that support RSVP, and the pool must be changed with every change of link speed. If the backup link carried as many calls as the primary, a fixed count per site would be enough and simpler.

<!-- section: key-points -->
## Key points

- Start from business relevance; QoS arbitrates congestion and never creates capacity.
- DiffServ: per class, scales, cannot refuse. IntServ with RSVP: per flow, refuses, needs every hop. They combine: RSVP admits, DiffServ forwards.
- An oversubscribed priority class degrades all calls: size it for every application that uses it, not only voice, and control admission.
- Mark finely, queue coarsely. Cisco swaps two RFC 4594 values: signaling CS3, broadcast video CS5.
- Classify once near the source; DSCP survives routing and is copied to tunnel headers, CoS doesn't survive.
- The trust boundary belongs at the access port; check the platform default, police trusted voice, reset the rest.
