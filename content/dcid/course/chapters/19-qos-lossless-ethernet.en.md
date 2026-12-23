Ethernet drops frames when a queue is full, and TCP was built to live with that. Some storage and RDMA traffic wasn't. Lossless Ethernet protects such a class from congestion drops, at a price: buffers, uniform settings on every hop, and pauses that can spread. This chapter covers the design decisions: whether a class needs it, which mechanisms to combine, how to share the links, how far the class may extend, and how to limit damage. Chapter 13 compares the transports, and chapter 32 covers priorities for storage.

<!-- section: need-lossless | objectives: 1.5.1 -->
## Does the traffic need a lossless class?

Start with the protocol, not with the importance of the application.

| Traffic | Reaction to a lost frame | Lossless class? |
| --- | --- | --- |
| RoCEv2 (RDMA over UDP) | Costly recovery in the adapter; throughput falls | **Yes**, the usual design |
| FCoE | Fibre Channel expects a network that doesn't drop on congestion | **Yes** |
| iSCSI, NVMe/TCP, NFS over TCP | TCP sends again and slows down | No. A guaranteed share of bandwidth is enough |
| VM migration, backups, web | TCP | No |
| Voice, control traffic | Small and sensitive to delay | No: priority, not absence of loss |

"Critical" isn't a reason: a critical database on NVMe/TCP works without PFC. Each lossless class needs reserved buffer on every port, so plan **one** where you can. The number that a switch accepts is small and depends on the platform.

> **Exam trap.** "Lossless" means no drop caused by **congestion**. PFC doesn't protect against a cable error, a failed link or a wrong MTU.

<!-- section: three-tools | objectives: 1.5.1 -->
## Three tools, three requirements

| | PFC | ECN | ETS |
| --- | --- | --- | --- |
| Requirement it meets | "No congestion drop in this class" | "Senders slow down before the buffer fills" | "Each class keeps a guaranteed share" |
| Standard | IEEE 802.1Qbb | RFC 3168 | IEEE 802.1Qaz |
| Acts on | One link, one priority | One flow, end to end | One egress port, all classes |
| Who reacts | The neighbor on the link stops sending | The switch marks, the **receiver** notifies, the **sender** slows down | The scheduler of the port |
| Needs | The same priority on both ends of each link | Hosts that react to the marks | A plan of percentages |
| Doesn't do | Remove the cause of the congestion | Prevent every drop: a burst can fill the buffer before the senders react | Stop drops inside a class |

With RoCEv2, the receiver answers a mark with a congestion notification packet (CNP). The combination of ECN and PFC with this reaction is known as DCQCN.

WRED marks all the flows of a queue equally. **AFD** (approximate fair drop), on Nexus 9000, marks only the large flows that cause the congestion and spares the small ones.

The older IEEE 802.3x pause stops the whole link. PFC works in a similar way but on individual priorities. If "the other traffic on the link must continue", 802.3x pause fails.

<!-- section: combine | objectives: 1.5.1 -->
## PFC alone, ECN alone, or both

| Option | What happens in a burst | What happens in long congestion | Verdict |
| --- | --- | --- | --- |
| **ECN only** | Can drop: marking doesn't create buffer | Senders slow down, the queue shrinks | Fails "no congestion drop" |
| **PFC only** | Holds the traffic in the neighbor | Pauses move back hop by hop and stop flows that don't use the congested port | Fails "other flows of the class must not suffer" |
| **ECN first, PFC as safety net** | PFC absorbs what ECN is too slow for | ECN controls the senders, pauses stay rare | Cisco's AI/ML blueprint recommends this |
| **Neither, with guaranteed bandwidth** | TCP handles the loss | TCP slows down | Right for TCP traffic |

The order comes from the thresholds. ECN marking must start at a **lower** buffer level than the one that triggers a pause (xOFF). If the levels are reversed, the pauses come first and ECN never controls anything.

Why both? Time explains it. Two servers send at 100 Gbps each to one 100 Gbps port:

```text
arrives 200 Gbps, leaves 100 Gbps -> the queue grows at 100 Gbps
100 Gbps x 1 ms = 100 Mbit = 12.5 MB of buffer consumed in 1 ms
```

ECN needs a round trip to reach the sender: mark, notification, reaction. PFC acts on the neighbor at once.

> **Exam trap.** The switch only marks. It doesn't send the CNP to the sender and it doesn't slow a flow. If the hosts ignore the marks, PFC does all the work.

QoS doesn't add bandwidth. A leaf with 3,200 Gbps toward servers and 1,600 Gbps toward the spines has a 2:1 ratio. If all the servers send across the spines, half of the demand can't pass, whatever the policy. Permanent pauses call for more links or better load distribution, not for new thresholds.

<!-- section: class-plan | objectives: 1.5.1 -->
## Plan the classes and the shares

A simple plan has three or four classes:

| Class | Treatment | Reason |
| --- | --- | --- |
| CNP and network control | Strict priority | Tiny and urgent: a late CNP means a late reaction |
| RoCEv2 | No-drop, ECN, guaranteed share | The only lossless class |
| Backup, VM migration | Guaranteed share, drops allowed | Heavy TCP traffic, must not starve |
| Default | The rest, drops allowed | Everything else |

**ETS shares** are minimums that apply during congestion: an idle class lends its bandwidth to the others. Strict priority is served first, so percentages often apply to what remains:

```text
100 Gbps port, CNP and control: 2 Gbps -> 98 Gbps to share
storage 60 % of 98 = 58.8 Gbps
storage 65 % of 98 = 63.7 Gbps
```

If the requirement is "at least 60 Gbps for storage", 60 % fails and 65 % meets it.

Don't put RoCEv2 data in the strict-priority queue. It would starve the other classes, and priority doesn't prevent drops when the queue is full.

Broadcast and multicast don't belong in the no-drop class: the NX-OS guide says that this traffic isn't supported there.

<!-- section: end-to-end | objectives: 1.5.1 -->
## The same class on every hop

PFC works link by link, so **one** hop without it, or with another priority, breaks the guarantee: server adapter, leaf, spine, storage. Four points decide whether the chain holds.

- **The marking that both ends read.** The NX-OS guide assigns a **VLAN-tagged** frame to a PFC priority from the 802.1p field of its tag, and an **untagged** frame from the ingress policy, usually based on DSCP. In a routed leaf-spine fabric, plan on DSCP, which crosses routers. On trunks to servers, plan the 802.1p value too.
- **The negotiation.** DCBX lets two neighbors compare their settings. On Nexus, automatic mode enables PFC only if the no-drop priorities match **exactly**. Forced mode doesn't check anything. Forced mode suits adapters without DCBX.
- **The overlay.** A VXLAN fabric copies DSCP to the outer header by default and carries the ECN mark back to the inner packet at the exit. The spines can then apply the same policy to encapsulated traffic.
- **The MTU.** Use one jumbo MTU for the class from end to end. Cisco's RoCE storage paper ties the MTU of the no-drop class to correct pause behavior.

<!-- section: distance | objectives: 1.5.1 -->
## How far can a lossless class go?

When a switch sends a pause, frames already on the cable still arrive. The buffer that receives them is the **headroom**. Light takes about 5 ns per meter of fiber, so the round trip decides its size:

| Link | Round trip | Data in flight at 100 Gbps | At 400 Gbps |
| --- | --- | --- | --- |
| 100 m | 1 µs | 12,500 bytes | 50,000 bytes |
| 300 m | 3 µs | 37,500 bytes | 150,000 bytes |
| 40 km | 400 µs | 5 MB | 20 MB |

These values are for one priority on one port, before the frames that both ends are already sending. The NX-OS guide requires explicit buffer thresholds for cables longer than 100 m. IEEE describes the target of PFC as networks with a limited bandwidth-delay product and few hops.

**Design consequence.** Keep the lossless class inside a building or a campus. For remote copies, use a protocol that accepts loss and delay, such as replication over TCP. Cisco's RoCE over VXLAN paper gives the same limit for its Multi-Site design: data centers spread over a campus or the same buildings.

<!-- section: failure-modes | objectives: 1.5.1 -->
## Failure modes to design against

| Failure | Effect | Answer in the design |
| --- | --- | --- |
| Congestion that spreads: a pause fills the buffer of the neighbor, which pauses its own neighbors | Flows that share only the class stop (head-of-line blocking) | ECN first; enough uplinks; one class per real need |
| **PFC storm**: a faulty adapter sends pauses without end | The queue to it never drains, and the class can stop across the fabric | PFC watchdog, which drops the traffic of the stuck queue |
| Too many lossless classes | Buffer reserved for them is lost to the others | One no-drop class |
| Mixed policies after an extension | Drops on the new switches only | Same template, checked for compliance |

The watchdog breaks the lossless promise for one queue to save the others. The port stays up. With automatic restore, the queue returns to service after an interval without pause frames. "A faulty server must not stop the storage network" calls for it.

Monitor ECN marks, pauses and drops per class. Marks without drops are normal. Pauses that rise every day say that the capacity plan is out of date.

<!-- section: worked-example | objectives: 1.5.1 -->
## Worked example: storage and virtual machines on one fabric

A research institute runs NVMe over RoCEv2 storage, backups and virtual machines over the same 100 Gbps server links.

1. No congestion drop for the storage traffic, also in a burst.
2. Backups and virtual machines must continue while storage is paused.
3. During congestion: at least 60 Gbps for storage, 20 Gbps for backups and 10 Gbps for the rest. CNP and control use 2 Gbps.
4. One faulty server must not stop the storage traffic of the others.
5. A copy of the data goes to a second site, 40 km away, over a WAN service without PFC.

| Option | Verdict |
| --- | --- |
| 802.3x pause on all links | Fails 2: the whole link stops |
| ECN with weights, no PFC | Fails 1: a burst can fill the queue before the senders react |
| Storage in the strict-priority queue | Fails 3: it can starve the others. Fails 1: a full queue drops |
| PFC and ECN on storage, weights 60/25/15 of the remainder | Fails 3: 60 % of 98 Gbps is 58.8 Gbps |
| PFC and ECN on storage, extended to the second site | Fails 1 and 5: the guarantee ends at the first hop without PFC |
| **PFC and ECN on storage, weights 65/22/13, watchdog, copy over TCP** | Meets all |

**Check.** 65 % of 98 = 63.7 Gbps; 22 % = 21.6 Gbps; 13 % = 12.7 Gbps. Every minimum is met, and the sum is 98 Gbps.

**Accepted cost.** Buffer reserved for one class on every port, the same policy on every adapter and switch, and thresholds to review at each change of speed. With NVMe/TCP, requirement 1 would disappear, and PFC with it (chapter 35).

<!-- section: key-points -->
## Key points

- Give a lossless class only to protocols that need it: RoCEv2 and FCoE. TCP storage needs a share of bandwidth.
- PFC avoids drops on a link, ECN slows the senders, ETS shares the port. ECN must act before PFC.
- The switch marks, the receiver notifies, the sender slows down.
- Shares are minimums under congestion. Check whether they apply to the link or to what strict priority leaves.
- Every hop needs the same class, marking and MTU. Tagged frames are read by 802.1p.
- Headroom grows with speed and distance: keep the class inside a building or campus.
- The watchdog limits a PFC storm. Permanent pauses are a capacity problem.

Sources: [Networking blueprint for AI/ML applications](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-data-center-networking-blueprint-for-ai-ml-applications.html), [NX-OS 10.6(x) priority flow control](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-priority-flow-control.html), [RoCE storage over VXLAN fabrics](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/roce-storage-implementation-over-nxos-vxlan-fabrics.html), [IEEE 802.1Qbb](https://1.ieee802.org/dcb/802-1qbb/), [IEEE 802.1Qaz](https://1.ieee802.org/dcb/802-1qaz/), [RFC 3168](https://www.rfc-editor.org/rfc/rfc3168).
