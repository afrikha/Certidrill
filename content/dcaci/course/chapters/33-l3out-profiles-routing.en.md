An L3Out is the object that connects a VRF of the ACI fabric to external routers. This chapter covers DCACI objective 3.2.1: the structure of an L3Out, its logical node and interface profiles, the interface types, and the routing choices (static routes, OSPF, BGP, EIGRP) with their defaults and limits. The external EPG, the contracts, the advertisement of bridge domain subnets and the MP-BGP route reflectors that carry external routes to the other leaves are in chapter 34. Transit routing and VRF route leaking are excluded by the exam topic.

<!-- section: l3out-tree | objectives: 3.2.1 -->
## The L3Out object tree

An L3Out belongs to a tenant and to exactly one VRF. The leaf switches that carry it are called border leaves; it is a role, not a hardware model. Three things are mandatory on the root object: the VRF, the Layer 3 domain (external routed domain) and the routing protocol, or no protocol for static routing.

| Level | What it decides | Class |
| --- | --- | --- |
| L3Out (root) | VRF, Layer 3 domain, protocol, OSPF area or EIGRP AS number | `l3extOut`, with `l3extRsEctx`, `l3extRsL3DomAtt`, `ospfExtP`, `bgpExtP`, `eigrpExtP` |
| Logical node profile | Which leaves are border leaves | `l3extLNodeP` |
| Configured node | Node ID, router ID, loopback, static routes | `l3extRsNodeL3OutAtt`, `ipRouteP`, `ipNexthopP` |
| Logical interface profile | Which interfaces, with which address, VLAN and MTU | `l3extLIfP`, `l3extRsPathL3OutAtt` |
| Protocol interface profile | Enables OSPF or EIGRP on those interfaces and links the interface policy | `ospfIfP`, `eigrpIfP` |
| BGP peer connectivity profile | A BGP neighbor | `bgpPeerP` |
| External EPG | Which external prefixes, and which contracts (chapter 34) | `l3extInstP` |

The Layer 3 domain ties the tenant side to the access policies of chapter 13: it must be in the AAEP used by the interface policy group of the border leaf port. For an SVI, the VLAN must also be in the VLAN pool of the Layer 3 domain. A routed subinterface uses an encapsulation VLAN too, but needs no VLAN pool.

The quickest way to build the tree is the wizard: **Tenants >** tenant **> Networking > L3Outs**, right-click and choose **Create L3Out**. Its four pages follow the tree: **Identity** (name, VRF, L3 domain, protocol, area), **Nodes and Interfaces**, **Protocols** (interface policies or BGP peers), **External EPG**.

This payload creates the core of an OSPF L3Out with one routed port. The external EPG is still missing:

```json
{
  "l3extOut": {
    "attributes": { "dn": "uni/tn-Prod/out-L3Out-Core", "name": "L3Out-Core" },
    "children": [
      { "l3extRsEctx": { "attributes": { "tnFvCtxName": "VRF1" } } },
      { "l3extRsL3DomAtt": { "attributes": { "tDn": "uni/l3dom-L3-Core" } } },
      { "ospfExtP": { "attributes": { "areaId": "0.0.0.0", "areaType": "regular" } } },
      { "l3extLNodeP": {
          "attributes": { "name": "BorderLeaves" },
          "children": [
            { "l3extRsNodeL3OutAtt": { "attributes": {
                "tDn": "topology/pod-1/node-101", "rtrId": "10.255.0.101", "rtrIdLoopBack": "no" } } },
            { "l3extLIfP": {
                "attributes": { "name": "ToCore" },
                "children": [
                  { "l3extRsPathL3OutAtt": { "attributes": {
                      "tDn": "topology/pod-1/paths-101/pathep-[eth1/11]",
                      "ifInstT": "l3-port", "addr": "172.16.1.1/30", "mtu": "1500" } } },
                  { "ospfIfP": { "children": [
                      { "ospfRsIfPol": { "attributes": { "tnOspfIfPolName": "default" } } } ] } }
                ] } }
          ] } }
    ]
  }
}
```

> **Exam trap.** Declaring a protocol on the L3Out root is not enough. Without the OSPF or EIGRP interface profile under the logical interface profile, the interface gets its IP address but never sends a hello.

<!-- section: node-profile | objectives: 3.2.1 -->
## Logical node profile: router ID, loopback and static routes

| Setting | Rule |
| --- | --- |
| Node ID | Must match the node used in the interface profile below it. Within one L3Out, a node belongs to a single logical node profile |
| Router ID | Always configured: unlike a normal router, ACI does not derive it from an interface address. It is per VRF and per node, so several L3Outs on the same leaf and VRF must use the same value |
| Use Router ID as Loopback Address | Creates a loopback with the router ID as its address. Ignored if a loopback is configured manually |
| Loopback Addresses | Another address for the loopback; useful mainly for BGP loopback peering |
| Static Routes | Prefix, preference and next hops, configured on the node, not on the interface |

In the wizard, the **Loopback Address** field is filled automatically with the router ID. Clear it when no loopback is needed. OSPF, EIGRP and directly connected BGP peers do not need one. When the router ID is also used as a loopback, it must not overlap an L3Out interface subnet.

One node profile with one interface profile, or one profile per leaf or per interface, program the border leaves identically. The split is an administrative choice, with one exception: IPv4 and IPv6 addresses on the same interface need two separate logical interface profiles.

<!-- section: interface-profile | objectives: 3.2.1 -->
## Logical interface profile: interface types, addresses and MTU

| Interface type | Path types | Encapsulation | Typical use |
| --- | --- | --- | --- |
| Routed interface | Port, direct port channel | None | One VRF on a dedicated link |
| Routed subinterface | Port, direct port channel | 802.1Q VLAN | Several VRFs over the same link |
| SVI | Port, direct port channel, virtual port channel | VLAN of the Layer 3 domain pool | vPC, or the same port shared with EPG VLANs |
| Floating SVI | No static path to the external device; anchor nodes are declared | VLAN | Virtual routers or firewalls that move between hosts |

A port that EPGs already use as a trunk is a Layer 2 port. It cannot also be a routed interface or subinterface: use an SVI.

> **Exam trap.** Only an SVI can use a vPC. If the external router is attached with a vPC to Leaf101 and Leaf102, the interface type is SVI, never routed interface or subinterface.

**Addresses on a vPC.** The pair consumes three addresses: a primary address for side A, a primary address for side B, and a secondary address shared by both. Dynamic protocols peer with the two primary addresses, and routing peering over a vPC is supported without special design. For static routing, the external device uses the shared secondary address as its next hop, so one leaf can fail without changing the route. BGP sessions are sourced only from the primary address.

**MTU.** The default is `inherit`, which gives 9000 bytes. Most external routers use 1500. OSPF does not reach full adjacency with an MTU mismatch, so set the value explicitly (576 to 9216) or change the router. ACI does not fragment IP packets.

**L3Out bridge domain.** For each SVI VLAN, the fabric creates a hidden external bridge domain. Border leaves that use the same VLAN in the same L3Out share it, so routers attached to different leaves see each other in one Layer 2 segment and can form OSPF or EIGRP adjacencies directly with each other.

| SVI option | Default | Other value |
| --- | --- | --- |
| **Encap Scope** | Local: each L3Out has its own external bridge domain, so two L3Outs cannot use the same VLAN on the same leaf | VRF: L3Outs of the same VRF share the VLAN and SVI. The address, MTU and other SVI values must match in each L3Out |
| **Auto State** | Disabled: the SVI stays up even when all its member ports are down | Enabled: the SVI goes down with its last member port. With a vPC, the ports must be down on both leaves |

> **Exam tip.** A static route through an SVI stays in the table after the link fails, because Auto State is disabled by default. Enable Auto State, use BFD on the static route, or track the next hop with IP SLA (IP SLA for static routes is not supported in a vPC topology).

<!-- section: static-routes | objectives: 3.2.1 -->
## Static routes

For a static-only L3Out, select no protocol and configure routes on the node: **Tenants >** tenant **> Networking > L3Outs >** L3Out **> Logical Node Profiles >** profile **> Configured Nodes >** node.

- **Preference** is the administrative distance. The route has a base preference, and each next hop can have its own; a next hop left at zero uses the base preference. A higher value on the second next hop makes it a backup.
- **No next hop** creates a route to Null0.
- **Route Control > BFD** protects the route with BFD.
- **IP SLA** (ICMP or TCP probes, 60 seconds by default): a next hop accepts either an **IP SLA Policy**, which probes the next hop itself, or a **Track Policy**, which follows a track list of other addresses, not both. A track policy on the route itself takes precedence and removes the whole route. ACI does not support IP SLA for static routes in a vPC topology.

The static route must exist on every border leaf that should use it locally. The other leaves learn it through MP-BGP.

<!-- section: ospf | objectives: 3.2.1 -->
## OSPF

The area is set on the L3Out root: one OSPF L3Out is one area. IPv4 interface profiles start OSPFv2, and IPv6 profiles start OSPFv3.

| Parameter | Default in ACI |
| --- | --- |
| Hello, dead | 10 s, 40 s |
| Network type | Unspecified, which behaves as broadcast |
| Priority | 1; 0 excludes the interface from DR election |
| Cost | 0: calculated from the interface bandwidth, reference 40,000 Mbps |
| Area types | Regular, NSSA, stub |
| Administrative distance, maximum ECMP | 110, 8 |

Limits to remember:

- Two OSPF L3Outs of the same VRF on the same border leaf must use different areas. On different leaves, they can use the same area.
- **Originate Summary LSA** is on by default. Clearing it for a stub or NSSA area makes the border leaf send a default route instead of type 3, 4 and 5 LSAs (totally stubby or totally NSSA).
- Routes redistributed by the border leaf are external LSAs. They cannot enter a stub area, so choose NSSA or regular if bridge domain subnets must be advertised.

A neighbor stuck in Exstart or Exchange points to the MTU. No neighbor at all points to the area ID or type, subnet mask, timers, authentication, a duplicate router ID, or a missing OSPF interface profile. This Cisco example shows a border leaf SVI with two neighbors, another border leaf and the external router:

```text
leaf3# show ip ospf neighbors vrf Prod:VRF2
 OSPF Process ID default VRF Prod:VRF2
 Total number of neighbors: 2
 Neighbor ID     Pri State            Up Time  Address         Interface
 10.0.0.4          1 FULL/DR          00:47:30 10.10.34.4      Vlan28
 10.0.0.134        1 FULL/DROTHER     00:00:21 10.10.34.1      Vlan28
```

The faults to look for are F1385 (OSPF adjacency not full) and F3592 (interface MTU different from the neighbor MTU). A frequent mismatch: the external interface is point-to-point while the ACI default is broadcast. Create an OSPF interface policy with the point-to-point type and select it in the OSPF interface profile.

<!-- section: bgp | objectives: 3.2.1 -->
## BGP

The fabric has a single AS number, the one configured for the MP-BGP route reflectors in **System > System Settings > BGP Route Reflector**. Every BGP L3Out uses it. The peer is iBGP when its AS is the same (**Remote AS** may stay blank) and eBGP otherwise.

The place of the **BGP Peer Connectivity Profile** gives the source of the session:

| Peering | Profile under | Loopback | Also needed |
| --- | --- | --- | --- |
| Directly connected address | Logical interface profile | No | Nothing: the TTL of 1 is enough for eBGP |
| Loopback | Logical node profile | Yes | A static route or OSPF to reach the peer loopback, and **EBGP Multihop TTL** above 1 for eBGP |

One L3Out carries one routing protocol, with a single exception: BGP and OSPF together. OSPF then provides reachability to the BGP peer and advertises only the loopback and interface subnets of the L3Out. EIGRP cannot be combined with BGP.

| Setting | Default or effect |
| --- | --- |
| Keepalive, hold | 60 s, 180 s. The lower hold time is negotiated when the session is established, so a new value applies only from the next session |
| Administrative distance | eBGP 20, iBGP 200 |
| Maximum prefixes | 20,000, with a warning threshold of 75 % |
| **Local AS** | Presents another AS to the neighbor; eBGP only |
| **Send Community** | Needed for communities to leave the fabric; otherwise they are stripped |
| **Allow Self AS** | Accepts routes that already contain the fabric AS |
| **Password** | MD5 authentication of the TCP session |

> **Exam trap.** ACI has no equivalent of the NX-OS `network` command. A BGP L3Out announces nothing by default: a bridge domain subnet must be explicitly advertised (chapter 34).

`show bgp ipv4 unicast summary vrf Prod:VRF1` on the border leaf lists the peers. A number in the last column means Established; Idle or Active means no session: check the peer address, the AS numbers, reachability and the multihop TTL.

<!-- section: eigrp | objectives: 3.2.1 -->
## EIGRP

The EIGRP autonomous system number is set on the L3Out root and must match the external router. An EIGRP interface profile then enables the interfaces.

- Only one EIGRP L3Out per VRF on a border leaf, with several peers allowed.
- Hello 5 s and hold 15 s; administrative distance 90 internal and 170 external; split horizon on; metric style narrow by default.
- Stub routing is not supported, and authentication is MD5 with a keychain.
- An MTU mismatch does not prevent the neighborship, unlike OSPF, but Cisco recommends matching values.

<!-- section: choose-troubleshoot | objectives: 3.2.1 -->
## BFD and requirement-to-setting table

Cisco recommends default protocol timers with BFD rather than aggressive timers. BFD is off by default and is enabled with one check box per protocol: in the OSPF or EIGRP interface policy, in the BGP peer profile, or on the static route. It works on routed interfaces, subinterfaces and SVIs. For BGP peers that are not directly connected, leaf switches support multihop BFD since release 5.0(1).

| Requirement or symptom | Answer |
| --- | --- |
| External firewall attached by vPC, static routing toward the fabric | SVI on the vPC, next hop on the firewall = shared secondary address |
| Five VRFs over one physical link | Routed subinterfaces, one L3Out per VRF |
| Two routing protocols on the same VLAN and leaf | Two L3Outs, SVI Encap Scope VRF |
| Fault on the SVI VLAN after creating the L3Out | VLAN missing from the pool of the Layer 3 domain, or domain missing from the AAEP |
| OSPF neighbor stuck in Exchange | MTU 9000 on ACI, 1500 on the router |
| Second OSPF L3Out on the same leaf and VRF, same area | Not supported: use another area, or add the interface to the first L3Out |
| eBGP between loopbacks stays Idle | Missing static route or OSPF, or multihop TTL |

<!-- section: key-points -->
## Key points

- L3Out = VRF, Layer 3 domain and protocol on the root; node profile for border leaves, router ID and static routes; interface profile for ports, addresses and MTU.
- The router ID is mandatory and identical for all L3Outs of a VRF on the same leaf; a loopback is needed only for loopback BGP peering.
- vPC means SVI, with one primary address per leaf and a shared secondary address for static routing.
- Defaults that cause problems: MTU 9000, OSPF network type broadcast, SVI Auto State disabled, Encap Scope Local.
- One OSPF L3Out is one area; one EIGRP L3Out per VRF and border leaf; only BGP and OSPF can share an L3Out.
- BGP peer under the interface profile for a direct peer, under the node profile for a loopback peer. The fabric AS is the route reflector AS.
