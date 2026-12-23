A cable operator connects a town with a ring of Ethernet nodes. Three questions follow the services of chapter 43. How do hundreds of customers use the same VLAN numbers without a conflict? How does a ring survive a cut without a loop? And when a customer says "it's down", how does the operator prove which part has failed? The answers are provider bridging (802.1ad, and 802.1ah as a principle), G.8032, and Ethernet OAM.

<!-- section: provider-bridges | objectives: 4.2.2 -->
## 802.1ad: a tag for the customer, a tag for the provider

Two customers both use VLAN 20. If the provider switched on this number, it would mix them. IEEE **802.1ad**, provider bridges, adds an outer tag that belongs to the provider. The practice is often called QinQ.

| | C-tag (customer) | S-tag (service) |
| --- | --- | --- |
| Position | Inner | Outer |
| EtherType | `0x8100` | `0x88A8` |
| Chosen by | The customer | The provider |
| Read by | The customer's switches | The provider's bridges |

The different EtherType keeps a provider bridge from taking a customer tag for its own. Older equipment writes two `0x8100` tags, or uses `0x9100` or `0x9200` for the outer one: both sides of a link must agree. On IOS XR, `dot1q tunneling ethertype 0x9100` on the main interface changes the outer one.

IOS XE gives a role to each port:

| Port role | Faces | What it does |
| --- | --- | --- |
| **C-UNI** (`uni c-port`) | A customer | Reads the C-VLAN, so different C-VLANs can get different S-VLANs |
| **S-UNI** (`uni s-port`) | A customer | Puts **all** the customer's VLANs in the same S-VLAN |
| **NNI** (`nni`) | The provider's network | Carries frames with S-tags |

The role also decides what happens to the customer's control frames. A spanning tree frame of the customer is processed on a C-UNI, but crosses an S-UNI as data. So a customer who wants one spanning tree through the provider needs the S-UNI.

> **Exam trap.** An S-tag gives 12 bits, like any VLAN tag: about 4,000 services. 802.1ad separates the customers, but it doesn't remove this limit, and the provider's bridges still learn the customers' MAC addresses.

<!-- section: provider-bridge-configuration | objectives: 4.2.2 -->
## Configuring 802.1ad

Customer VLAN 20 receives S-VLAN 300. On IOS XE, the customer's port adds the S-tag, and the NNI recognizes it:

```text
interface GigabitEthernet0/0/1
 ethernet dot1ad uni c-port
 service instance 20 ethernet
  encapsulation dot1q 20
  rewrite ingress tag push dot1ad 300 symmetric
  bridge-domain 300
!
interface GigabitEthernet0/0/7
 ethernet dot1ad nni
 service instance 20 ethernet
  encapsulation dot1ad 300
  bridge-domain 300
```

The NNI has no rewrite: the frame already has the S-tag inside the bridge domain. In the other direction, `symmetric` removes it at the customer's port.

On IOS XR, the subinterface that receives these frames names both tags:

```text
interface GigabitEthernet0/0/0/7.300 l2transport
 encapsulation dot1ad 300 dot1q 20
```

With `dot1ad 300 dot1q any`, it accepts every C-VLAN of this customer.

> **Exam trap.** `encapsulation dot1q 300 second-dot1q 20` and `encapsulation dot1ad 300 dot1q 20` have the same numbers but not the same outer EtherType. If one side sends `0x88A8` and the other expects `0x8100`, both links are up and no frame matches.

<!-- section: mac-in-mac | objectives: 4.2.2 -->
## 802.1ah: MAC-in-MAC, the principle

IEEE **802.1ah**, provider backbone bridges (PBB), goes further. The backbone edge bridge puts the customer's whole frame **inside another Ethernet frame**:

```text
 | B-DA | B-SA | B-tag | I-tag (I-SID) | customer frame: C-DA | C-SA | tags | data |
```

- **B-MAC**: backbone addresses, those of the provider's edge bridges. The core learns only these.
- **B-tag**: a VLAN of the backbone, which limits flooding.
- **I-SID**: a 24-bit service identifier, so about 16 million services.

| | 802.1Q | 802.1ad | 802.1ah |
| --- | --- | --- | --- |
| Adds | One tag | A second tag | A complete Ethernet header and a service identifier |
| Identifies the service with | 12 bits | 12 bits (S-VLAN) | 24 bits (I-SID) |
| Core learns customer MAC addresses | Yes | Yes | **No** |

Know the principle, not a configuration: Cisco removed PBB from IOS XR in release 26.3.1. Chapter 45 shows EVPN, which carries Ethernet services over an MPLS core.

<!-- section: ring-operation | objectives: 4.2.2 -->
## G.8032: one blocked link, watched by one owner

Ethernet frames have no time to live, so a ring needs a blocked point. ITU-T **G.8032** (Ethernet ring protection) chooses it in advance: the **ring protection link**, abbreviated RPL. (In this exam, RPL is also the routing policy language.)

| Role | Function |
| --- | --- |
| **RPL owner** | Blocks its end of the ring protection link in normal operation, and opens it after a failure. Only one in a ring |
| **RPL neighbor** (optional) | At the other end of the link, blocks its side |
| Other nodes | Block a port only next to a failed link |

The nodes talk with **R-APS** messages, on a VLAN reserved for the ring: the APS channel. Here is a ring of four nodes. A owns the link A–D, which is blocked:

```text
 A ------ B
 #        |        # = ring protection link, blocked by A
 D ------ C
```

The link B–C is cut:

1. B and C detect the fault and block their port toward it.
2. They send **signal fail** in both directions.
3. A opens the ring protection link. The nodes flush their MAC tables, and traffic from B to C goes B–A–D–C.

The link is repaired:

1. B and C keep their ports blocked and send **no request**.
2. A starts the **wait-to-restore** timer.
3. When it ends, A blocks the ring protection link again and says so. B and C then open their ports.

This is the **revertive** mode, the default. In non-revertive mode, traffic stays on the new path until an operator clears it.

| Timer | Default | Avoids |
| --- | --- | --- |
| Wait-to-restore | 5 minutes | Returning to a link that fails again at once |
| Guard | 500 ms | Acting on an old R-APS message |
| Hold-off | 0 | Reacting to a very short fault, already repaired by the layer below |

A fourth timer, **wait-to-block**, runs after an operator's forced or manual switch.

> **Exam trap.** The protection covers one failed link at a time. With two cuts, the ring is divided, whatever the owner does.

<!-- section: ring-configuration | objectives: 4.2.2 -->
## Configuring the ring

Node A runs IOS XR. VLAN 10 is the APS channel, VLAN 20 carries customers:

```text
ethernet ring g8032 profile TOWN
 non-revertive
!
l2vpn
 bridge group TOWN
  bridge-domain APS
   interface GigabitEthernet0/0/0/0.10
   interface GigabitEthernet0/0/0/1.10
  bridge-domain CUSTOMERS
   interface GigabitEthernet0/0/0/0.20
   interface GigabitEthernet0/0/0/1.20
 ethernet ring g8032 TOWN-RING
  port0 interface GigabitEthernet0/0/0/0
  port1 interface GigabitEthernet0/0/0/1
  instance 1
   profile TOWN
   rpl port0 owner
   inclusion-list vlan-ids 10-100
   aps-channel
    port0 interface GigabitEthernet0/0/0/0.10
    port1 interface GigabitEthernet0/0/0/1.10
```

IOS XE uses the same words, but the APS channel names service instances (`port0 service instance 10`). A second instance can block another link for other VLANs, so that both directions of the ring carry traffic.

| Evidence | Cause |
| --- | --- |
| No fault, and the link A–D carries no customer traffic | Normal: the owner blocks it |
| A VLAN isn't protected | Missing from the inclusion list |
| After the repair, traffic stays on the long path for minutes | Normal: wait-to-restore |
| It stays there permanently | `non-revertive` |

<!-- section: oam-three-tools | objectives: 4.2.3 -->
## Ethernet OAM: three tools, three questions

| Tool | Standard | Scope | Question |
| --- | --- | --- | --- |
| **Link OAM** | IEEE 802.3ah | One physical link | Is this cable or fiber healthy? |
| **CFM** (connectivity fault management) | IEEE 802.1ag | One service, end to end | Is the customer's service connected, and where does it stop? |
| **Performance monitoring** | ITU-T Y.1731, on the CFM model | One service, end to end | What delay and what loss? |

**Link OAM** finds its neighbor, counts errors against thresholds, signals a fault in one direction, reads the neighbor's counters and can ask for a **remote loopback**. During a loopback, the link returns test traffic: don't start it on a link with customers. On IOS XR, a port is active by default, and `mode passive` waits for the other side:

```text
ethernet oam profile ACCESS
 link-monitor
 !
 mib-retrieval
!
interface GigabitEthernet0/0/0/5
 ethernet oam
  profile ACCESS
```

**Y.1731** adds delay measurement (DMM and its reply DMR), loss measurement on real frames (LMM) or on test frames (SLM), and the **alarm indication signal** (AIS), which stops higher levels from raising an alarm for a fault known below.

> **Exam trap.** Link OAM never crosses a switch. A service through five nodes can be broken while every Link OAM session is healthy.

<!-- section: cfm-domains | objectives: 4.2.3 -->
## CFM: domains, levels and maintenance points

The customer, the provider and the operator each want to test their own part. CFM gives each one a **maintenance domain** with a level from 0 to 7. The wider domain has the higher level: for example customer 7, provider 4, operator 1. Domains can be nested or touch, never overlap.

| Point | Place | Role |
| --- | --- | --- |
| **MEP** (end point) | Edge of the domain | Sends and checks messages, starts tests, stops the frames of its level and below |
| **Down MEP** | On the port, looks toward the wire | Tests a link or what is outside the bridge |
| **Up MEP** | On the port, looks toward the bridge | Tests the service across the node |
| **MIP** (intermediate point) | Inside the domain | Answers tests, starts none |

| Message | Works like | Tells you |
| --- | --- | --- |
| **Continuity check** (CCM) | A periodic multicast hello, without a reply | A distant MEP has disappeared, or a wrong one is there |
| **Loopback** | Ping | One maintenance point is reachable |
| **Linktrace** | Traceroute | How far the path goes |

A MEP is declared lost after three missing messages in general. With one message every 100 ms, it takes 3 × 100 = 300 ms; with one every 10 s, 30 s. For this reason, a ring that must react fast uses the short interval.

<!-- section: cfm-configuration | objectives: 4.2.3 -->
## Configuring and reading CFM

Node A (IOS XR) watches its link to B with a down MEP:

```text
ethernet cfm
 domain RING-LINK level 1
  service A-TO-B down-meps
   continuity-check interval 100ms
   mep crosscheck
    mep-id 2
!
interface GigabitEthernet0/0/0/1.5 l2transport
 encapsulation dot1q 5
 ethernet cfm
  mep domain RING-LINK service A-TO-B mep-id 1
```

`mep-id 1` is the local point. The **cross-check** list names the distant one: without it, a MEP that never appeared raises no alarm. The domain level, the service and the interval must be the same on B. With **EFD** (Ethernet fault detection), CFM also puts the line protocol of the interface down when it finds a fault. EFD works with down MEPs only.

```text
RP/0/RP0/CPU0:A# show ethernet cfm peer meps
Domain RING-LINK (level 1), Service A-TO-B
Down MEP on GigabitEthernet0/0/0/1.5 MEP-ID 1
St    ID MAC Address    Port    Up/Downtime   CcmRcvd SeqErr   RDI Error
V      2 0011.2233.4402 Up      00:01:35          950      0     0   950
```

| `St` | Meaning | Look at |
| --- | --- | --- |
| `>` | OK | |
| `V` | Wrong level: the message has a **lower** level than this MEP | The domain level on both sides. B lets the messages of A pass and hears nothing |
| `I` | Wrong interval | `continuity-check interval` |
| `X` | Cross-connect: another service arrives here | VLAN or circuit joined to the wrong service |
| `M` | Missing: expected by the cross-check, never heard | The distant MEP or the path |
| `T` | Timed out: it was there and has stopped | The path |
| `R` | Remote defect: B doesn't hear A | The direction A to B |

> **Exam tip.** `R` proves that one direction works: you receive the message that says that the other one doesn't.

<!-- section: key-points -->
## Key points

- 802.1ad: S-tag outside with `0x88A8`, C-tag inside; still 12 bits. C-UNI chooses by C-VLAN, S-UNI takes the whole port.
- 802.1ah: MAC-in-MAC, 24-bit I-SID; the core doesn't learn customer addresses. A principle only.
- G.8032: the owner blocks the ring protection link, and opens it on signal fail. Wait-to-restore: 5 minutes by default.
- Link OAM: one link. CFM: one service. Y.1731: delay and loss.
- Wider CFM domain, higher level. Continuity check detects, loopback verifies, linktrace locates.
