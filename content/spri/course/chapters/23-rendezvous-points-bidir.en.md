Every router of a sparse-mode domain must associate the same group with the same rendezvous point (RP). If two routers disagree, the receiver joins one tree and the source registers on another. This chapter compares the ways to learn the RP, makes the RP redundant, then removes the source trees with BIDIR-PIM, the mode on which the phantom RP depends. The case is AS 64496, with R2 (10.0.0.2) and R3 (10.0.0.3) as possible RPs. Chapter 22 explained joins and registers.

<!-- section: rp-choices | objectives: 2.3.1 -->
## Four questions, three ways to learn the RP

| | Static | Auto-RP | BSR |
| --- | --- | --- | --- |
| Origin | Configuration on every router | Cisco, no RFC | PIMv2 standard, RFC 5059 |
| Who announces | Nobody | Candidate RPs, to 224.0.1.39 | Candidate RPs, by unicast to the bootstrap router |
| Who decides | The administrator | The **mapping agent** | **Every router**, from the list that the BSR distributes |
| How it reaches the routers | Not applicable | Multicast to 224.0.1.40 | PIM messages, hop by hop |
| Winner for one range | Not applicable | Highest RP address | Lowest priority value, then a hash, then the highest address |
| IPv6 | Yes | No | Yes |

A router can have mappings from several origins. By default a dynamic mapping (Auto-RP or BSR) wins over a static one, on IOS XR and on IOS XE. The keyword `override` reverses this.

```text
RP/0/RP0/CPU0:R4(config)# router pim
RP/0/RP0/CPU0:R4(config-pim-default)# address-family ipv4
RP/0/RP0/CPU0:R4(config-pim-default-ipv4)# rp-address 10.0.0.2 ASM-GROUPS override
```

`ASM-GROUPS` is an IPv4 access list; without it, the RP serves 224.0.0.0/4. On IOS XE: `ip pim rp-address 10.0.0.2 20 override`. The RP itself needs the mapping too.

Check the result, not the configuration, on **each** router (IOS XR):

```text
RP/0/RP0/CPU0:R4# show pim group-map
IP PIM Group Mapping Table
(* indicates group mappings being used)
(+ indicates BSR group mappings active in MRIB)

Group Range         Proto Client Groups RP address      Info
224.0.1.39/32*      DM    perm   1      0.0.0.0
224.0.1.40/32*      DM    perm   1      0.0.0.0
224.0.0.0/24*       NO    perm   0      0.0.0.0
232.0.0.0/8*        SSM   config 0      0.0.0.0
224.0.0.0/4*        SM    autorp 1      10.0.0.2        RPF: Gi0/0/0/1,10.1.24.2
```

`Client` gives the origin of the mapping, `Proto` the mode of the groups, and the star the line in use. On IOS XE, use `show ip pim rp mapping`.

> **Exam trap.** A wrong static RP on one router is often invisible while Auto-RP or BSR works, because the dynamic mapping wins. With `override`, the wrong one wins at once, on that router only.

<!-- section: auto-rp | objectives: 2.3.1 -->
## Auto-RP: announce, choose, distribute

1. Each candidate RP announces itself to 224.0.1.39, every 60 seconds by default.
2. The mapping agent listens, keeps one RP for each range, the one with the **highest address**, and sends the result to 224.0.1.40.
3. Every router listens to 224.0.1.40 and learns the mapping.

```text
RP/0/RP0/CPU0:R2(config)# router pim
RP/0/RP0/CPU0:R2(config-pim-default)# address-family ipv4
RP/0/RP0/CPU0:R2(config-pim-default-ipv4)# auto-rp candidate-rp Loopback0 scope 16 group-list ASM-GROUPS interval 60
RP/0/RP0/CPU0:R2(config-pim-default-ipv4)# auto-rp mapping-agent Loopback0 scope 16 interval 60
```

`scope` is the TTL of the messages: too small, the far routers learn nothing. On IOS XE the same functions are:

```text
R2(config)# ip pim autorp listener
R2(config)# ip pim send-rp-announce Loopback0 scope 16 group-list 1
R2(config)# ip pim send-rp-discovery Loopback0 scope 16
```

**The circular problem.** To learn the RP, a router needs two multicast groups; in sparse mode, a group needs an RP. Auto-RP solves it by flooding these two groups in dense mode. The IOS XR table above shows them as `DM perm`. On IOS XE, interfaces in sparse mode need `ip pim autorp listener`, which floods only these two groups. The old `sparse-dense-mode` also works, but it floods **every** group that has no RP. With `ip pim sparse-mode` on **all** interfaces, this fallback is off by default; in the other cases, `no ip pim dm-fallback` prevents it.

On IOS XR, Auto-RP isn't supported on VRF interfaces.

<!-- section: bsr | objectives: 2.3.1 -->
## BSR: one list, the same calculation everywhere

1. The candidate BSRs elect one bootstrap router: **highest** priority, then highest address.
2. The candidate RPs send their address, their groups and their priority to the BSR, by unicast.
3. The BSR floods the complete list, hop by hop, in PIM messages. No multicast group is needed before the RP is known.
4. Each router chooses for itself, with the same rules: the **longest group prefix** that contains the group, then the lowest RP priority value, then the hash. For 239.10.4.7, a candidate for 239.10.0.0/16 wins over a candidate for 239.0.0.0/8, whatever the priorities are.

```text
RP/0/RP0/CPU0:R2(config)# router pim
RP/0/RP0/CPU0:R2(config-pim-default)# address-family ipv4
RP/0/RP0/CPU0:R2(config-pim-default-ipv4)# bsr candidate-bsr 10.0.0.2 hash-mask-len 30 priority 10
RP/0/RP0/CPU0:R2(config-pim-default-ipv4)# bsr candidate-rp 10.0.0.2 group-list ASM-GROUPS priority 100
```

On IOS XE: `ip pim bsr-candidate Loopback0 30 10` and `ip pim rp-candidate Loopback0 group-list 5 priority 100`. Verify with `show pim bsr election` and `show pim rp mapping` (IOS XR), or `show ip pim bsr-router` and `show ip pim rp-hash` followed by the group (IOS XE).

**The hash** shares the groups between RPs of equal priority. The hash mask says how many consecutive groups stay together: a length of 30 leaves 2 bits, so 2² = 4 groups go to the same RP. With 32, each group is calculated alone.

| Requirement | Setting |
| --- | --- |
| R2 is the RP, R3 only takes over after a failure | Lower RP priority value on R2, for example 100 against 200 |
| R2 and R3 share the groups | Same priority value: the hash distributes |
| R3 distributes the list | Highest **BSR** priority on R3 |
| No RP information to another provider | `ip pim bsr-border` on the external interface (IOS XE) |

> **Exam trap.** Two priorities, two directions. The candidate **BSR** with the **highest** value wins; the candidate **RP** with the **lowest** value wins. Default RP priorities differ between systems, so configure the value.

> **Exam trap.** Cisco doesn't support Auto-RP and BSR deployed at the same time (IOS XE guide). Choose one.

<!-- section: anycast-rp | objectives: 2.3.1 -->
## Anycast RP: one address, several active RPs

Auto-RP and BSR replace a lost RP, but only one RP serves a group at a time, and the change waits for the timers. With **anycast RP**, R2 and R3 carry the same address, 10.0.0.100/32, on a loopback. The IGP advertises it from both, and each router uses the nearest one. If R2 fails, the unicast route moves to R3: the recovery is as fast as the IGP.

One problem remains. A source near R2 registers on R2; a receiver near R3 joins R3, which doesn't know the source. The RPs must share their sources:

| | With MSDP (RFC 3446) | With PIM (RFC 4610) |
| --- | --- | --- |
| How sources are shared | The RP that received the register sends a source-active message | It copies the register to the other RPs of the set |
| Address families | IPv4 only | IPv4 and IPv6 |
| Commands | `router msdp` (IOS XR), `ip msdp peer` (IOS XE) | `ipv6 pim anycast-rp` (IOS XE, IPv6) |

R2 on IOS XR, with MSDP:

```text
interface Loopback100
 ipv4 address 10.0.0.100 255.255.255.255
!
router pim
 address-family ipv4
  rp-address 10.0.0.100
!
router msdp
 originator-id Loopback0
 peer 10.0.0.3
  connect-source Loopback0
```

R3 is the mirror, with peer 10.0.0.2. All other routers need only `rp-address 10.0.0.100`. Three rules protect the design:

- **MSDP peers use the unique addresses** (Loopback0), never the shared one.
- **The originator ID is unique.** By default, the source-active message carries the address of the RP, here 10.0.0.100. The peer owns this address too, and the check of the message fails.
- **The shared address is never a router ID** of OSPF, IS-IS, BGP or LDP.

> **Exam trap.** Anycast RP without MSDP and without PIM anycast RP seems to work: some receivers have the stream. Those whose nearest RP is not the RP of the source have nothing.

<!-- section: bidir-operation | objectives: 2.3.2 -->
## BIDIR-PIM: one tree in both directions

In a conference or a trading application, every member sends. With PIM-SM, 500 senders can mean 500 (S,G) entries. **BIDIR-PIM** (RFC 5015) keeps only the (\*,G) tree and uses it both ways: up from the sources, down to the receivers.

| | PIM-SM | BIDIR-PIM |
| --- | --- | --- |
| State | (\*,G) and (S,G) | (\*,G) only |
| Register, change to the SPT | Yes | No |
| Traffic without any receiver | Stopped by the Register-Stop | Goes up to the root anyway |
| Loop protection | RPF check | One **designated forwarder** (DF) for each link and RP address |
| Path | Can become the shortest | Always through the shared tree |
| Between domains | MSDP | No standard solution |

The **DF** is the router of the link with the best unicast route to the RP address. It alone sends the packets of the link up toward the root, and the packets of the tree down onto the link. It also handles the joins. The election takes place on every link, point-to-point links included, except on the link that holds the RP address. That link is the **rendezvous point link**.

Don't confuse the two elections: the DR is chosen with priority and address; the DF with the metric to the RP, and there is one for each RP address.

> **Exam trap.** All routers must support BIDIR. On IOS XR, if one PIM neighbor of a link isn't capable, the election fails and BIDIR is disabled on that link.

<!-- section: bidir-configuration | objectives: 2.3.2 -->
## Configuring and checking BIDIR-PIM

On IOS XR, the keyword `bidir` marks the RP as bidirectional. It exists for the three methods: `rp-address`, `auto-rp candidate-rp` and `bsr candidate-rp`.

```text
RP/0/RP0/CPU0:R4(config-pim-default-ipv4)# rp-address 10.255.1.2 BIDIR-GROUPS bidir
```

On IOS XE, first enable the function on every router:

```text
R4(config)# ip pim bidir-enable
R4(config)# ip pim rp-address 10.255.1.2 45 bidir
R4(config)# access-list 45 permit 239.10.0.0 0.0.255.255
```

One RP address can't serve sparse groups and BIDIR groups: use two addresses. The result on R4 (IOS XE):

```text
R4# show ip pim interface df
* implies this system is the DF
Interface                RP               DF Winner        Metric     Uptime
GigabitEthernet0/0/1     10.255.1.2       10.1.24.2        2          00:17:24
GigabitEthernet0/0/2     10.255.1.2       *10.1.40.4       3          00:17:18
```

R4 forwards up from GigabitEthernet0/0/2, where it won. On GigabitEthernet0/0/1, the neighbor 10.1.24.2 is nearer to the root (2 against 3) and does the work. In `show ip mroute`, a BIDIR group has the flag `B` and a `Bidir-Upstream` interface, with no (S,G) entry.

<!-- section: phantom-rp | objectives: 2.3.1, 2.3.2 -->
## The phantom RP: an address that no router owns

A BIDIR root receives no register, so it has no work to do as a router. RFC 5015 says that the RP address "does not need to correspond to an address for an interface of a real router". It must only be **routable**. The IOS XR guide presents this as the preferred way to have a redundant RP for BIDIR.

The redundancy then comes from the longest match in unicast routing:

| Router | Loopback | Range | Contains 10.255.1.2? |
| --- | --- | --- | --- |
| R2, primary | 10.255.1.1/30 | 10.255.1.0 to 10.255.1.3 | Yes, longest match |
| R3, backup | 10.255.1.5/29 | 10.255.1.0 to 10.255.1.7 | Yes, used if the /30 disappears |

The RP address 10.255.1.2 belongs to nobody. While R2 is up, all routers build the tree toward R2. If it fails, the /29 remains and the tree moves to R3, without MSDP and without a change of RP address.

The IGP must advertise the /30 and the /29 themselves. OSPF advertises a loopback as a /32 by default: 10.255.1.1/32 doesn't contain 10.255.1.2, and the design fails. On IOS XE, `ip ospf network point-to-point` on the loopback makes OSPF advertise the configured prefix.

> **Exam trap.** The phantom RP is for BIDIR-PIM only. PIM-SM needs a real RP: someone must receive the registers and answer them.

<!-- section: key-points -->
## Key points

- Same group, same RP on every router. A dynamic mapping wins over a static one, except with `override`.
- Auto-RP: candidates to 224.0.1.39, mapping agent to 224.0.1.40, highest address wins; the two groups travel in dense mode.
- BSR: highest BSR priority; for the RP, longest group prefix, lowest priority value, then hash; no group needed in advance.
- Anycast RP: one shared /32, unique addresses for MSDP peers and originator ID; without MSDP or PIM anycast RP, sources stay unknown to the other RP.
- BIDIR: only (\*,G), no register, no SPT, one DF for each link, traffic always goes up to the root.
- Phantom RP: BIDIR only, unowned address, two mask lengths, longest match.
