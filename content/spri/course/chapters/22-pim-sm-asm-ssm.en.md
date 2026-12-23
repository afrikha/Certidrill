Chapter 21 explained how a host asks for a group. This chapter follows the request into the network: what PIM sparse mode sends, which state each router keeps, and how to do without a rendezvous point (RP). The case is one provider, AS 64496, that carries television channels. The source is 198.51.100.10 behind R1, the RP is R2 (10.0.0.2), and the receivers are behind R4. How routers learn the RP is the subject of chapter 23, and faults are in chapter 25.

<!-- section: asm-or-ssm | objectives: 2.1.2 -->
## Any-source or source-specific: who finds the source

One question separates the two service models: who must know the sender's address?

- **Any-Source Multicast (ASM)**: the receiver names only the group G. The **network** must discover the sources. PIM sparse mode does it with an RP, a meeting point for sources and receivers.
- **Source-Specific Multicast (SSM)**: the receiver names the source and the group. This pair (S,G) is called a **channel**. The **application** gives the source address to the receiver, for example in a program guide.

| | ASM with PIM-SM | SSM |
| --- | --- | --- |
| Receiver asks for | (\*,G) | (S,G) |
| Membership protocol | IGMPv2 or IGMPv3, MLDv1 or MLDv2 | IGMPv3 or MLDv2 |
| RP, shared tree, registers | Yes | No |
| MSDP between domains | Yes, for IPv4 | No |
| First join sent by the last-hop router | Toward the RP | Toward the source |
| Unwanted source | Any host can send to G and reach all receivers | Dropped by its first router: nobody asked for it |
| Group address | Must be unique for the application | Can be reused by another source: the channel differs |
| Default range | The rest of 224.0.0.0/4 | 232.0.0.0/8, and FF3x::/32 in IPv6 |

SSM is not a new protocol, but the (S,G) part of PIM sparse mode, without everything that serves to find S.

| Requirement | Choice |
| --- | --- |
| Television with a few known sources, set-top boxes with IGMPv3 | SSM |
| Receivers and source in two different providers | SSM: RFC 8815 deprecates ASM between domains |
| Sources that come and go, unknown to the receivers, one domain | ASM with an RP |
| Many senders and receivers in the same group, one domain | BIDIR-PIM (chapter 23) |

> **Exam trap.** RFC 8815 deprecates ASM only **between** domains. Inside one domain, ASM remains a valid choice.

<!-- section: pim-sm-phases | objectives: 2.2.3 -->
## PIM sparse mode in three phases

PIM (Protocol Independent Multicast) computes no route. It reads the routes that OSPF, IS-IS, BGP or a static entry provide, to find the way **back** to a root. Sparse mode sends traffic only where a router asked for it with a join.

**Phase 1: the shared tree and the registers.** A receiver behind R4 reports G. R4 sends a (\*,G) join toward the RP, hop by hop, and each router on the way adds the interface that received it to its outgoing list. When the source starts, R1 puts each packet inside a PIM **Register** and sends it by unicast to the RP. The RP removes the envelope and forwards the packet down the shared tree.

**Phase 2: the RP joins the source.** Encapsulation is expensive. The RP sends an (S,G) join toward S. When the packets also arrive natively, the RP discards the encapsulated copies and sends a **Register-Stop** to R1.

**Phase 3: the shortest-path tree (SPT).** The path through the RP can be a detour. The last-hop router may send its own (S,G) join toward S. When traffic arrives on this second tree, the router drops the copies from the shared tree and sends an **(S,G,rpt) prune** toward the RP: "no more of this source on the shared tree". This stream no longer needs the RP; a new source still does.

| Message | From, to | How it travels |
| --- | --- | --- |
| (\*,G) join | Last-hop router, toward the RP | Hop by hop |
| Register | Router of the source, to the RP | Unicast |
| Register-Stop | RP, to the router of the source | Unicast |
| (S,G) join | RP or last-hop router, toward S | Hop by hop |
| (S,G,rpt) prune | Router that uses the SPT, toward the RP | Hop by hop |

After a Register-Stop, the source's router stays quiet for about 60 seconds. It then sends a **Null-Register**, which has no data, to ask whether the RP still knows the source. A new Register-Stop keeps it quiet. Without an answer, encapsulation starts again.

If the RP has no receiver for G, it also sends a Register-Stop: it knows the source and doesn't need the packets.

On IOS XR and IOS XE, the last-hop router changes to the SPT when it receives the **first packet** of a source. To stay on the shared tree, configure the threshold `infinity` on the last-hop routers:

```text
RP/0/RP0/CPU0:R4(config)# router pim
RP/0/RP0/CPU0:R4(config-pim-default)# address-family ipv4
RP/0/RP0/CPU0:R4(config-pim-default-ipv4)# spt-threshold infinity
```

On IOS XE the command is `ip pim spt-threshold infinity`. The gain is less (S,G) state; the price is a longer path and more load near the RP.

> **Exam trap.** Join, prune: hop by hop. Register, Register-Stop: unicast between the source's router and the RP. A filter that blocks unicast between these two breaks new sources, while every PIM neighbor stays up.

<!-- section: dr-and-assert | objectives: 2.2.3 -->
## Two elections on a LAN: the DR and the assert winner

Several routers can share a LAN. Two different mechanisms avoid duplicates.

| | Designated router (DR) | Assert winner |
| --- | --- | --- |
| When | Always, from the hello messages | Only when two routers forward the same packet on one LAN |
| Winner | Highest DR priority, then highest IP address | The router with (S,G) state; if both or neither have it, the lowest administrative distance to the source or RP, then the lowest metric, then the highest address |
| Work | Sends the joins for local receivers, the registers for local sources | Continues to forward; the other one stops |

On IOS XR, the DR priority is 1 by default and hellos leave every 30 seconds. If one router of the LAN does not announce a priority, the address alone decides.

```text
RP/0/RP0/CPU0:R4(config)# router pim
RP/0/RP0/CPU0:R4(config-pim-default)# address-family ipv4
RP/0/RP0/CPU0:R4(config-pim-default-ipv4)# interface GigabitEthernet0/0/0/5
RP/0/RP0/CPU0:R4(config-pim-ipv4-if)# dr-priority 100
```

> **Exam trap.** The IGMP querier is the router with the **lowest** address, the PIM DR the one with the **highest** (at equal priority).

<!-- section: states-and-lists | objectives: 2.2.3 -->
## Reading the state that PIM keeps

| State | Root, so RPF check on | Created by |
| --- | --- | --- |
| (\*,G) | The RP | A report for G, or a (\*,G) join from a neighbor |
| (S,G) | The source | An (S,G) join, the change to the SPT, or a register on the RP |

RPF (reverse path forwarding): accept a packet only on the interface that leads back to the root (failures: chapter 25).

This is R2, the RP, with a local receiver and an active source (IOS XR):

```text
RP/0/RP0/CPU0:R2# show pim topology 239.1.1.1
(*,239.1.1.1) SM Up: 00:12:40 RP: 10.0.0.2*
JP: Join(never) RPF: Decapstunnel0,10.0.0.2 Flags: LH
GigabitEthernet0/0/0/3 00:12:40 fwd LI II LH

(198.51.100.10,239.1.1.1)SPT SM Up: 00:11:58
JP: Join(00:00:14) RPF: GigabitEthernet0/0/0/1,10.1.12.1 Flags: KAT(00:03:16) RA RR
No interfaces in immediate olist
```

Read it in this order:

1. `SM` is the mode of the group: sparse mode. An SSM group shows `SSM`.
2. `RP: 10.0.0.2*`: the star says that the RP is this router. The RPF interface of (\*,G) is the tunnel that removes the register envelope.
3. `JP: Join` on (S,G): R2 joins toward the source, through 10.1.12.1.
4. `KAT` is the keepalive timer of the source. `RA` (really alive) says that the source sends, `RR` that a register was received. On the source's router, `SR` means "sending registers". `LH` marks the last hop, and `E` a source learned with MSDP.
5. "No interfaces in immediate olist" is **not a fault** here. The immediate list holds only interfaces that asked for (S,G) itself. To forward, the router adds the interfaces of (\*,G): the packets leave through GigabitEthernet0/0/0/3.

> **Exam tip.** Ask "which root?" first. (\*,G) is checked against the route to the RP, (S,G) against the route to the source. One can work while the other fails.

<!-- section: ssm-configuration | objectives: 2.3.3 -->
## Configuring SSM on IOS XR and IOS XE

SSM needs three things: multicast routing with PIM on every hop from the receiver to the source, a range of groups treated as SSM, and IGMPv3 (or MLDv2) on the receiver's LAN. No RP.

**IOS XR.** Enabling an interface for multicast starts PIM and IGMP on it. 232.0.0.0/8 is SSM by default and IGMP uses version 3 by default. So for the standard range, this is enough:

```text
RP/0/RP0/CPU0:R4(config)# multicast-routing
RP/0/RP0/CPU0:R4(config-mcast)# address-family ipv4
RP/0/RP0/CPU0:R4(config-mcast-default-ipv4)# interface all enable
RP/0/RP0/CPU0:R4(config-mcast-default-ipv4)# commit
```

To treat other groups as SSM, describe the full range in an access list and name it. Do the same on every router:

```text
ipv4 access-list SSM-GROUPS
 10 permit ipv4 any 232.0.0.0 0.255.255.255
 20 permit ipv4 any 239.232.0.0 0.0.255.255
!
multicast-routing
 address-family ipv4
  ssm range SSM-GROUPS
```

**IOS XE.** The range must be turned on, and interfaces use IGMPv2 by default:

```text
R4(config)# ip multicast-routing distributed
R4(config)# ip pim ssm default
R4(config)# interface GigabitEthernet0/0/5
R4(config-if)# ip pim sparse-mode
R4(config-if)# ip igmp version 3
```

`ip pim ssm default` means 232.0.0.0/8; `ip pim ssm range` takes an access list.

| Point | IOS XR | IOS XE |
| --- | --- | --- |
| 232.0.0.0/8 is SSM | By default | After `ip pim ssm default` |
| IGMP version by default | 3 | 2 |
| Other range | `ssm range`, under `multicast-routing` | `ip pim ssm range` |

> **Exam trap.** On IOS XR, `ssm range` is under `multicast-routing`, not under `router pim`, where `rp-address` and `spt-threshold` are.

<!-- section: ssm-mapping-checks | objectives: 2.3.3 -->
## Hosts without IGMPv3, and what SSM refuses

In the SSM range, a router must not use a request that names no source. Typical symptom: a set-top box sends an IGMPv2 report for 232.1.1.1, and nothing happens. No (\*,G) state appears, because there is no shared tree to join. By default, IOS XR discards such reports.

Move the host to IGMPv3, or use **SSM mapping**: the last-hop router adds the source itself, and an IGMPv2 report for G becomes a request for (S,G).

```text
ipv4 access-list TV-GROUPS
 10 permit ipv4 any 232.1.1.0 0.0.0.255
!
router igmp
 ssm map static 198.51.100.10 TV-GROUPS
```

On IOS XE, enable the function, then give the pair:

```text
R4(config)# ip igmp ssm-map enable
R4(config)# no ip igmp ssm-map query dns
R4(config)# access-list 11 permit 232.1.1.0 0.0.0.255
R4(config)# ip igmp ssm-map static 11 198.51.100.10
```

The mapping can also come from a DNS server. On IOS XE, DNS lookup is on as soon as mapping is enabled, but a static entry wins. If several static entries match a group, the router joins all their sources: two active encoders give duplicates. Mapping concerns only the last-hop router: the rest of the network sees ordinary (S,G) joins.

| Symptom in the SSM range | Evidence | Correction |
| --- | --- | --- |
| No state for the group | IGMPv2 report from the host | IGMPv3 or SSM mapping |
| `SM` instead of `SSM` for the group | `show pim group-map`: range missing on this router | Same SSM range on every router |
| (S,G) present, no traffic | The source in the report isn't the real sender | Correct the address in the application or the mapping |

> **Exam tip.** "IGMPv2 hosts, SSM in the core, no change on the hosts" → SSM mapping on the last-hop router. "No RP allowed" → SSM.

<!-- section: key-points -->
## Key points

- ASM: the network finds the source, with an RP. SSM: the receiver names it, so there is no RP, no shared tree, no register and no MSDP.
- Three phases: registers and shared tree, (S,G) join from the RP then Register-Stop, SPT from the last-hop router then (S,G,rpt) prune.
- Registers are unicast; joins and prunes go hop by hop.
- IOS XR and IOS XE change to the SPT on the first packet; `spt-threshold infinity` on the last-hop routers prevents it.
- DR: highest priority, then highest address. It registers local sources and joins for local receivers. The assert decides between two forwarders on one LAN.
- (\*,G) is checked against the RP, (S,G) against the source. An empty immediate list is normal when (\*,G) has the interfaces.
- SSM on IOS XR: 232.0.0.0/8 and IGMPv3 by default. On IOS XE: `ip pim ssm default` and `ip igmp version 3`.
- An IGMPv2 report in the SSM range creates no state without SSM mapping.
