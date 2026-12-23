A provider with an MPLS core can carry multicast in label switched paths (LSPs) that branch, and stop running PIM on its core routers. The first half of this chapter explains these point-to-multipoint (P2MP) trees. The second half is troubleshooting: one domain first, then several. The case is AS 64496: the source 198.51.100.10 is behind R1 (10.0.0.1), the receivers are behind R4 (10.0.0.4) and R6 (10.0.0.6), and R5 is a core router without BGP.

<!-- section: p2mp-trees | objectives: 2.2.5 -->
## Trees made of labels: mLDP and P2MP RSVP-TE

An ordinary LSP has one exit. A **P2MP LSP** has one root and several leaves; the core router where the tree branches copies the packet and gives each copy its own label. Two protocols build it:

| | mLDP (RFC 6388) | P2MP RSVP-TE (RFC 4875) |
| --- | --- | --- |
| Who starts | The **leaf**, toward the root | The **root** (head end), toward each leaf |
| Path | The IGP's best path to the root | Dynamic or explicit path for each destination |
| Bandwidth reservation | No | Yes |
| New receiver router | It joins alone; the root needs no change | The head end needs one more destination |
| Tree types | P2MP and MP2MP | P2MP |
| Runs on | The LDP sessions already present | TE tunnels |

**How mLDP builds the tree.** R4 wants to join. It looks for its best next hop toward the root and sends it a **label mapping**, which contains:

- the address of the **root**;
- an **opaque value**, which identifies the tree at the root. The core routers carry it without reading it;
- the label that R4 expects on the packets.

R5 receives the mapping, allocates its own label, and does the same toward the root. If R6 joins the same tree through R5, R5 only adds a branch. Root address and opaque value together identify the tree.

An **MP2MP** LSP adds the other direction: every leaf can send to all the others. It still has one root.

> **Exam trap.** In mLDP the setup goes from the leaves to the root, the traffic from the root to the leaves. RSVP-TE signals from the head end. "The receivers change often, no reservation" → mLDP. "Reserved bandwidth, chosen path, few fixed destinations" → P2MP RSVP-TE.

The P2MP and MP2MP capabilities are announced when the LDP session starts. If a neighbor doesn't announce them, the router doesn't send it the mapping.

<!-- section: inband-signaling | objectives: 2.2.5 -->
## Connecting PIM to the label tree

The label tree knows nothing about groups. Something must associate a stream with a tree:

| Method | How | Example on IOS XR |
| --- | --- | --- |
| **In-band signaling** (RFC 6826) | The source and group are written in the opaque value: one tree for each stream | `set core-tree mldp-inband` |
| **Out-of-band**, multicast VPN | BGP or PIM announces which customer stream uses which tree | `set core-tree mldp-partitioned-p2mp`, with BGP |
| **Static** | The operator places groups in a P2MP TE tunnel | `static-group` on the tunnel |

In-band signaling step by step: R4 receives an IGMPv3 report for (198.51.100.10, 232.1.1.1). It finds the route to the source, a BGP route with next hop 10.0.0.1. It takes this next hop as the **root**, writes the pair in the opaque value and starts the mLDP tree. R1 reads the opaque value, and adds the tree to the outgoing list of its (S,G) entry. R5 sees only labels.

On R1 and R4 (IOS XR):

```text
route-policy CORE-TREE
  set core-tree mldp-inband
end-policy
!
router pim
 address-family ipv4
  rpf topology route-policy CORE-TREE
!
multicast-routing
 address-family ipv4
  mdt source Loopback0
  mdt mldp in-band-signaling ipv4
  interface all enable
!
mpls ldp
 mldp
  address-family ipv4
```

R5 needs only the `mpls ldp` part: no PIM, no `multicast-routing`. On IOS XE edge routers, the command is `ip multicast mpls mldp`, with `ip pim ssm default` and `ip pim mpls source Loopback0`; there, in-band signaling carries SSM only.

> **Exam trap.** The root must be an address that the core can reach. If the source's route keeps an external next hop, R1 doesn't own the root address: even if the IGP announces it, the tree stops at R1, which doesn't read the opaque value. Set next-hop-self on R1.

<!-- section: p2mp-te-and-checks | objectives: 2.2.5 -->
## A P2MP TE tunnel, and how to check a label tree

The head end of a static P2MP TE tunnel lists its leaves (IOS XR):

```text
interface tunnel-mte1
 ipv4 unnumbered Loopback0
 destination 10.0.0.4
  path-option 1 dynamic
 !
 destination 10.0.0.6
  path-option 1 explicit name TO-R6
!
router igmp
 interface tunnel-mte1
  static-group 232.1.1.1 198.51.100.10
```

The leaf has no PIM neighbor toward the source, so its RPF check needs help: `core-tree-protocol rsvp-te`, and a `static-rpf` entry whose next hop is the head end through MPLS.

For mLDP, first check that the neighbor can do it:

```text
RP/0/RP0/CPU0:R4# show mpls mldp neighbors
mLDP neighbor database
MLDP peer ID : 10.0.0.5:0, uptime 07:47:59 Up,
  Capabilities : GR, Typed Wildcard FEC, P2MP, MP2MP
  Upstream count : 1
  Branch count : 0
```

Then follow the tree from the leaf to the root with `show mpls mldp database`:

| Field | Question that it answers |
| --- | --- |
| `FEC Root` | Is it the router of the source? If not, the BGP next hop is wrong |
| `Upstream neighbor(s)` | Is there one, marked active? If not, there is no LDP neighbor with mLDP on the path to the root |
| `Local Label (D)` | The label that this router gave to its upstream |
| `Downstream client(s)` | Who receives the copies: an LDP neighbor or a local interface |

> **Exam trap.** Unicast works across a core router where `mldp` is missing: LDP is up and labels exist. Only the multicast tree stops there. Look at the **capabilities**, not at the state of the session.

<!-- section: single-domain-method | objectives: 2.4.1 -->
## One domain: follow the tree from the receiver

Go from the receiver toward the root, and stop at the first wrong or missing state.

| Step | Question | IOS XR | IOS XE |
| --- | --- | --- | --- |
| 1 | Did the host ask? | `show igmp groups` | `show ip igmp groups` |
| 2 | PIM on every link of the path? | `show pim neighbor` | `show ip pim neighbor` |
| 3 | Same RP for the group on all routers? | `show pim group-map` | `show ip pim rp mapping` |
| 4 | State, incoming and outgoing interfaces? | `show pim topology` | `show ip mroute` |
| 5 | Way back to the root? | `show pim rpf` | `show ip rpf` |
| 6 | Do packets pass or fail? | `show mfib route` | `show ip mroute count` |

What is missing says where to look:

| Evidence on the last-hop router | Likely area |
| --- | --- |
| No (\*,G), no (S,G) | IGMP report, version, or an SSM group without a source (chapter 22) |
| (\*,G) present, never an (S,G) | Source or registers: the RP doesn't know the source, or the RP mapping differs |
| (S,G) present, counters at zero | The stream doesn't arrive: go one router toward the source |
| (S,G) present, RPF failures increase | The stream arrives on the wrong interface |
| Empty outgoing list | No receiver, or a prune; first check the interfaces of (\*,G) |

> **Exam tip.** Count the victims first. One host: IGMP or its LAN. All hosts of one router: its RP mapping, PIM or RPF. Everybody: the source, the registers or the RP.

<!-- section: rpf-failures | objectives: 2.4.1 -->
## RPF failures: the packet arrives by the wrong door

R4 runs IOS XE here. Its receivers have no picture:

```text
R4# show ip mroute 239.1.1.1 count
Group: 239.1.1.1, Source count: 1, Packets forwarded: 0, Packets received: 471
  Source: 198.51.100.10/32, Forwarding: 0/0/0/0, Other: 471/471/0
R4# show ip rpf 198.51.100.10
  RPF interface: GigabitEthernet0/0/2
  RPF neighbor: ? (0.0.0.0)
  RPF type: unicast (static)
```

The three numbers after `Other` are total, **RPF failed** and other drops. All 471 packets failed the check. The second command gives the cause: a **static route** sends the lookup to GigabitEthernet0/0/2, where no PIM neighbor exists. The stream arrives elsewhere.

Remove the static route, or, if unicast needs it, correct only the RPF:

```text
R4(config)# ip mroute 198.51.100.10 255.255.255.255 10.1.34.3
```

On IOS XR, the same correction is under `multicast-routing`:

```text
multicast-routing
 address-family ipv4
  static-rpf 198.51.100.10 32 GigabitEthernet0/0/0/1 10.1.34.3
```

Other causes give the same evidence:

- **PIM missing on the best unicast link.** Unicast is perfect, but the RPF interface has no PIM neighbor. Enable PIM on this link.
- **Equal-cost paths.** By default only one is used for RPF. On IOS XE, it is the one whose PIM neighbor has the highest address. A second link without traffic isn't a fault.

<!-- section: rp-and-source-faults | objectives: 2.4.1 -->
## Faults of the RP and of the source

| Symptom | Evidence | Cause and correction |
| --- | --- | --- |
| Receivers of one router only have nothing | Its RP differs in the mapping table | Static RP with `override`, or Auto-RP and BSR messages that don't reach it: correct the origin |
| `%PIM-6-INVALID_RP_JOIN` on a router (IOS XE) | The join names an RP that this router isn't | Wrong RP on the neighbor, or a wrong `ip pim accept-rp` |
| One source never appears on the RP | No (S,G) on the RP, others work | `accept-register` refuses it on the RP, or its router can't reach the RP |
| No (S,G) on the source's own router | `show ip traffic`: bad hop count increases | The application sends with **TTL 1**: raise it |
| Stream lost after one hop | `threshold denied` in the debug | TTL threshold of the interface above the packet's TTL |
| Drops on IOS XR | `show mfib counter`: multicast disabled on the input interface | Enable the interface under `multicast-routing` |

> **Exam trap.** The TTL must pass every hop. A ping to the source proves nothing: it has its own TTL and doesn't use the RPF check.

<!-- section: multidomain-faults | objectives: 2.4.2 -->
## Several domains: SA, join, or RPF

Add three questions to the method, in this order, on the RP of the **receivers**:

| Question | If the answer is no | Look at |
| --- | --- | --- |
| 1. Is the MSDP session up? | TCP 639 filtered, wrong `connect-source`, different passwords | `show msdp peer` |
| 2. Is the source in the SA cache? | The SA isn't created, is filtered, or fails the peer-RPF check | `show msdp sa-cache`, `show msdp rpf` |
| 3. Does the (S,G) join leave toward the source? | No receiver on this RP, or no RPF route to the source | `show pim topology`, `show pim rpf` |

Case: R2 has the SA for (203.0.113.10, 233.252.0.1) with the flag `PI`, and receivers are waiting. Yet nothing arrives, and `show pim rpf` lists no route for the source. MSDP did its work. R2 (IOS XR) activated the BGP **multicast** family last night, so PIM now reads a separate table, and the source's prefix arrives only in the **unicast** family. The neighbor must announce it in both, with a policy for each (chapter 24).

Other frequent faults:

- **SA present on one peer, refused by the next.** The best path to the originating RP goes through another AS. On IOS XE, `ip msdp cache-rejected-sa` stores the refused messages.
- **Anycast RP: half of the receivers.** The MSDP session between the RPs is down, or both use the shared address as originator.
- **SA cache empty for 232.0.0.0/8.** Normal: SSM doesn't use MSDP. Check the IGMPv3 report and the RPF.
- **PIM not enabled on the border link.** The SA arrives by TCP, but the join can't leave.

> **Exam trap.** An SA in the cache with no traffic is not an MSDP fault. Continue with the join and the route to the source.

<!-- section: key-points -->
## Key points

- mLDP: leaf toward root, IGP path, no reservation. P2MP RSVP-TE: head end toward leaves, explicit paths, bandwidth.
- Root address and opaque value identify an mLDP tree. In-band signaling writes (S,G) in the opaque value.
- Core routers need mLDP, not PIM. A neighbor without the P2MP capability stops the tree while unicast works.
- One domain: IGMP, PIM neighbors, RP, state, RPF, counters, from the receiver toward the root.
- `Other: 471/471/0` means that all packets failed the RPF check. Static routes, missing PIM and a missing multicast route are the usual causes.
- Several domains: session, SA cache, join, RPF. An SA proves only that the source is known.
