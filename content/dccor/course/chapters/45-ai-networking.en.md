Training a large model spreads one job across hundreds of GPUs that exchange gradients after every step, and the slowest flow sets the pace for the whole cluster. The network must therefore deliver high bandwidth, low latency and, above all, no packet loss. This chapter covers objective 4.3.1: the technologies that make Ethernet suitable for AI clusters. They are RDMA over Converged Ethernet version 2 (RoCEv2), Explicit Congestion Notification (ECN), Priority Flow Control (PFC), their combination in a lossless fabric, and the load-balancing features of Nexus 9000 switches. Sources are the Cisco Data Center Networking Blueprint for AI/ML Applications, its Cisco Validated Design (CVD), the Nexus 9000 NX-OS 10.6(x) QoS Configuration Guide and the Nexus Dashboard 4.3.1 AI fabric documentation. Examples use switch `N9K-1`.

<!-- section: rdma-rocev2 | objectives: 4.3.1 -->
## RDMA and RoCEv2

**Remote Direct Memory Access (RDMA)** moves data from the memory of one host to the memory of another without involving either CPU or the operating system network stack. The NIC does the work, which cuts latency and frees the CPU. With GPUDirect RDMA, the NIC reads and writes GPU memory directly. RDMA first ran on InfiniBand. Two Ethernet transports followed:

| Transport | Encapsulation | Reach |
| --- | --- | --- |
| InfiniBand | Native InfiniBand fabric | Separate, dedicated network |
| RoCE (v1, 2010) | InfiniBand transport directly over Ethernet | One Layer 2 domain only |
| RoCEv2 (2014) | InfiniBand transport inside UDP, inside IP, inside Ethernet | Routable across a Layer 3 fabric |

RoCEv2 always uses UDP destination port **4791**; only the UDP source port may vary with the NIC implementation, which leaves little entropy for hashing (Cisco white paper "Addressing the Challenges of AI/ML Infrastructure"). RoCEv2 is the transport for AI back-end networks on Nexus 9000. Its transport assumes almost no loss: a dropped packet forces retransmission and stalls the collective operation (AllReduce, AllGather, ReduceScatter, AlltoAll) that every GPU is waiting on. RoCEv2 therefore needs a **lossless** Ethernet fabric, which Cisco builds with ECN and PFC together.

AI data centers usually separate several networks:

| Network | Carries |
| --- | --- |
| Back-end (GPU-to-GPU) | RDMA traffic between GPUs during training. This is the lossless RoCEv2 fabric. |
| Storage | GPUDirect Storage and dataset access, often also RoCEv2 |
| Front-end | Users, applications, inference requests, orchestration |
| Out-of-band management | Device and server management |

> **Exam trap.** The original RoCE cannot be routed. If a question requires RDMA between racks over an IP fabric, the answer is RoCEv2, because it is carried over UDP/IP.

<!-- section: ecn-wred | objectives: 4.3.1 -->
## ECN: congestion signals without drops

ECN uses the two least-significant bits of the IP ToS (Traffic Class) byte, defined in [RFC 3168](https://www.rfc-editor.org/rfc/rfc3168):

| ECN bits | Meaning |
| --- | --- |
| 00 | Not ECN-Capable Transport (Not-ECT) |
| 10 | ECN-Capable Transport, ECT(0) |
| 01 | ECN-Capable Transport, ECT(1) |
| 11 | Congestion Experienced (CE) |

ECN works between two ECN-enabled endpoints, and their packets carry an ECT codepoint. When a switch queue builds up, the switch rewrites the bits to CE instead of dropping the packet. The receiving NIC sees CE and sends a **Congestion Notification Packet (CNP)** back to the sender, which lowers its rate for that flow. Congestion is handled end to end, flow by flow.

On Nexus 9000, ECN is an extension of **WRED**, configured per egress queue with a minimum and a maximum threshold:

- Below the minimum threshold, nothing is marked.
- Between the two thresholds, a share of packets is marked, rising toward the configured drop probability.
- Above the maximum threshold, every packet is marked.

With the `ecn` keyword, WRED marks instead of dropping ECN-capable packets. **Approximate Fair Drop (AFD)** is the alternative. It tracks elephant flows (Cisco's example uses a byte count around 1 MB) and marks them in proportion to their bandwidth, while WRED marks all flows equally. AFD and WRED cannot run on the same queue at the same time.

> **Exam tip.** ECN slows the senders that cause congestion. PFC stops a whole traffic class on a link. When a question asks which mechanism reacts per flow and end to end, choose ECN.

<!-- section: pfc | objectives: 4.3.1 -->
## PFC: lossless queues hop by hop

**Priority Flow Control**, IEEE 802.1Qbb, extends the Ethernet PAUSE frame to one of eight priorities. Only the no-drop class stops, and the other classes keep flowing on the same link. Each no-drop queue has dedicated buffer space:

- When the queue crosses the **xOFF** threshold, the switch sends a PFC pause frame for that priority to the upstream neighbor.
- When the queue drains below **xON**, it stops pausing and the neighbor resumes.
- **Headroom** buffer absorbs the frames already in flight on the cable while the pause takes effect. The MTU set in the network-qos policy is used to size it.

Pause frames propagate hop by hop toward the source, so PFC can spread congestion to switches that are not congested themselves. Classic PFC keys on the 802.1p CoS. In routed fabrics, the traffic is classified by DSCP and mapped to the no-drop class.

A host or NIC that keeps sending pause frames creates a **PFC storm** that can freeze a queue across the fabric. The **PFC watchdog** detects a no-drop queue that does not drain within its interval and drops that queue's packets to break the deadlock.

ECN and PFC work together in the scheme Cisco describes as **DCQCN** (Data Center Quantized Congestion Notification). ECN reacts first, and PFC is the last line of defense. To get this order, the WRED ECN thresholds must be lower than the PFC xOFF threshold, so that flows slow down before any pause is needed.

> **Exam trap.** PFC alone is not a congestion-control solution. It prevents drops but causes head-of-line blocking and pause propagation. The validated design pairs it with ECN so that pauses stay rare.

<!-- section: nxos-lossless-config | objectives: 4.3.1 -->
## Configuring a lossless class on NX-OS

NX-OS uses three Modular QoS CLI policy types. The example follows the CVD: RoCEv2 uses DSCP 24 in qos-group 3 (no-drop, with ECN), and CNPs use DSCP 48 in qos-group 7 (strict priority).

| Policy type | Job | Applied |
| --- | --- | --- |
| `type qos` | Classifies traffic (DSCP to qos-group) | Ingress interface |
| `type queuing` | Scheduling, bandwidth, WRED and ECN per queue | `system qos` (output) or interface |
| `type network-qos` | No-drop (PFC) classes and MTU, system-wide | `system qos` |

```text
N9K-1(config)# class-map type qos match-all ROCEV2
N9K-1(config-cmap-qos)# match dscp 24
N9K-1(config-cmap-qos)# exit
N9K-1(config)# class-map type qos match-all CNP
N9K-1(config-cmap-qos)# match dscp 48
N9K-1(config-cmap-qos)# exit
N9K-1(config)# policy-map type qos AI-CLASSIFY
N9K-1(config-pmap-qos)# class ROCEV2
N9K-1(config-pmap-c-qos)# set qos-group 3
N9K-1(config-pmap-c-qos)# exit
N9K-1(config-pmap-qos)# class CNP
N9K-1(config-pmap-c-qos)# set qos-group 7
N9K-1(config-pmap-c-qos)# exit
N9K-1(config-pmap-qos)# exit
N9K-1(config)# policy-map type queuing AI-8Q-OUT
N9K-1(config-pmap-que)# class type queuing c-out-8q-q7
N9K-1(config-pmap-c-que)# priority level 1
N9K-1(config-pmap-c-que)# class type queuing c-out-8q-q3
N9K-1(config-pmap-c-que)# bandwidth remaining percent 60
N9K-1(config-pmap-c-que)# random-detect minimum-threshold 150 kbytes maximum-threshold 3000 kbytes drop-probability 7 weight 0 ecn
N9K-1(config-pmap-c-que)# class type queuing c-out-8q-q-default
N9K-1(config-pmap-c-que)# bandwidth remaining percent 40
N9K-1(config-pmap-c-que)# exit
N9K-1(config-pmap-que)# exit
N9K-1(config)# policy-map type network-qos AI-NQ
N9K-1(config-pmap-nqos)# class type network-qos c-8q-nq3
N9K-1(config-pmap-nqos-c)# mtu 9216
N9K-1(config-pmap-nqos-c)# pause pfc-cos 3
N9K-1(config-pmap-nqos-c)# exit
N9K-1(config-pmap-nqos)# exit
N9K-1(config)# system qos
N9K-1(config-sys-qos)# service-policy type network-qos AI-NQ
N9K-1(config-sys-qos)# service-policy type queuing output AI-8Q-OUT
N9K-1(config-sys-qos)# exit
N9K-1(config)# interface ethernet 1/1
N9K-1(config-if)# service-policy type qos input AI-CLASSIFY
N9K-1(config-if)# priority-flow-control mode on
N9K-1(config-if)# priority-flow-control watch-dog-interval on
```

In the CVD, the unused queues (q1, q2, q4, q5, q6) get `bandwidth remaining percent 0`. Verify with `show interface priority-flow-control` and `show queuing interface`.

| Setting | Default or range (NX-OS 10.6) |
| --- | --- |
| `priority-flow-control mode` | `auto` (negotiated with DCBXP); `on` enables PFC whatever the peer advertises |
| `pause pfc-cos 3 receive` | Asymmetric PFC: honor received pauses only |
| PFC watchdog interval | 100 ms, configurable from 100 to 1000 ms |
| Watchdog `shutdown-multiplier` | 1 (range 1 to 10) |
| `system jumbomtu` | 9216 (range 1500 to 9216) |

Changing the system network-qos policy is disruptive, so plan it in a maintenance window. Multicast and other BUM traffic is not supported in no-drop queues. The QoS guide warns not to enable WRED on a no-drop class because it causes egress drops, and the CVD uses WRED only with `ecn` (marking) on that queue. The number of no-drop classes is limited, and the 10.6 guide gives different limits in its PFC and network-QoS chapters, so keep to one or two.

> **Exam trap.** `priority-flow-control mode auto` depends on DCBX negotiation with the peer. Toward GPU servers whose NICs do not negotiate, the CVD uses `mode on`.

<!-- section: ai-fabric-design | objectives: 4.3.1 -->
## Fabric design and load balancing for AI

Cisco's blueprint uses a **non-blocking two-tier spine-leaf** fabric, with as much uplink as downlink bandwidth on every leaf. Nexus 9000 latency is about 1.5 microseconds per switch, so a three-hop path is roughly 4.5 microseconds. Cisco designs the back-end network in scalable units of 256 GPUs and uses a **rail-optimized** design: port N of every GPU server connects to leaf N, so most GPU-to-GPU traffic crosses a single switch. The underlay is a BGP routed fabric, or MP-BGP EVPN VXLAN when tenants must be separated.

AI traffic is made of a few very large flows, so classic ECMP on the 5-tuple has little entropy, and two elephants can collide on one uplink. Nexus 9000 options:

| Technique | Principle |
| --- | --- |
| RoCEv2-aware hashing | Identifies flows by the InfiniBand destination queue pair (a user-defined field) instead of the 5-tuple, so one GPU pair's traffic can use several paths |
| Dynamic load balancing, flowlet (default DLB mode) | Moves a flow to a less-loaded path during a pause between bursts, which avoids reordering |
| Dynamic load balancing, per-packet | Sprays packets over all paths; the NICs must reorder |
| Policy-driven DLB | A QoS policy applies a DLB action (for example `set dlb-disable`) to selected traffic |

In Cisco's tests, per-packet DLB delivered a 37.5% and flowlet DLB an 18.6% bus-bandwidth gain over ECMP. Cisco is a steering member of the Ultra Ethernet Consortium and positions the N9000 Series as Ultra Ethernet-ready.

Nexus Dashboard 4.3.1 automates all of this with its **AI VXLAN EVPN** (also called AI Data Center VXLAN EVPN) and **AI Routed** (eBGP-based Clos) fabric types. The AI QoS and queuing policy offers 800G, 400G, 100G and 25G templates or a user-defined one, and pre-configures queuing and PFC on intra-fabric links. For host ports, you enable PFC and QoS in the interface policy. The user-defined defaults use DSCP 26 for RoCEv2 and 48 for CNP, WRED from 950 KB to 3000 KB with 7% drop probability, and a 100 ms PFC watchdog. The fabric's telemetry then shows ECN marks and PFC pause frames per interface.

> **Exam tip.** The DSCP value itself is a design choice: the CVD uses 24 and Nexus Dashboard proposes 26. What matters is that the switches and the NICs classify RoCEv2 and CNP traffic with the same values.

<!-- section: key-points -->
## Key points

- RDMA moves memory to memory through the NIC. RoCEv2 carries it in UDP/IP, so it is routable. RoCE v1 stays inside one Layer 2 domain.
- RoCEv2 needs a lossless fabric built from ECN (end-to-end, per flow) and PFC (hop by hop, per priority).
- ECN bits: 00 Not-ECT, 10 ECT(0), 01 ECT(1), 11 CE. The receiver answers CE with a CNP, and the sender slows down.
- WRED with `ecn` marks between the minimum and maximum thresholds and marks everything above the maximum. AFD targets elephant flows. AFD and WRED are mutually exclusive.
- PFC (802.1Qbb) pauses one priority at the xOFF threshold, resumes at xON and relies on headroom buffer. The watchdog (100 ms default) breaks PFC storms.
- DCQCN: set the ECN thresholds below PFC xOFF so that ECN acts first and PFC is the fail-safe.
- NX-OS: `type qos` classifies, `type queuing` schedules and marks, `type network-qos` defines no-drop classes and MTU. Apply them under `system qos` and the interface, with `priority-flow-control mode on`.
- Design: non-blocking spine-leaf, rail-optimized, DLB (flowlet or per-packet) for low-entropy flows. Nexus Dashboard AI fabric types apply the QoS templates automatically.
