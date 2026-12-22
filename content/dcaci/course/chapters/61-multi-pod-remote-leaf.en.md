One APIC cluster can manage more than one room. **Multi-Pod** splits a fabric into several leaf-and-spine pods joined by an IP network; **Remote Leaf** places a pair of leaves in a small site that has neither spines nor controllers. Both keep a single policy domain. This chapter explains what the network between the locations must provide, which protocols run across it, how failures behave, and how to choose between the designs.

<!-- section: one-cluster | objectives: 6.1.1, 6.3.1 -->
## One cluster, several locations

In both designs there is **one APIC cluster, one fabric, one set of tenants**. An EPG or a bridge domain created once can be used everywhere, and a mistake also applies everywhere: the change domain is shared.

| | Multi-Pod | Remote Leaf |
| --- | --- | --- |
| What is remote | A complete pod: spines and leaves, possibly APICs | A leaf pair only |
| Control plane of the location | Own IS-IS, COOP and MP-BGP instances | Uses the spines of a pod in the main data center |
| BUM traffic between locations | IP multicast in the network | Head-end replication, unicast |
| Multicast needed in the network | **Yes, PIM Bidir** | **No** |
| Maximum round-trip time | **50 ms** | **300 ms** |
| Typical use | Active/active data centers in a metropolitan area; large data center with several halls | Branch, co-location room, edge or 5G site, migration of a small site |

Compared with a fabric that would simply be stretched, Multi-Pod isolates the **network fault domains**: a problem of IS-IS or COOP in Pod 2 does not reach Pod 1. It does not isolate the **configuration**; for that, separate clusters are needed (Multi-Site, next chapter).

<!-- section: ipn | objectives: 6.1.1 -->
## The inter-pod network

The **inter-pod network** (IPN) connects the spines of the pods. The APIC does **not** manage it: the network team configures its routers by hand. Leaves never connect to it for this purpose, and not every spine has to, but two per pod are needed for redundancy.

| Requirement | Detail |
| --- | --- |
| Routed links to the spines | Point-to-point Layer 3 **subinterfaces with VLAN 4** |
| Underlay routing | OSPF, or eBGP since release 5.2(3). The IPN can use another protocol inside. The preferred path between two IPN routers must not cross a spine, because spines do not run PIM |
| **PIM Bidir** | For the multicast group of each bridge domain (range 225.0.0.0/15 by default) and for 239.255.255.240/28, which carries the **ARP glean** messages of all bridge domains |
| **DHCP relay** | Toward the APIC addresses, so that new pods can be discovered |
| **MTU** | At least 50 bytes above the largest endpoint frame; also enough for the control plane, 9000 bytes by default (adjustable in the system settings) |
| QoS | DSCP marking and priority for control plane and APIC traffic |

**Why PIM Bidir?** Each bridge domain has a multicast group, the GIPo. Bidirectional PIM keeps one shared-tree entry per group, whatever the number of sources, and needs no state created by data traffic. A group range has one active rendezvous point at a time, so redundancy is built with a **phantom RP**: the RP address belongs to no router, and two routers advertise its subnet from a loopback with different mask lengths, for example /30 and /29. The longer one wins; when its router fails, routing moves to the other. With OSPF, set these loopbacks to `ip ospf network point-to-point`, otherwise OSPF advertises only the /32 of each loopback, which does not cover the RP address.

In each pod, one spine is designated for each bridge domain: it joins the group toward the IPN and forwards the broadcast, unknown unicast and multicast (BUM) frames.

An extract of the configuration of an IPN router, in NX-OS:

```text
feature ospf
feature pim
feature dhcp
service dhcp
ip dhcp relay

vrf context IPN
  ip pim rp-address 192.0.2.1 group-list 225.0.0.0/15 bidir
  ip pim rp-address 192.0.2.1 group-list 239.255.255.240/28 bidir

interface Ethernet1/1.4
  description to Spine201
  mtu 9150
  encapsulation dot1q 4
  vrf member IPN
  ip address 198.51.100.1/30
  ip router ospf IPN area 0.0.0.0
  ip pim sparse-mode
  ip dhcp relay address 10.0.0.1
  ip dhcp relay address 10.0.0.2
  ip dhcp relay address 10.0.0.3
```

Two small pods can also be joined with **back-to-back spines**, without any IPN, since release 5.2(3).

> **Exam trap.** Unicast between the pods works, but ARP with flooding and other broadcasts do not cross. The unicast underlay is fine; look at **PIM Bidir**: missing RP, wrong group range, or PIM absent on the subinterface toward the spine. If Pod 2 is not discovered at all, look at the **DHCP relay** instead.

<!-- section: control-planes | objectives: 6.1.1 -->
## Control planes and addressing

Each pod has its **own TEP pool**, which must not overlap with the others. The spines exchange the pools with the IPN and redistribute them into the IS-IS of their pod, so that any leaf can build a VXLAN tunnel to any other leaf.

| Function | Inside a pod | Between pods |
| --- | --- | --- |
| Reachability of tunnel endpoints | IS-IS | OSPF or eBGP with the IPN |
| Endpoint information | COOP | **MP-BGP EVPN** between spines |
| External prefixes from L3Outs | MP-BGP VPNv4/VPNv6, route reflectors | MP-BGP VPNv4/VPNv6 between spines |
| BUM | Multidestination tree of the GIPo | PIM Bidir |

All pods share one BGP autonomous system. The EVPN sessions are a full mesh by default; from three pods, external route reflectors reduce their number. One pair of EVPN spines per pod is enough (**External Control Peering** in the node profile): the others receive the remote endpoints by COOP and still carry inter-pod traffic.

Follow one endpoint. It is learned by `Leaf101` in Pod 1, reported by COOP to the spines of Pod 1, and advertised by EVPN to the spines of Pod 2. There, the COOP entry points to an **anycast proxy address of the Pod 1 spines**, not to `Leaf101`. A move between two leaves of Pod 1 therefore generates no update in Pod 2. Once the conversation is established, traffic goes **leaf to leaf** in one VXLAN tunnel, and the contract is normally enforced on the ingress leaf, as in one pod.

In a **live migration** from Pod 1 to Pod 2, the new leaf reports the endpoint by COOP, EVPN informs the spines of Pod 1, and these install a **bounce entry** on the old leaf. Traffic to the old location is thus redirected through the spines, until a packet from the new location updates the other leaves.

<!-- section: adding-pod | objectives: 6.1.1 -->
## Adding a pod and placing the APICs

The wizard **Fabric > Inventory > Quick Start > Add Pod** configures the connection of Pod 1 to the IPN, then the new pod (TEP pool, spine interfaces, routing). Discovery then follows this order:

1. The first spine of Pod 2 sends a DHCP request; the IPN **relays** it to the APICs.
2. The administrator registers the serial number of the spine in **Fabric Membership**.
3. The spine receives its address and its bootstrap configuration, and joins the fabric.
4. The leaves and the other spines of the pod are discovered through it.
5. An APIC can be connected to the pod, if planned.

APICs always take their address from the TEP pool of **Pod 1**, whatever the pod in which they are installed. This is why the DHCP relay points to addresses of that pool.

A pod does not need a local controller. With two pods and three controllers, place two in Pod 1 and one in Pod 2, plus a **standby** controller in Pod 2:

| Event | Result |
| --- | --- |
| IPN down | Both pods forward locally. The majority side stays read-write; the minority side becomes **read-only** |
| Pod with one APIC lost | The other side keeps the majority |
| Pod with two APICs lost | The survivor is read-only until the standby is activated |

Activate the standby only when the site is really lost, not during a simple loss of the IPN. With five controllers, place at most **two active APICs per pod**: each shard has three replicas, and three controllers in a lost pod can hold all of them.

> **Exam tip.** The loss of the APIC majority never stops traffic. It stops **changes**. Answers that talk about an outage of forwarding are wrong.

<!-- section: remote-leaf | objectives: 6.3.1 -->
## Remote Leaf: extending the policy to a small site

A regional hospital has a clinic with two racks. Spines and controllers there make no sense, but the same EPGs and contracts do. A pair of **remote leaves**, normally a **vPC** pair, connects through its uplinks to a router, and through an IP network to the spines of the main data center. The pair is logically attached to **one pod**, and is managed like local leaves.

| Requirement on the IP network | Detail |
| --- | --- |
| Round-trip time | Up to 300 ms |
| Bandwidth | At least 100 Mbps in general; less is possible for designs without stretched bridge domains |
| Links to the leaves | Layer 3 subinterfaces, VLAN 4; OSPF (not in a stub area) or BGP |
| Tunnel endpoint routes | All **/32** addresses reachable, **without summarization**, also between two remote locations |
| DHCP relay | Toward the APICs, on the router next to the remote leaves; toward their **routable** addresses if an external TEP pool is configured |
| MTU | At least 50 bytes above the endpoint frames, plus the control-plane size |
| Multicast | **Not required** |

Two address pools are involved:

- A **remote leaf TEP pool**, different from the pools of the pods, for the addresses of the remote leaves.
- An **external (routable) TEP pool** in the pod of the main data center. Its addresses are given to the spines, border leaves and APICs so that they can be reached from the WAN without exposing the internal pool.

**Forwarding.** The remote leaves report their endpoints by COOP to the spines of their pod. Then:

- Between two hosts of the same remote pair: switched locally.
- Between a remote leaf and a leaf of the main data center: through a **spine**, which presents an anycast address to the remote site.
- Between two remote locations: **direct forwarding**, from remote leaf to remote leaf without a detour through the spines. This is the only mode in current releases.
- BUM frames: sent in **unicast** to an anycast address of the spines, which flood them in the pod (head-end replication).

A local L3Out gives the site a direct exit to the WAN or the Internet. Local endpoints prefer it, and the L3Out of the main data center can serve as a backup.

<!-- section: remote-leaf-limits | objectives: 6.3.1 -->
## Remote Leaf: failures and limits

| Failure | Effect |
| --- | --- |
| One remote leaf | The vPC peer continues |
| WAN to the main data center | Local switching continues, for existing **and new** local endpoints, as does a local L3Out with an SVI over a vPC. Known endpoints of other remote pairs work until they expire; new ones cannot be learned. No configuration change arrives |
| All uplinks of a remote vPC pair | The pair brings down the vPC links to its endpoints. **Back-to-back links** between the two switches (a vPC pair only) help when one of them loses its uplinks |
| The pod to which the pair belongs | In a Multi-Pod fabric, the pair uses the spines of another pod. External prefixes survive only if spines in **more than one pod** are external route reflectors |

What a remote leaf does **not** do:

- Connect an APIC.
- Extend Spanning Tree between the remote site and the main data center.
- Extend an L3Out SVI between a remote leaf and a local leaf. Within the remote vPC pair, it is possible.
- Use the L2Out: extend a VLAN with a static port binding of an EPG, or many VLANs with an 802.1Q tunnel, instead.
- Stretch a bridge domain to **another site** of a Multi-Site domain.
- Share a service graph: all the devices of one graph must be either in the remote location or in the main data center.

> **Exam trap.** "The provider of the link does not offer multicast" eliminates Multi-Pod, not Remote Leaf and not Multi-Site. In the same way, "120 ms between the sites" eliminates Multi-Pod only.

<!-- section: choosing | objectives: 6.1.1, 6.3.1 -->
## Choosing a design

| Requirement | Answer |
| --- | --- |
| Two data centers, 5 ms apart, active/active, live migration, one firewall cluster across both | Multi-Pod |
| Several halls whose cabling does not allow full mesh between leaves and spines | Multi-Pod |
| Branch with a few dozen servers, no room for spines | Remote Leaf |
| Separate change domains: an error in site A must not affect site B | Multi-Site |
| Region on another continent | Multi-Site |
| Active/active pair of data centers plus a distant recovery site | Multi-Pod as one site of a Multi-Site domain |

Scale figures (number of pods, spines and leaves) change with each release: read the Verified Scalability Guide of yours. For upgrades, a rule comes from this chapter: keep at least one IPN-connected spine in service per pod, and split each remote pair into two groups.

<!-- section: key-points -->
## Key points

- One APIC cluster and one policy domain in both designs; only Multi-Pod has a separate control plane per location.
- IPN: VLAN 4 subinterfaces, OSPF or eBGP, **PIM Bidir**, **DHCP relay**, larger MTU, 50 ms; configured outside the APIC.
- PIM Bidir redundancy uses a phantom RP.
- Between pods: MP-BGP EVPN for endpoints, VPNv4/VPNv6 for external prefixes; a remote endpoint points to the proxy address of the other pod.
- TEP pools do not overlap; APIC addresses always come from the pool of Pod 1.
- A minority of controllers is read-only; forwarding continues.
- Remote Leaf: leaf pair without spine or APIC, 300 ms, no multicast, no summarization of /32 routes, own TEP pool plus an external TEP pool.

Sources: [ACI Multi-Pod White Paper](https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-737855.html), [ACI Remote Leaf Architecture White Paper](https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-740861.html); Layer 3 Networking Configuration Guide 6.2(x): [Guidelines for setting up a Multi-Pod fabric](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x/multipod-layer3-config-62x/guidelines-for-setting-up-multipod-fabric.html), [Sample IPN configurations](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x/multipod-layer3-config-62x/sample-ipn-configurations-for-multi-pod-for-nexus-9000-series-switches.html), [Multi-Pod spines back-to-back](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x/multipod-layer3-config-62x/multi-pod-spines-back-to-back-for-layer3.html), [WAN router and remote leaf configuration guidelines](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x/remote-leaf-switches-layer3-config-62x/wan-router-and-remote-switch-configuration-guidelines.html), [Remote leaf restrictions and limitations](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x/remote-leaf-switches-layer3-config-62x/restrictions-and-limitations-remote-leaf.html); [ACI Multi-Pod Configuration White Paper](https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739714.html).
