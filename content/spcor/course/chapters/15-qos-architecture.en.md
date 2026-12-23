A bank buys a VPN from a provider. Its two sites exchange voice calls, orders and nightly backups. When a link fills up, waiting ruins a call, while a backup doesn't notice. Quality of service (QoS) decides who waits and who is dropped. This chapter covers the models: how to express a priority, whose priority to believe, what becomes of it inside MPLS, and how to reserve bandwidth by class. Chapter 49 configures the classes and queues.

<!-- section: diffserv-intserv | objectives: 1.4.3 -->
## IntServ and DiffServ

Two models exist, and they differ on one question: does the network know each conversation?

| | **IntServ** (integrated services, RFC 1633) | **DiffServ** (differentiated services, RFC 2475) |
| --- | --- | --- |
| Unit | One flow, for example one call | A class that gathers many flows |
| Who asks | The application signals its need before it sends, with **RSVP** | Nobody: the mark in the packet says its class |
| What a router keeps | State for every reserved flow | The behavior of a few classes |
| Admission control | Yes: the network can refuse a flow | No: a class can receive too much traffic |
| Promise | A guarantee for the flow | A better or worse treatment than other classes, at each hop |
| Large core | Difficult: state grows with the number of flows | Suited: the work for each flow stays at the edge |

DiffServ uses the six bits of the **DSCP** (differentiated services code point) in the IP header, thus 64 values. Each router gives the packet the treatment planned for this value, the **per-hop behavior** (PHB):

| PHB | DSCP | Purpose |
| --- | --- | --- |
| Default | 0 | Best effort |
| Class selector CS0 to CS7 | 0, 8, 16 … 56 | Compatible with the old three-bit IP precedence |
| Assured forwarding AF11 to AF43 | 10 to 38 | Four classes, each with three drop levels |
| Expedited forwarding EF | 46 | Low delay and low loss, for voice |

In AF, the first digit is the class and the second is the drop level: under congestion, AF33 is dropped before AF31. A higher class number isn't an automatic priority: the configuration of the queues decides.

The **boundary** routers classify, mark, police and shape. The **interior** routers only read the mark and apply the behavior, which keeps the core simple.

> **Exam trap.** RSVP appears twice in this exam. In IntServ, it reserves for application flows. In traffic engineering (chapter 33), RSVP-TE reserves for tunnels that carry many flows.

<!-- section: trust-boundary | objectives: 1.4.4 -->
## The trust boundary

A mark is only a number that the sender writes. Suppose that a customer marks its backups EF. If the provider believes it, the backups enter the voice queue and disturb the calls of all the customers.

The **trust boundary** is the point where the network stops believing the marks that it receives. Between a customer and a provider, it is the **PE interface toward the customer**, at the entrance of the provider's domain.

The entry router must assume that the traffic may not respect the contract (RFC 2475). The provider has three choices for each mark:

| Decision on PE1 | When | Risk |
| --- | --- | --- |
| **Trust**: keep the mark | The CE is managed by the provider, or the contract defines the marks | An error of the customer enters the core |
| **Trust with a limit**: accept EF up to the purchased rate, drop or re-mark the rest | The usual contract with classes | The customer must shape its traffic to the same rate |
| **Don't trust**: classify again, or put everything in one class | Internet access, unknown neighbor | A useful mark is lost if the provider rewrites the DSCP |

Three practical points:

- By default, IOS XR doesn't change the IP precedence or the DSCP of a packet. If you do nothing, the customer's mark enters as it is.
- A customer must not send packets into the class of the provider's routing protocols (CS6).
- Not trusting a mark doesn't mean destroying it. In an MPLS core, the provider can write its own class in the **label** and leave the customer's DSCP intact.

> **Exam trap.** The boundary isn't in the core. A P router reads the mark written by the PE and doesn't verify it. If a customer steals priority, correct the policy on the PE.

<!-- section: flow-label | objectives: 1.4.5 -->
## The IPv6 flow label

The IPv6 header has a **flow label** of 20 bits (RFC 6437). The source gives the same value to all the packets of one flow. Zero means "not labeled".

A router usually recognizes a flow by five fields: two addresses, the protocol and two ports. In IPv6, the ports can be hard to find, behind extension headers, in a fragment or encrypted. The flow label and the two addresses identify the flow at fixed places in the main header. Its main use is **load sharing** between equal-cost paths or the links of a bundle: one flow stays on one path, and its packets stay in order.

The DSCP answers "which treatment?" and may be rewritten at each domain boundary. The flow label answers "which flow?", and a value other than zero should arrive unchanged.

RFC 6437 adds two cautions. A router must not use the flow label alone for load sharing: it combines it with other fields. And the field isn't protected: it can be forged.

> **Exam trap.** The flow label isn't a priority. A packet with a high value isn't treated better than another one.

<!-- section: mpls-marking | objectives: 1.4.1 -->
## The mark inside MPLS

A P router doesn't look at the IP header. The label header has its own field, the **traffic class** (TC) of 3 bits. Older texts and the commands call it **EXP** (experimental). It has eight values, so 64 DSCP values must be grouped.

So a packet in the core carries two marks: the customer's DSCP and the provider's EXP. Two questions follow. When the last router removes the labels, which mark decides the queue toward the customer? And does a change made in the core reach the customer's packet? The three **tunneling models** of RFC 3270 answer them.

<!-- section: tunneling-models | objectives: 1.4.1 -->
## Uniform, pipe and short pipe

| | Uniform | Pipe | Short pipe |
| --- | --- | --- | --- |
| Idea | One mark for the whole path | Two marks, the provider's one is used until the exit | Two marks, the customer's one takes over at the exit |
| EXP on the ingress PE | Copied from the customer's mark | Chosen by the provider | Chosen by the provider |
| Queue of the egress PE toward the CE | EXP | **EXP** (the provider's) | **DSCP** (the customer's) |
| Mark that the customer receives | Rewritten from the EXP | Its own, unchanged | Its own, unchanged |
| Suits | One organization, or a customer without marks | The provider's policy applies on the access link | The customer's policy applies on the access link |

Work through one packet. CE1 sends DSCP AF31 (26), whose IP precedence is 3. In pipe and short pipe modes, PE1's policy also writes EXP 3 for this class. In the core, P1 finds that the class exceeds its rate and changes the EXP to 2.

| At the exit | Uniform | Pipe | Short pipe |
| --- | --- | --- | --- |
| PE2 chooses the queue with | EXP 2 | EXP 2 | DSCP 26 |
| CE2 receives | Precedence 2: the customer's mark has changed | DSCP 26 | DSCP 26 |

With pipe and short pipe, Cisco speaks of **QoS transparency**.

**Penultimate hop popping.** Pipe has one more need. PE2 must see the EXP, but the router before it normally removes the transport label. RFC 3270 says that pipe works only without this early removal. One answer is the **explicit null** label: the header stays until the end, with no other role than to carry the EXP. Short pipe doesn't need this, because PE2 reads the DSCP. In uniform mode, the router that removes the top label copies its EXP into the label below.

> **Exam trap.** Pipe and short pipe are identical in the core, and both preserve the customer's DSCP. The only difference is the queue on the **egress PE toward the customer**: provider's mark for pipe, customer's mark for short pipe.

<!-- section: diffserv-te | objectives: 1.4.2 -->
## DiffServ-aware TE: MAM and RDM

A traffic engineering (TE) tunnel is a label path that reserves bandwidth on each link (chapter 33). Ordinary TE counts one total per link. A link could then be filled with voice tunnels, and no queue can protect voice from voice.

**DS-TE** (DiffServ-aware traffic engineering) counts by **class type** (CT). Each tunnel belongs to one CT, for example CT1 for voice and CT0 for data. Each link has **bandwidth constraints** (BC). Two models say how to read them:

| | **MAM**, maximum allocation model | **RDM**, Russian dolls model |
| --- | --- | --- |
| BC1 limits | CT1 alone | CT1 |
| BC0 limits | CT0 alone | CT0 **and** CT1 together |
| Principle | Separate boxes, and a total for the link | Boxes inside one another |
| Unused voice bandwidth | Stays closed to data beyond BC0 | Can be used by data |
| Protection of voice | Isolation without preemption | Needs **preemption** to take the bandwidth back |

Example: a link with 10 Gb/s reservable. Existing tunnels use 6 Gb/s in CT0 and 1 Gb/s in CT1.

| Request | MAM: BC0 = 6, BC1 = 4 | RDM: BC0 = 10, BC1 = 4 |
| --- | --- | --- |
| First, 2 Gb/s of data (CT0) | 6 + 2 = 8, above 6: **refused** | 6 + 1 + 2 = 9, within 10: accepted |
| Then, 3 Gb/s of voice (CT1) | 1 + 3 = 4 and 6 + 4 = 10: accepted | CT1: 4, correct. Total: 9 + 3 = 12, above 10: accepted **only if** it preempts data |

MAM left 3 Gb/s empty until voice arrived. RDM used 2 of them, but voice needed preemption. All the routers of the domain must use the same model and the same table of TE classes, which are pairs of class type and preemption priority.

> **Exam trap.** DS-TE decides at the **setup** of a tunnel. It doesn't police and doesn't queue. The queues still need the QoS policy of the interface.

<!-- section: tunnel-selection | objectives: 1.4.2 -->
## CBTS and PBTS: which tunnel for this packet?

Several tunnels now lead to the same egress router. Two features let the headend choose by class, one per system:

| | **CBTS**, class-based tunnel selection | **PBTS**, policy-based tunnel selection |
| --- | --- | --- |
| System | IOS XE | IOS XR |
| Decides with | The EXP that the headend writes in the label, after its input policy; a change by the output policy is ignored | A policy on the input interface puts the packet in a **forward class** |
| Link with the tunnel | Each member tunnel of a bundle carries some EXP values | Each tunnel has a forward class |
| Traffic without a tunnel for its class | The default member tunnel | The default tunnels |

Example: on PE1, tunnel 1 is reserved for voice, and tunnel 2 takes the rest. Voice has EXP 5. On IOS XE, the bundle gives EXP 5 to tunnel 1 and the default to tunnel 2. On IOS XR, a policy sends voice to a forward class that only tunnel 1 has. If a CBTS tunnel goes down, the default tunnel takes over its EXP values.

DS-TE **reserves** by class on the links; CBTS or PBTS **puts** the right packets in the right tunnel.

<!-- section: key-points -->
## Key points

- IntServ: a reservation and state for each flow, with RSVP. DiffServ: a mark, a few classes, a behavior at each hop.
- The trust boundary is the PE interface toward the customer: verify, limit or rewrite there, not in the core.
- The IPv6 flow label (20 bits) identifies a flow for load sharing; it gives no priority.
- MPLS has 3 bits, the traffic class or EXP.
- Uniform: a change in the core reaches the customer. Pipe: the egress PE queues on the provider's EXP. Short pipe: on the customer's DSCP.
- MAM isolates class types; RDM shares and relies on preemption.
- CBTS on IOS XE uses the EXP; PBTS on IOS XR uses a forward class.
