A lossless class works only if every device on the path treats the same packets in the same way: the NIC that marks them, the leaf that classifies them, the spine, the far leaf and the receiving NIC. One hop with another DSCP value, queue or MTU breaks the chain, and the job slows down without any alarm. This chapter covers objective 3.1.3: planning the classes, writing the complete NX-OS 10.6(x) policy, setting the MTU, extending the policy across a VXLAN fabric and finding the hop that does not match. Chapter 31 explains PFC, ECN and the scheduler, and chapter 32 the marking on the hosts.

<!-- section: class-plan | objectives: 3.1.3 -->
## Start with a class plan

Write the plan before any command. Each row must be true on **all** devices:

| Traffic | DSCP (example) | qos-group | Queue treatment | No-drop? |
| --- | --- | --- | --- | --- |
| RoCEv2 between GPUs | 24 | 3 | Largest share, WRED with `ecn` | Yes, `pfc-cos 3` |
| Congestion notification packets (CNP) | 48 | 7 | Strict priority | No |
| Storage over TCP (NFS, object) | 18 (`af21`) | 2 | Guaranteed share | No: TCP retransmits |
| Everything else | Any | 0 | What is left | No |

- **The DSCP is a convention, not a standard value.** Cisco's [2023 validated design](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cvd-for-data-center-networking-blueprint-for-ai.html) uses 24, and Nexus Dashboard has proposed other defaults. In a question, use the value of the exhibit.
- **Storage over RDMA is different.** It needs a no-drop class too. The [AI POD design guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html) recommends a separate VLAN and QoS class for storage RDMA "when possible". Check first how many no-drop classes the platform supports.
- **CNPs get the priority queue** because they are small and urgent. A CNP that waits behind the data it should slow down arrives too late.
- **Control traffic is already protected.** NX-OS puts BPDUs, LACP and routing protocols in qos-group 8, which you cannot change.

> **Exam trap.** Do not put RoCEv2 data in the strict-priority queue "because it is the most important". It would starve all other queues, including storage. RoCEv2 needs a large guaranteed share and no drops, not priority.

<!-- section: classification | objectives: 3.1.3 -->
## Classification: the ingress decision

A `type qos` policy reads the packet on ingress and chooses an internal **qos-group**. All later policies use the qos-group and never look at the DSCP again.

| Match | Use |
| --- | --- |
| `match dscp 24` | The normal choice: the host marks, the switch trusts |
| `match cos 3` | Tagged Layer 2 traffic only |
| `match access-group name …` | Hosts that cannot mark: add `set dscp` to `set qos-group`, so that the next switches recognize the packets. An ACL can also match RoCEv2 with `eq rocev2` and test fields of its transport header |
| `match ip roce 4791` | RoCE by UDP port |

Rules from the [classification](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/configuring-classification.html) and [marking](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/configuring-marking.html) chapters that explain many failures:

- **Without a policy, the DSCP is preserved but not used.** An untagged packet marked 24 crosses the switch with its marking intact, in the default queue, where it can be dropped.
- **The first matching class wins**, so a general class comes last. In an ACL used by a class map, `permit` and `deny` are ignored: only the match counts.
- **`match-all` behaves like `match-any`** in a `type qos` class map. Two match lines never mean "both conditions".
- **A classification policy under `system qos` does not cover Layer 2 switch ports.** Attach it to each interface.
- **If a Layer 2 port and its VLAN both have a policy, only the port policy applies.** The policy of a port channel applies to all its members, whatever policy a member has.
- **Fragments go to the default queue.** An MTU error that fragments packets also takes them out of the no-drop class.
- **Routed packets have no usable CoS.** On a routed leaf-spine link, only the DSCP survives.

> **Exam trap.** A plan based on CoS works between a server and its leaf over a trunk, then fails at the first routed hop. In a Layer 3 fabric, mark and classify with DSCP. The `3` in `pause pfc-cos 3` is still needed: it is the priority written in the pause frame, not a marking of the data.

<!-- section: complete-policy | objectives: 3.1.3 -->
## The complete policy

This configuration implements the plan above for a 400G leaf:

```text
class-map type qos match-any ROCEV2
  match dscp 24
class-map type qos match-any CNP
  match dscp 48
class-map type qos match-any STORAGE
  match dscp 18
policy-map type qos AI-IN
  class ROCEV2
    set qos-group 3
  class CNP
    set qos-group 7
  class STORAGE
    set qos-group 2
policy-map type queuing AI-OUT
  class type queuing c-out-8q-q7
    priority level 1
  class type queuing c-out-8q-q3
    bandwidth remaining percent 50
    random-detect minimum-threshold 950 kbytes maximum-threshold 3000 kbytes drop-probability 7 weight 0 ecn
  class type queuing c-out-8q-q2
    bandwidth remaining percent 30
  class type queuing c-out-8q-q-default
    bandwidth remaining percent 20
policy-map type network-qos AI-NQ
  class type network-qos c-8q-nq3
    pause pfc-cos 3
    mtu 9216
system qos
  service-policy type network-qos AI-NQ
  service-policy type queuing output AI-OUT
interface Ethernet1/1
  mtu 9216
  priority-flow-control mode on
  service-policy type qos input AI-IN
```

Cisco's validated design also lists the unused queues, with `bandwidth remaining percent 0`.

| Policy | Attached to | Direction | Scope |
| --- | --- | --- | --- |
| `type qos` | Interface, port channel or VLAN | Input | Where the traffic enters **this** switch |
| `type queuing` | `system qos`, or an interface | Output | An interface policy overrides the system policy on that port |
| `type network-qos` | `system qos` only | None | Whole switch |

**Three names, one number.** The class maps of the queuing and network-qos policies are defined by the system, and their number is the qos-group: `set qos-group 3` leads to `c-out-8q-q3` and `c-8q-nq3`. The guide does not require the PFC CoS to be the same number, but advises it.

**Order of work.** Create the class maps and policy maps, attach the network-qos policy, then the queuing policy, then the interface policies. A new network-qos policy can drop traffic on any port, so use a maintenance window. Removing a policy under `system qos` with `no service-policy` restores the default one.

**What the shares give.** On the 400 Gbps port, suppose that the CNPs use 8 Gbps, so 392 Gbps remain:

| Situation | RoCEv2 (50) | Storage (30) | Default (20) |
| --- | --- | --- | --- |
| All queues full | 196 Gbps | 117.6 Gbps | 78.4 Gbps |
| Storage idle | 280 Gbps (50/70) | 0 | 112 Gbps (20/70) |

The shares follow the role of the fabric. On a backend fabric that carries only GPU traffic, Cisco's [AI POD deployment with Everpure](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_aipod_pure.html) raises the RoCEv2 queue from the 50 % of the template to 90 %.

<!-- section: mtu | objectives: 3.1.3 -->
## MTU: four places to check

| Place | Typical value | If it is too small |
| --- | --- | --- |
| Host NIC (or vNIC) | 9000 | Small packets, lower throughput |
| Switch interface, `mtu` | 9216 | Large packets are dropped or fragmented |
| Network-qos class, `mtu` | 9216 | PFC buffers are sized for shorter frames than the real ones |
| UCS system class, when the server is behind fabric interconnects | 9216 | The fabric interconnect drops the large frames (chapter 35) |

The switch values are larger than the host value on purpose: they leave room for the headers that the network adds, for example 50 bytes for VXLAN over IPv4.

In NX-OS 10.6(x), the two switch values have different jobs. The interface MTU decides which packets may pass. The [network-qos MTU](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-network-qos.html) "is used only for buffer carving when no-drop classes are configured". It must match the size of the RoCEv2 packets, or the pauses are generated at the wrong moment. The Everpure guide shows a real case: the Nexus Dashboard template sets 4,200 bytes for the PFC class, and the design raises it to 9216.

> **Exam tip.** Test the path with the largest packet and the "do not fragment" bit, from host to host. A normal ping works with any MTU error, which is why the fault often appears only when the job starts.

<!-- section: every-hop | objectives: 3.1.3 -->
## The same policy on every hop

The qos-group exists **only inside one switch**. It is not carried on the wire, so each switch must classify again from the DSCP:

| Hop | Classify on ingress | Queuing, ECN and no-drop |
| --- | --- | --- |
| Sending NIC | Marks DSCP 24 for data and 48 for CNPs | Its own PFC and scheduler |
| Leaf | Host ports **and** uplinks | All ports |
| Spine | All fabric ports | All ports |
| Receiving leaf | Uplinks (and, with VXLAN, the NVE interface if the platform supports it) | All ports |
| Receiving NIC | DSCP 24 to its lossless priority | Sends PFC and CNPs |

Congestion often forms on the **last** hop, where several senders converge on one GPU port. The data reaches that leaf through its uplinks. If AI-IN is attached only to the host ports, this data falls into the default queue exactly where protection matters most.

**VXLAN fabrics.** The original packet is hidden inside a new UDP packet between the leaf switches. Two behaviors keep QoS working, as Cisco's [RoCE over VXLAN paper](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/roce-storage-implementation-over-nxos-vxlan-fabrics.html) shows:

- On ingress, the leaf (VTEP) copies the inner DSCP to the outer header. The spines can therefore classify on DSCP 24 without looking inside the tunnel. This is the default **uniform** mode, which also carries the outer value back to the inner packet at the exit. If a provider changes the outer DSCP, `qos-mode pipe` under `interface nve1` keeps the inner one.
- On egress, a policy on the tunnel interface classifies the traffic after decapsulation. It is accepted in the input direction only:

```text
interface nve1
  service-policy type qos input AI-IN
```

**This last step depends on the platform.** The [VXLAN QoS chapter](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_vxlan_qos_93x.html) says that a QoS policy on the NVE interface isn't supported on the N9364E-SG2 and on the Nexus 9808 and 9804, which are Silicon One switches. Use it on CloudScale leaf switches such as the 9300-FX3.

> **Exam trap.** The symptom "lossless inside a rack, drops between racks" with CloudScale leaf switches often has this cause: the policy is on the physical ports of the egress leaf but not on `nve1`.

<!-- section: verification | objectives: 3.1.3 -->
## Verify from the marking to the queue

Follow one packet, in order. Each step has its command:

| Step | Command | What must be true |
| --- | --- | --- |
| 1. Is the marking recognized? | `show policy-map interface ethernet 1/1 input type qos` | The policy is attached and the packets of the ROCEV2 class increase |
| 2. Are the right system policies active? | `show policy-map system type network-qos` | AI-NQ, not the default policy |
| 3. Does it reach the right queue? | `show queuing interface ethernet 1/1` | Packets sent increase in QOS GROUP 3, with no drops |
| 4. Is the class lossless here? | `show interface priority-flow-control` | `On` and bitmap 8 |
| 5. Do the hops agree? | The same commands on the next switch | Same class, CoS and MTU |

QoS statistics are enabled by default. Clear them with `clear qos statistics` before a test, because old counters are misleading. To check the DSCP on the host side, remember that tools often show the whole ToS byte: DSCP 24 is ToS 96, or 98 with the ECN bits set to ECT(0).

| Observation | Probable cause |
| --- | --- |
| Class ROCEV2 stays at 0, the default queue grows | The NIC marks another value than the class map, or not at all |
| Class ROCEV2 grows on the host port, not on the next switch | No `type qos` policy on the ingress ports of the next switch |
| Correct queue, drops, PFC `Off` | PFC inactive on the port, or class missing in the network-qos policy |
| Only one port behaves differently | An interface policy overrides the system queuing policy |
| CNPs counted in the default queue | The hosts send CNPs with another DSCP, or the CNP class is missing |
| Large RDMA messages fail, small ones work | MTU mismatch on the path |

Example Corp sees drops in the default queue of leaf 2 during training. On leaf 1, the RoCEv2 class counts all the traffic. The NICs of the new servers behind leaf 2 mark DSCP 26, and the class map says 24. Both repairs work: set the NICs to 24, or write `match dscp 24, 26` on **every** switch. Changing leaf 2 only would move the drops to the spine.

<!-- section: key-points -->
## Key points

- Plan first: RoCEv2 in a no-drop queue with ECN and a large share, CNPs in strict priority, storage over TCP in a guaranteed queue without PFC.
- `type qos` classifies on ingress, `type queuing` schedules on egress, `type network-qos` sets no-drop and its MTU for the whole switch.
- qos-group 3 leads to `c-out-8q-q3` and `c-8q-nq3`. It is local to the switch, so every hop classifies again.
- Use DSCP in a routed fabric: CoS does not survive routing. Without a policy, the DSCP is preserved but has no effect.
- `match-all` acts like `match-any`. `system qos` does not classify Layer 2 ports. Fragments use the default queue.
- MTU: host 9000, switch interface 9216, no-drop class 9216. The network-qos MTU only sizes the PFC buffers.
- Attach the policy to host ports, uplinks and, with VXLAN on CloudScale leaf switches, to `nve1`. The N9364E-SG2, 9808 and 9804 don't support it there. The outer DSCP is copied from the inner one.
- Check in order: marking, policy, queue, PFC state, next hop.
