The provider adds television to its offer. One channel, one million homes: with ordinary unicast, the source would send a million copies. With **multicast**, it sends one, and the routers copy it only where the paths separate. Two questions remain. Who wants the channel on this subnet? IGMP answers for IPv4 and MLD for IPv6: this is the subject of this chapter. How does the channel travel from router to router? PIM answers in chapter 47.

<!-- section: multicast-words | objectives: 4.4.2 -->
## The words of multicast

```text
 source S ---- R1 ---- (core, PIM) ---- R3 ---- switch ---- set-top boxes
 198.51.100.10                          IGMP or MLD on this link
```

- A **source** sends packets to a **group** address. It doesn't know the receivers.
- A **receiver** asks its router for the group. The router that serves the receivers is the **last-hop router** (R3).
- The path from the source to the receivers is a **tree**, written (S,G) for one source and one group, or (\*,G) for all the sources of a group.
- **RPF** (reverse path forwarding): a router accepts a multicast packet only on the interface that leads back to the source, or to the root of the tree. This check prevents loops.

| | Any-source multicast (ASM) | Source-specific multicast (SSM) |
| --- | --- | --- |
| The receiver asks for | A group: (\*,G) | A source and a group: (S,G) |
| Who finds the source | The network | The application: a program guide, for example |
| IGMP and MLD versions | Any | **IGMPv3** or **MLDv2** |

| Addresses | Use |
| --- | --- |
| 224.0.0.0/24, `ff02::/16` | One link only, never forwarded by a router |
| 232.0.0.0/8, `ff3x::/32` | SSM |
| 239.0.0.0/8 | Private use inside an organization |

<!-- section: igmp-versions | objectives: 4.4.2 -->
## Three versions of IGMP

IGMP runs between hosts and routers of one link, with a TTL of 1. It is never routed. The router that asks the questions is the **querier**.

| | IGMPv1 | IGMPv2 | IGMPv3 |
| --- | --- | --- | --- |
| Join | Report to the group address | Report to the group address | Report to 224.0.0.22 |
| Leave | No message: the host becomes silent | **Leave** message to 224.0.0.2 | Report that changes the filter |
| Query for one group | No | Yes | Yes, and for one group and source |
| Querier election | Not in the protocol | Lowest IP address | Lowest IP address |
| Choice of sources | No | No | **Yes** |

All versions use the **general query**, sent regularly to 224.0.0.1: "who listens to what?"

**The life of a request in IGMPv2:**

1. A set-top box joins 239.1.1.1: it sends a report at once, without waiting for a query.
2. R3 records the group on the interface and asks PIM for the channel.
3. At each general query, one box answers for the group. In versions 1 and 2, a host that hears the same report from another host stays silent.
4. A box leaves: it sends a leave message. Perhaps another one still listens, so R3 asks a **group-specific query**.
5. Without an answer, R3 stops the channel on this link.

With the values of the standard, step 4 uses two queries at an interval of one second, so the channel stops after about two seconds. In IGMPv1, nothing announces the departure, and the channel continues until the membership expires. With the IGMPv2 default values, this is 2 × 125 s + 10 s = 260 s.

> **Exam trap.** The router knows that **at least one** receiver exists on the link, not how many. "Last reporter" in an output is one host, not the list of receivers.

<!-- section: querier-and-dr | objectives: 4.4.2 -->
## Querier and designated router

R3 (10.3.0.3) and R4 (10.3.0.4) serve the same subnet. Two elections take place:

| | IGMP querier | PIM designated router (DR) |
| --- | --- | --- |
| Protocol | IGMP, version 2 or later | PIM |
| Winner | **Lowest** IP address: R3 | Highest priority, then **highest** address: R4 |
| Work | Asks the hosts | Joins the tree for the hosts |

Both routers hear the reports. If the queries of R3 stop, R4 becomes the querier after a delay. IGMPv1 has no election of its own.

> **Exam trap.** A router that isn't the querier isn't at fault. Look for the router named in `show igmp interface`, then ask whether it should be there. An unknown device with a lower address, and an older IGMP version, can take the role and change what the hosts send.

<!-- section: igmpv3-filters | objectives: 4.4.2 -->
## IGMPv3: choosing the sources

An IGMPv3 report contains a group, a mode and a list of sources:

| Wish of the host | Mode | List |
| --- | --- | --- |
| Only the source 198.51.100.10 | INCLUDE | 198.51.100.10 |
| Every source | EXCLUDE | empty |
| Every source except 198.51.100.66 | EXCLUDE | 198.51.100.66 |
| Leave the group | INCLUDE | empty |

The router satisfies everyone on the link. If one host includes a source and another excludes it, the source is still forwarded on the link.

**Mixing versions.** Compatibility works downward, and has a price:

| Situation | Effect |
| --- | --- |
| One IGMPv2 host, IGMPv3 router | The router treats **this group** as version 2: all the sources, no filter |
| IGMPv2 querier, IGMPv3 hosts | The hosts use version 2 for all groups |
| IGMPv1 router, IGMPv2 host | The router doesn't understand the version 2 reports; the host must return to version 1 |
| One IGMPv1 host, IGMPv2 router | The router ignores the leave messages of **this group** until the old membership expires |
| IGMPv2 report for a group of 232.0.0.0/8 | No source is named, so SSM can't serve it |

For the last case, IOS XR discards the report by default. The remedies are IGMPv3 on the box, or **SSM mapping** on the last-hop router, which adds the source in place of the host:

```text
ipv4 access-list OLD-BOXES
 10 permit ipv4 any 232.1.1.0 0.0.0.255
!
router igmp
 ssm map static 198.51.100.10 OLD-BOXES
```

An IGMPv2 report for 232.1.1.5 now counts as a request for the pair (198.51.100.10, 232.1.1.5). Only the last-hop router needs this: the routers behind it see an ordinary (S,G) request.

**A worked example.** Three boxes on one link ask for 239.1.1.1 with IGMPv3. Box A includes 198.51.100.10. Box B excludes 198.51.100.10 and 198.51.100.66. Box C has left. R3 must forward 198.51.100.10, because A wants it, and every other source except 198.51.100.66, because B accepts them. Only 198.51.100.66 is wanted by nobody.

<!-- section: mld-versions | objectives: 4.4.2 -->
## MLD: the same work for IPv6

MLD (Multicast Listener Discovery) isn't a separate IP protocol, unlike IGMP. Its messages are **ICMPv6** messages, with a hop limit of 1 and a **link-local** source address.

| | MLDv1 (RFC 2710) | MLDv2 (RFC 9777) |
| --- | --- | --- |
| Equivalent | IGMPv2 | IGMPv3 |
| Query | ICMPv6 type 130, to `ff02::1` | Same type |
| Report | Type 131, to the group address | Type 143, to `ff02::16` |
| Leave | **Done**, type 132, to `ff02::2` | Report that changes the filter |
| Choice of sources, SSM | No | Yes |
| Querier | Lowest IPv6 link-local address | Same |

> **Exam trap.** The version numbers are shifted by one: SSM needs IGMPv**3** in IPv4 and MLDv**2** in IPv6.

Two access list errors follow from this table. A list that blocks ICMPv6 blocks MLD too: unicast can work and multicast not. And a list that permits only the global prefix of the subnet as source refuses the reports, which come from `fe80::` addresses.

<!-- section: configuration | objectives: 4.4.2 -->
## Configuring the last-hop router

On IOS XR, multicast is off by default. `multicast-routing` starts it, and IGMP, MLD and PIM follow on the enabled interfaces:

```text
multicast-routing
 address-family ipv4
  interface all enable
 !
 address-family ipv6
  interface all enable
!
router igmp
 interface GigabitEthernet0/0/0/5
  version 3
  access-group TV-GROUPS
!
router mld
 interface GigabitEthernet0/0/0/5
  version 2
```

`access-group` names an IPv4 access list with the groups that the hosts may join. Other settings of an IOS XR interface:

| Command | Default | Use |
| --- | --- | --- |
| `maximum groups-per-interface` | 20,000 | Limits the groups. The router's own groups, such as 224.0.0.22, count too |
| `robustness-count` | 2 | Raise it on a link that loses packets: the membership survives more lost reports |
| `query-max-response-time` | 10 s | Time in which the hosts spread their answers |
| `query-timeout` | Twice the query interval | Silence after which another router becomes the querier |

On IOS XE, the commands are on the interface:

```text
ip multicast-routing distributed
ipv6 multicast-routing
!
interface GigabitEthernet0/0/5
 ip pim sparse-mode
 ip igmp version 3
 ip igmp access-group TV-GROUPS
```

On IOS XE, `ip igmp access-group` also accepts an extended list. With IGMPv3, this list filters by source **and** group.

| Point | IOS XR | IOS XE |
| --- | --- | --- |
| IGMP starts with | `multicast-routing` and an enabled interface | PIM on the interface |
| Default IGMP version | **3** | **2** |
| MLD starts with | `multicast-routing`, IPv6 family | `ipv6 multicast-routing` |
| Forward a group without a receiver | `static-group` | `ip igmp static-group`, `ipv6 mld static-group` |
| The router itself becomes a receiver | `join-group` | `ip igmp join-group`, `ipv6 mld join-group` |

`static-group` keeps a popular channel ready on a link. `join-group` also sends the packets to the router's own processor: keep it for tests.

> **Exam trap.** The same service migrated from IOS XR to IOS XE can lose SSM without an error message: nobody typed `ip igmp version 3`, because IOS XR didn't need it.

<!-- section: verification | objectives: 4.4.2 -->
## Reading the evidence

```text
RP/0/RP0/CPU0:R3# show igmp groups
IGMP Connected Group Membership
Group Address   Interface                     Uptime    Expires   Last Reporter
224.0.0.22      GigabitEthernet0/0/0/5        3w6d      never     10.3.0.3
239.1.1.1       GigabitEthernet0/0/0/5        00:12:40  00:01:52  10.3.0.57
```

239.1.1.1 has a receiver, and the last report came from 10.3.0.57. The group 224.0.0.22 is the router itself, which listens to IGMPv3 reports.

```text
RP/0/RP0/CPU0:R3# show igmp interface GigabitEthernet0/0/0/5
GigabitEthernet0/0/0/5 is up, line protocol is up
  Internet address is 10.3.0.3/24
  IGMP is enabled on interface
  Current IGMP version is 3
  IGMP query interval is 60 seconds
  IGMP querying router is 10.3.0.3 (this system)
```

On IOS XE, the commands are `show ip igmp groups` and `show ip igmp interface`. For IPv6: `show mld groups` on IOS XR, `show ipv6 mld groups` on IOS XE.

| Evidence | Conclusion |
| --- | --- |
| The group is listed on the right interface, no picture | The receiver side works. Look at PIM and RPF (chapter 47) |
| The group is absent, others are present | The box doesn't ask for it, or the access list refuses it |
| No group from any host | VLAN, link or access list between the hosts and the router |
| ASM groups work, no group of 232.0.0.0/8 | IGMPv2 somewhere: host, querier or interface |
| The querying router is a stranger | A device with a lower address on the subnet |

> **Exam tip.** Start at the receiver. If the last-hop router doesn't know the group, no change in the core can bring the picture.

<!-- section: key-points -->
## Key points

- IGMP and MLD work on one link, between hosts and routers; PIM works between routers.
- IGMPv1: no leave. IGMPv2: leave, group-specific query, querier election. IGMPv3: choice of sources.
- Querier: lowest address. PIM DR: highest priority, then highest address.
- MLDv1 = IGMPv2, MLDv2 = IGMPv3; MLD is ICMPv6 with link-local sources.
- SSM needs IGMPv3 or MLDv2. One IGMPv2 host removes the filter for its group.
- Default IGMP version: 3 on IOS XR, 2 on IOS XE.
- `static-group` forwards; `join-group` makes the router a receiver.
