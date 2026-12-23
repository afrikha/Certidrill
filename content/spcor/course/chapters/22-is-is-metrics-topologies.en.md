The network of chapter 21 works, but the traffic doesn't use the links that the operator paid for: a 1 Gbps link carries more than two 100 Gbps links. Then the operator turns on IPv6 on some links, and a few IPv6 packets disappear while IPv4 works. The first problem comes from the metrics, the second from the topology mode. This chapter explains both.

<!-- section: metric-basics | objectives: 2.1.4 -->
## The metric: 10 for everyone

IS-IS gives each active interface a metric of **10**, whatever its speed. OSPF derives its cost from the bandwidth; IS-IS doesn't. Without your own values, the shortest path is simply the one with the fewest links.

```text
        100G          100G
 R1 ----------- R2 ----------- R4
   \                           /
    `-------- 1G direct ------'
```

| Path from R1 to R4 | Default metrics | With 10 for 100G and 1000 for 1G |
| --- | --- | --- |
| R1, R2, R4 | 10 + 10 = 20 | 10 + 10 = **20** |
| R1, R4 directly | **10** | 1000 |

By default, all the traffic uses the 1 Gbps link. With a metric plan, that link becomes a backup.

Five rules complete the calculation:

- The cost of a path is the sum of the metrics of the **outgoing** interfaces, from the source to the destination.
- Each router advertises the metric of its own side. If the two ends differ, the two directions can take different paths.
- Two paths with the same total are used together (equal-cost multipath).
- An interface has a metric for each level and for each address family. The same link can cost 10 in level 1 and 100 in level 2.
- On IOS XE, a **passive** interface has a metric of 0: its prefix adds nothing to the path.

> **Exam trap.** "The path has more bandwidth, so IS-IS prefers it" is an OSPF reflex. If the exhibit shows no `metric` line, count the links.

<!-- section: metric-configuration | objectives: 2.1.4 -->
## Configuring the metric

On IOS XR, the metric is in the address family of the interface. A value in the address family of the **instance** becomes the default for all interfaces, and the interface wins if both exist:

```text
router isis CORE
 address-family ipv4 unicast
  metric-style wide
  metric 100
 !
 interface GigabitEthernet0/0/0/3
  point-to-point
  address-family ipv4 unicast
   metric 1000 level 2
  !
 !
 interface HundredGigE0/0/0/0
  point-to-point
  address-family ipv4 unicast
   metric 10
  !
 !
!
```

On IOS XE, the same intention:

```text
R4(config)# router isis CORE
R4(config-router)# metric-style wide
R4(config-router)# metric 100
R4(config-router)# exit
R4(config)# interface GigabitEthernet0/0/3
R4(config-if)# isis metric 1000 level-2
```

| Need | IOS XR | IOS XE |
| --- | --- | --- |
| Default for all interfaces | `metric 100` in the address family of the instance | `metric 100` in `router isis` |
| One interface | `metric 1000` in its address family | `isis metric 1000` |
| One level only | `level 2` at the end | `level-2` at the end |
| IPv6 alone (multitopology) | `metric` under `address-family ipv6 unicast` | `isis ipv6 metric 1000` |

A high default is a good protection. A new link on which someone forgets the metric gets 100, not 10, and doesn't attract the traffic of the core.

<!-- section: narrow-wide | objectives: 2.1.4 -->
## Narrow and wide

IS-IS has two forms of metric. They differ in the space for the number and in the TLVs that carry it.

| | Narrow | Wide |
| --- | --- | --- |
| Origin | RFC 1195 | RFC 5305 |
| Interface metric | 1 to **63** (6 bits) | 1 to **16777214** (24 bits) |
| Neighbors carried in | TLV 2 | TLV 22 |
| IPv4 prefixes carried in | TLV 128 and 130 | TLV 135 |
| Extra information (sub-TLVs) | No | Yes: bandwidth, segment identifiers |
| Traffic engineering, segment routing | No | **Required** |

With 63 values, a plan can't separate 1G, 10G, 100G and 400G well. That is the first reason for wide metrics. The second is the table's last line: the information of chapters 33 and 34 travels in the sub-TLVs of the wide form.

For IPv4, IOS XR and IOS XE generate the **narrow** form until you configure the other:

| Command on IOS XR | Generates | Accepts |
| --- | --- | --- |
| None, or `metric-style narrow` | Narrow | Narrow |
| `metric-style wide` | Wide | Wide |
| `metric-style transition` | Both | Both |
| `metric-style wide transition` | Wide | Both |

IPv6 prefixes always have a wide metric: their TLV was defined with 32 bits.

**The silent fault.** R1 is wide and R2 is narrow. The hellos don't carry the metric style, so the adjacency is `Up` and the LSPs arrive. But each router ignores the TLVs that it doesn't accept, and neither calculates a path through the other.

```text
RP/0/RP0/CPU0:R1# show isis neighbors
IS-IS CORE neighbors:
System Id      Interface        SNPA           State Holdtime Type IETF-NSF
R2             Hu0/0/0/0        *PtoP*         Up    25       L2   Capable
```

| Checked on R1 | Result |
| --- | --- |
| LSP of R2 in the database | Present |
| R2 in `show isis topology` | No metric and no next hop |
| Prefixes of R2 in the routing table | Absent |

The adjacency and the database are healthy; the calculation isn't. The repair is a common style.

**Migration without an interruption**, one router at a time in each step:

1. Every router goes to `transition`: it sends and accepts both forms.
2. When all of them are there, every router goes to `wide`.

> **Exam trap.** During the migration, keep the metrics at 63 or less. The narrow form can't carry more, so the two forms would describe two different networks.

<!-- section: maximum-metric | objectives: 2.1.4 -->
## Taking a link or a router out of the paths

| Goal | Tool | Effect |
| --- | --- | --- |
| Avoid a link if another path exists | A high metric, for example 16777214 | The link stays usable as a last resort |
| Exclude a link from the calculation | `metric maximum` (IOS XR, wide style) | The link is never used by the normal paths |
| Avoid a router for transit | Overload bit (chapter 21) | Its own prefixes stay reachable |

The largest value of the field, 16777215, has a special meaning in RFC 5305: the link must be **left out** of the normal shortest path calculation. It can still be advertised for traffic engineering. Before work on a link, a high metric on **both** ends moves the traffic away in the two directions, without breaking the adjacency.

With one topology per family (next section), the overload bit belongs to one topology: a router can refuse the IPv4 transit traffic and still carry the IPv6 one.

> **Exam trap.** The overload bit acts on a router, a metric acts on a link. To empty one of the four links of a core router, don't use the overload bit.

<!-- section: two-modes | objectives: 2.1.3 -->
## IPv6: one topology or two

One IS-IS instance carries both families. The question is how many **maps** it draws.

| | Single topology | Multitopology (RFC 5120) |
| --- | --- | --- |
| Calculations (SPF) | One per level, for IPv4 and IPv6 | One per level **and per topology** |
| Metric of a link | The same for both families | One for each family |
| Links | Every IS-IS interface must carry the **same families** | A link may carry IPv4 only or IPv6 only |
| IPv6 neighbors and prefixes | TLV 22, TLV 236 | TLV 222, TLV 237, with topology number **2** |
| Choose it when | IPv4 and IPv6 are everywhere, on all routers | IPv6 arrives step by step, or needs its own paths |

Topology number 0 is the standard one, which carries IPv4. In a hello, a router announces the topologies of the interface. A router that announces none is taken for a member of topology 0 only.

An example shows the difference. All the metrics are 10, and the link between R1 and R3 carries IPv4 only:

```text
 R1 ---- IPv4 only ---- R3
   \                    /
    `------- R2 -------'      R1-R2 and R2-R3: IPv4 and IPv6
```

| From R1 to R3 | IPv4 | IPv6 |
| --- | --- | --- |
| Multitopology | Direct, 10 | Through R2, 10 + 10 = 20 |
| One map for both | Direct, 10 | Direct too: there is no IPv6 on this link, so IPv6 is **lost** |

The second line is the reason for the rule "same families on every interface". IOS XE enforces it: with a single topology, it checks the hellos and refuses a neighbor whose families differ. Then the adjacency fails, and IPv4 with it. While you add IPv6 router by router, `no adjacency-check`, in the IPv6 address family, stops this check. Remove it when all the routers have IPv6.

<!-- section: topology-configuration | objectives: 2.1.3 -->
## Configuring the topology mode

On IOS XR, IPv6 uses **multitopology by default**. You write a command only for the other choice:

```text
router isis CORE
 address-family ipv6 unicast
  single-topology
```

`single-topology` belongs to the IPv6 address family and is refused under IPv4. With it, IPv6 follows the calculation of IPv4: give IPv4 wide metrics, and don't expect a separate IPv6 metric.

On IOS XE, multitopology is the command that you add, together with wide metrics:

```text
R4(config)# ipv6 unicast-routing
R4(config)# router isis CORE
R4(config-router)# metric-style wide
R4(config-router)# address-family ipv6
R4(config-router-af)# multi-topology
R4(config-router-af)# exit-address-family
R4(config-router)# exit
R4(config)# interface GigabitEthernet0/0/3
R4(config-if)# ipv6 router isis CORE
R4(config-if)# isis ipv6 metric 20
```

All the routers of an area, or of the level 2 backbone, must use the same mode. The classic fault comes from the two systems together:

| IOS XR side | IOS XE side | IPv4 | IPv6 |
| --- | --- | --- | --- |
| IPv6 family, nothing else | `multi-topology` | Works | Works |
| IPv6 family, nothing else | IPv6 without `multi-topology` | Works | **Fails**: topology 2 on one side, topology 0 on the other |
| `single-topology` | IPv6 without `multi-topology` | Works | Works, if every link carries both |

To change a network in service on IOS XE, `multi-topology transition` sends both forms while the routers still calculate a single topology. When every router has it, remove the word `transition`.

> **Exam tip.** IPv4 works, IPv6 doesn't, and the neighbor is `Up`: compare the topology mode before the addresses. IPv4 fails too: look at the adjacency.

<!-- section: verification | objectives: 2.1.3, 2.1.4 -->
## Checking metrics and topologies

| Question | Command |
| --- | --- |
| Which metric does this interface have? | `show isis interface` on IOS XR, line `Metric (L1/L2)` |
| Which path and which total to each router? | `show isis topology` on IOS XR |
| Which TLVs does a router send? | `show isis database verbose` on both systems |

In the detailed database of IOS XR, `IS-Extended` and `IP-Extended` announce the wide form; `IS` and `IP` alone, the narrow one. The `MT:` lines name the topologies in which the router takes part. Read the LSP of the router that you suspect: it says what this router really advertises, not what its configuration should do.

<!-- section: key-points -->
## Key points

- The default metric is 10 at any speed: without a plan, IS-IS counts links.
- The cost adds the outgoing interfaces; the two directions are independent.
- Narrow: 63 at most. Wide: up to 16777214, and required for traffic engineering and segment routing.
- Wide against narrow: neighbors up, no path. Migrate through `transition`.
- `metric maximum` excludes a link; the overload bit excludes a router from transit.
- Single topology: one calculation, the same families on every link.
- Multitopology: one calculation per family, separate metrics, IPv6 on a part of the links.
- IOS XR uses multitopology for IPv6 by default; on IOS XE, you configure it.
