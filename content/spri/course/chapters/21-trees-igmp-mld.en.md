A television channel sent to 10,000 homes must not leave the source 10,000 times. With multicast, the source sends one copy, and the routers duplicate it only where the paths separate. Three questions follow. Which routers take part (the domain)? By which path do the packets travel (the tree)? Who wants the channel on each subnet (IGMP or MLD)? This chapter answers them for topics 2.1.a, 2.2.a and 2.2.f. PIM, which builds the trees, is in chapter 22.

Situation used below: R3 (IOS XR) serves a set-top box subnet, 10.3.0.0/24, on Gi0/0/0/5. The sources are 10.1.0.10 and 10.1.0.20.

<!-- section: domains | objectives: 2.1.1 -->
## Multicast domains and their borders

A PIM-SM **domain** is a set of routers that work with the same rendezvous points, so they must all agree on the RP of each group. Each domain uses its own RPs and doesn't depend on those of its neighbors.

| Protocol | Where it runs | What it carries |
| --- | --- | --- |
| IGMP or MLD | Between the hosts and the routers of **one** link | "I want this group" |
| PIM | Between the routers of a domain, and at its borders | The branches of the trees |
| MSDP, MP-BGP | Between domains | Active sources; routes for the RPF check (chapter 24) |

The group address says how far a packet may go.

| Range | Scope | At the border |
| --- | --- | --- |
| 224.0.0.0/24 | One link | Never forwarded by a router |
| 232.0.0.0/8 | SSM | May cross domains, with no RP and no MSDP |
| 239.0.0.0/8 | Private to an organization | Must be stopped by configuration |
| `ff02::/16`, `ff05::/16`, `ff0e::/16` | IPv6: link, site, global | The fourth hexadecimal digit is the scope |

Nothing stops 239.0.0.0/8 automatically. On IOS XR, a **boundary** on the border interface does it:

```text
RP/0/RP0/CPU0:R3(config)# ipv4 access-list MCAST-BORDER
RP/0/RP0/CPU0:R3(config-ipv4-acl)# 10 deny ipv4 any 239.0.0.0 0.255.255.255
RP/0/RP0/CPU0:R3(config-ipv4-acl)# 20 permit ipv4 any 224.0.0.0 15.255.255.255
RP/0/RP0/CPU0:R3(config-ipv4-acl)# exit
RP/0/RP0/CPU0:R3(config)# multicast-routing
RP/0/RP0/CPU0:R3(config-mcast)# address-family ipv4
RP/0/RP0/CPU0:R3(config-mcast-default-ipv4)# interface GigabitEthernet0/0/0/2
RP/0/RP0/CPU0:R3(config-mcast-default-ipv4-if)# boundary MCAST-BORDER
RP/0/RP0/CPU0:R3(config-mcast-default-ipv4-if)# commit
```

Without line 20, the implicit deny would block every group.

<!-- section: trees | objectives: 2.1.1 -->
## Two trees, and what they cost

A distribution tree has a root and branches. The router keeps, for each entry, one incoming interface (toward the root) and a list of outgoing interfaces.

| | Source tree (S,G) | Shared tree (*,G) |
| --- | --- | --- |
| Root | The source | The rendezvous point |
| Other names | Shortest-path tree, SPT | RP tree, RPT |
| Path | The shortest, so the lowest delay | Through the RP, sometimes a detour |
| Entries | One for each source **and** group | One for each group |
| What the receiver side must know | The address of the source | Only the group and the RP |

**Count the entries.** A core router is on the path of 50 groups, with 20 sources in each. Source trees need 50 × 20 = 1,000 (S,G) entries. Shared trees need 50 (*,G) entries. An application with many senders prefers a shared tree. Television, with one source for each channel, loses nothing with source trees.

PIM-SM with ASM starts on the shared tree, then passes to source trees. SSM uses source trees only, BIDIR-PIM a single shared tree in both directions.

A source tree is built along the unicast path **from the receiver back to the source**. If the unicast paths are asymmetric, this is the path that counts, not the one from the source to the receiver.

> **Exam trap.** "Shared tree" doesn't mean that several receivers share a link: every tree does that. It means that several **sources** use the same tree.

<!-- section: address-mapping | objectives: 2.2.1 -->
## From the IP address to the MAC address

ARP can't help: a group has no single owner. The MAC address is calculated from the group.

**IPv4** (RFC 1112): `0100.5e`, then the last **23 bits** of the group. In practice:

1. Ignore the first octet.
2. In the second octet, remove 128 if it is 128 or more.
3. Convert the last three octets to hexadecimal.

| Group | Calculation | MAC address |
| --- | --- | --- |
| 239.1.1.1 | 1, 1, 1 | `0100.5e01.0101` |
| 239.129.1.1 | 129 − 128 = 1, 1, 1 | `0100.5e01.0101` |
| 232.10.2.3 | 10, 2, 3 | `0100.5e0a.0203` |
| 239.138.2.3 | 138 − 128 = 10, 2, 3 | `0100.5e0a.0203` |

A group has 28 free bits and 23 are copied. Five bits are lost, so 2^5 = **32 groups share each MAC address**. In reverse, `0100.5e0a.0203` can be x.10.2.3 or x.138.2.3, for each of the 16 values of x from 224 to 239.

**IPv6** (RFC 2464): `3333`, then the last **32 bits** of the group.

| Group | MAC address |
| --- | --- |
| `ff02::16` | `3333.0000.0016` |
| `ff3e::8000:1` | `3333.8000.0001` |

IPv6 has ambiguity too, since the group ID is 112 bits long. Give each group different last 32 bits.

**Why it matters.** A network card, or a switch that forwards by MAC address, can't separate two groups with the same MAC. The host then receives a stream that it never requested. The most harmful choice is a group such as 239.128.0.5: its MAC address, `0100.5e00.0005`, is also that of 224.0.0.5, used by OSPF. Avoid the groups x.0.0.y and x.128.0.y.

> **Exam trap.** The routers aren't confused: they route on the IP address. The overlap exists only on the LAN.

<!-- section: igmp-operations | objectives: 2.1.1, 2.2.6 -->
## IGMP: join, stay, leave

IGMP works on one link only, with a TTL of 1. The router doesn't count the viewers. It asks one question for each interface: is there still a listener?

| Step | IGMPv2 | IGMPv3 (RFC 9776) |
| --- | --- | --- |
| Join | Report sent to the group | Report sent to 224.0.0.22 |
| Stay | Answer to the general query (224.0.0.1) | Same; one report can list several groups |
| Leave | Leave message to 224.0.0.2 | A report that changes the filter |
| Check after a leave | Group-specific query | Group-specific, or group-and-source-specific query |
| Other hosts | Stay silent if they hear a report for the same group | No suppression: every host answers |

**The leave takes time.** The querier must ask whether someone else still listens. With the default values of the standard, it sends two queries one second apart, so the stream stops after about two seconds. Explicit tracking, an IGMPv3 option on IOS XR that is off by default, records each host and reduces this delay.

**One querier for each link**: the router with the lowest IP address. The others stay silent and take over if the queries stop. The PIM designated router is another role, with another election (chapter 22). For example, with R3 at 10.3.0.3 and R4 at 10.3.0.4 and equal DR priorities, R3 is the querier and R4 is the DR.

| Value | IOS XR | Standard |
| --- | --- | --- |
| Default IGMP version | 3 | |
| Query interval | 60 s | 125 s |
| Maximum response time | 10 s | 10 s |

<!-- section: igmpv3 | objectives: 2.2.6 -->
## IGMPv3: choosing the sources

IGMPv2 says "I want this group". IGMPv3 adds "from these sources" (INCLUDE) or "from all sources except these" (EXCLUDE). SSM depends on it.

| Record | Sent when | Example |
| --- | --- | --- |
| Current state | A query arrives | INCLUDE 10.1.0.10 |
| Filter mode change | The host passes from one mode to the other | An IGMPv3 join for any source: EXCLUDE, with an empty list |
| Source list change | The list changes, not the mode | ALLOW a new source, BLOCK an old one |

A leave is a change to INCLUDE with an **empty** list: "I want no source".

**The router merges the wishes** of all the hosts, because everyone on the link must be satisfied. Two set-top boxes listen to 239.1.1.1:

| Host | Request |
| --- | --- |
| A | INCLUDE 10.1.0.10 |
| B | EXCLUDE 10.1.0.10 and 10.1.0.20 |

One EXCLUDE is enough for the whole group to pass to EXCLUDE mode on the router. R3 stops only the sources that **nobody** wants. So 10.1.0.20 is blocked, 10.1.0.10 is forwarded for A, and every other source is forwarded for B.

**Old hosts change the result.** One IGMPv2 report for a group puts this group in version 2 mode on the router. A version 2 report means EXCLUDE with an empty list: all the sources. For this group, the router then ignores the BLOCK records of the IGMPv3 hosts, and the source list of a change to EXCLUDE. An IGMPv2 **querier** has a wider effect: every host on the link falls back to version 2.

> **Exam trap.** In the SSM range, an IGMPv2 report is ignored, because it names no source. The host shows no error; it simply gets no picture. The fix is IGMPv3 on the host, or SSM mapping on the router (chapter 22).

<!-- section: mld | objectives: 2.2.6 -->
## MLD: the same work for IPv6

| | IGMP | MLD |
| --- | --- | --- |
| Carried by | Its own IP protocol, number 2 | ICMPv6 (next header 58) |
| Any-source version | IGMPv2 | MLDv1 |
| Version with source filters, for SSM | IGMPv**3** | MLDv**2** (RFC 9777) |
| New report sent to | 224.0.0.22 | `ff02::16` |
| Leave in the old version | Leave | Done |
| Source address of a query | An address of the subnet | A **link-local** address, always |
| Querier | Lowest IPv4 address | Lowest link-local address |

MLDv2 uses four ICMPv6 types: 130 for queries, 143 for its reports, and 131 (report) and 132 (done) to understand MLDv1. This leads to a common fault. An IPv6 access list written for a user subnet permits neighbor discovery and forgets MLD: unicast works, multicast doesn't. Another list permits only the global prefix as the source, although MLD uses link-local addresses.

<!-- section: configure-verify | objectives: 2.1.1, 2.2.6 -->
## Turn it on and read the result

On IOS XR, multicast is off by default. The block `multicast-routing` enables it, and IGMP and PIM follow on the same interfaces:

```text
RP/0/RP0/CPU0:R3(config)# multicast-routing
RP/0/RP0/CPU0:R3(config-mcast)# address-family ipv4
RP/0/RP0/CPU0:R3(config-mcast-default-ipv4)# interface all enable
RP/0/RP0/CPU0:R3(config-mcast-default-ipv4)# exit
RP/0/RP0/CPU0:R3(config-mcast)# exit
RP/0/RP0/CPU0:R3(config)# router igmp
RP/0/RP0/CPU0:R3(config-igmp)# interface GigabitEthernet0/0/0/5
RP/0/RP0/CPU0:R3(config-igmp-default-if)# maximum groups-per-interface 200
RP/0/RP0/CPU0:R3(config-igmp-default-if)# commit
```

| Task | IOS XR | IOS XE |
| --- | --- | --- |
| Enable multicast | `multicast-routing`, then `interface all enable` | `ip multicast-routing distributed`, `ipv6 multicast-routing` |
| Enable IGMP on an interface | Comes with multicast routing | Comes with PIM: `ip pim sparse-mode` |
| IGMP version | 3 by default; `version` under `router igmp` | 2 by default: type `ip igmp version 3` for SSM |
| MLD | `router mld` | `ipv6 mld` commands on the interface |
| Force a stream onto a link | `static-group` | `ip igmp static-group` |

With `join-group`, the router itself becomes a receiver and its processor gets the packets. Use `static-group` for a service.

```text
RP/0/RP0/CPU0:R3# show igmp groups
IGMP Connected Group Membership
Group Address   Interface                     Uptime    Expires   Last Reporter
224.0.0.22      GigabitEthernet0/0/0/5        3w6d      never     10.3.0.3
239.1.1.1       GigabitEthernet0/0/0/5        00:12:40  00:01:52  10.3.0.57
```

| Evidence | Conclusion |
| --- | --- |
| The group is listed on the right interface | The receiver side works: look at the tree (chapters 22 and 25) |
| The group is absent, others are present | The host asks for another group, or the wrong version |
| Only 224.0.0.x groups | No report arrives: host, VLAN or access list |
| `show igmp interface` names an unexpected querying router | Another device with a lower address on the subnet |

`Last Reporter` is the last host that sent a report, not the list of the viewers.

<!-- section: key-points -->
## Key points

- A PIM-SM domain has its own RPs. 239.0.0.0/8 stays inside only if a boundary stops it.
- Source tree: (S,G), shortest path, more entries. Shared tree: (*,G), root at the RP, fewer entries.
- IPv4: `0100.5e` plus 23 bits, 32 groups for each MAC. IPv6: `3333` plus 32 bits.
- Lowest address = querier. This isn't the PIM DR election.
- IGMPv3 and MLDv2 filter sources and are required by SSM. One IGMPv2 host removes the filter for its group.
- MLD is part of ICMPv6 and uses link-local addresses. IOS XR uses IGMPv3 by default, IOS XE IGMPv2.
