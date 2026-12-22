Segmentation keeps different groups of users and services in separate routing tables from one branch to another, across a shared WAN. In Cisco Catalyst SD-WAN, a segment is a VPN, implemented as a VRF on IOS XE Catalyst SD-WAN routers and carried across the overlay with a label. Topology then decides which sites build tunnels to which others: full mesh by default, hub-and-spoke, partial mesh or regional designs. Objective 4.3 asks you to **configure** end-to-end segmentation: service VPNs, VPN membership and the topology options.

<!-- section: vpn-segmentation | objectives: 4.3.1 -->
## VPNs, VRFs and labels

| VPN | IOS XE Catalyst SD-WAN implementation | Purpose |
| --- | --- | --- |
| VPN 0 (transport) | Global VRF | WAN interfaces and their tunnel interfaces (TLOCs); the control plane is built here |
| VPN 512 (management) | `Mgmt-intf` VRF, configured and enabled by default | Out-of-band management |
| Service VPNs, 1 to 65525 except 512 | `vrf definition` with the VPN number as name | User and server networks on the LAN side |

Keeping the TLOCs in the global VRF separates transport from services: the transport network cannot reach the service networks. From 17.13.1a the overlay supports up to 2,000 VRFs, with up to 500 on one device.

How a segment crosses the overlay:

1. Each VRF on a router keeps its own routing table.
2. The router allocates a label to each VRF and advertises it with its OMP routes to the SD-WAN Controllers (formerly vSmart), which keep the VPN of every prefix.
3. A remote router sending traffic for that VPN adds the label; the receiving router uses the label to place the packet in the right VRF, in the same way as MPLS labels.
4. The transport network sees only IP packets between TLOCs and knows nothing about VPNs.

A VPN exists end to end only where it is configured: a router that has no VRF 20 does not install VPN 20 routes, and two sites share a VPN only if both have it.

> **Exam trap.** On IOS XE Catalyst SD-WAN routers the transport VPN is not called "VRF 0" in the configuration: VPN 0 is the global routing table, and VPN 512 is the `Mgmt-intf` VRF. Service VPNs cannot use 512.

<!-- section: service-vpn-config | objectives: 4.3.1 -->
## Configuring a service VPN on the router

With configuration groups, a service VPN is a Service VPN feature in the Service profile, with its interfaces as subfeatures (chapter 36); with templates, a Cisco VPN feature template. In the CLI, IOS XE Catalyst SD-WAN routers use `config-transaction`; `configure terminal` is not supported. Cisco's segmentation guide builds a service VRF in this order:

```text
config-transaction
 vrf definition 10
  rd 1:10
  address-family ipv4
   exit-address-family
  exit
 interface GigabitEthernet3
  no shutdown
  vrf forwarding 10
  ip address 10.10.1.1 255.255.255.0
  exit
 sdwan
  omp
   address-family ipv4 vrf 10
    advertise connected
    exit
   exit
```

`vrf forwarding` puts the LAN interface in VRF 10; `address-family ipv4 vrf 10` under OMP chooses which routes of that VRF are advertised into the overlay (connected, static, BGP, OSPF and so on). Then verify:

```text
Edge1# show ip vrf brief
  Name                             Default RD            Interfaces
  10                               1:10                  Gi3
  20                               1:20                  Gi4
  65528                            <not set>             Lo65528
```

`show sdwan omp routes vpn 10` lists the VPN 10 prefixes learned from other sites, each with its label, TLOC and status, and `show ip route vrf 10` shows them installed as OMP routes.

<!-- section: vpn-membership | objectives: 4.3.1 -->
## VPN membership policy

A VPN membership policy decides which VPNs each site may participate in. It runs on the Controllers, which simply never send a device the routes of a VPN it is not allowed to receive. A site to which no membership policy is applied receives the routes of all its VPNs. It is always applied outbound, without a direction keyword. Cisco's command reference shows this form:

```text
policy
 lists
  vpn-list east-vpns
   vpn 1-10
  !
  site-list east-sites
   site-id 100-110
  !
 !
 vpn-membership vpn-policy
  sequence 1
   match vpn-list east-vpns
   action accept
   !
  !
  default-action reject
 !
!
apply-policy
 site-list east-sites
  vpn-membership vpn-policy
 !
!
```

Sites 100 to 110 receive routes only for VPNs 1 to 10, whatever other VRFs they have. In the SD-WAN Manager wizard (Configure Topology and VPN Membership), only **one** VPN membership policy can be added, so it must contain every site list and VPN list you need.

> **Exam tip.** Use VPN membership to stop a site from joining a VPN (for example, branches may not see the PCI VPN). Use a control policy to change routes inside a VPN that the site is allowed to use.

<!-- section: sharing-between-vpns | objectives: 4.3.1 -->
## Sharing services between VPNs

Segments are isolated by design. When several VPNs need a shared service (DNS, a data center, the internet), there are three tools:

| Tool | Where | What it does |
| --- | --- | --- |
| Route leaking (`route-replicate`) | On the router | Replicates routes between the global VRF and service VRFs, or between service VRFs on the same device (17.9.1a / 20.9.1), optionally filtered with a route map |
| `export-to` in a centralized control policy | On the Controller | Copies matching routes into other VPNs (an extranet) |
| `set vpn` in a centralized data policy | Pushed to routers | Places matching packets in another VPN |

On the router, leaked routes must also be redistributed to reach routing neighbors: for example, `redistribute vrf 50 static route-map NAME` under `router ospf 20 vrf 20` advertises in VRF 20 the static routes replicated from VRF 50. Cisco's example replicates connected routes from the global VRF into VRF 103 and back:

```text
vrf definition 103
 !
  address-family ipv4
   route-replicate from vrf global unicast connected
!
global-address-family ipv4
  route-replicate from vrf 103 unicast connected
  exit-address-family
```

Restrictions of router route leaking that questions use: OMP routes do not participate, and OMP does not advertise the leaked routes of a service VPN into the overlay (to avoid loops), so other sites do not learn them; IPv6 is not supported; each service VRF can leak at most 1000 routes; EIGRP runs only in service VRFs; service-side NAT is not supported with leaking between the global and service VRFs; and the `all` keyword should not be used under `global-address-family ipv4`, specify a protocol such as `connected` instead. In Cisco's list of restrictions for this feature, route leaking using centralized policy, and across devices or sites using export policies, is not supported.

<!-- section: topology-options | objectives: 4.3.2 -->
## Topologies: full mesh by default, and how to change it

Without any control policy, the Controllers advertise every TLOC and route to every router in the same VPN, so each router builds tunnels and BFD sessions to every other: a **full mesh**. It gives the shortest path but the number of tunnels grows with the square of the number of sites, and some designs require traffic to cross a hub (a firewall, a data center or a regulatory boundary).

| Method | Where | Typical use |
| --- | --- | --- |
| Classic wizard, Hub-and-Spoke | Configuration > Policies > Centralized Policy, Configure Topology and VPN Membership | Per VPN list: hub site lists and spoke site lists; generates the control policy |
| Classic wizard, Mesh | Same page | Several mesh regions, each a set of sites that mesh with each other, for a VPN list |
| Classic wizard, Custom Control (Route & TLOC) | Same page | Your own control policy (chapter 41) |
| Topology page | Configuration > Topology (policy groups) | Hub and Spoke (name and VPN mandatory, hub sites, spoke groups with hub preference priority), Mesh, or Custom with inbound and outbound sites, or regions from 20.15.1; tag rules from 20.18.1 |
| Simplified hub-and-spoke | Controller and router system settings (17.12.1a / 20.12.1) | One hub-and-spoke for all VRFs without control policy |
| Multi-Region Fabric | Regions, border routers, core region (chapter 13) | Large networks split into access regions joined by a core |

On the Topology page, **Customize Topology** converts a hub-and-spoke or mesh topology into a custom one that you can edit as match–action rules. Activating a topology deactivates the one already active; Preview CLI shows the generated Controller configuration before it is deployed to the Controllers.

> **Exam trap.** A hub-and-spoke design must make the hub reachable from the spokes and the spokes from the hub: rejecting spoke TLOCs towards other spokes without rewriting their routes to a hub TLOC leaves the spokes with routes whose next hop they cannot reach.

<!-- section: simplified-hub-spoke | objectives: 4.3.2 -->
## Simplified hub-and-spoke with transport gateways

From IOS XE Catalyst SD-WAN 17.12.1a / Controller 20.12.1, a hub-and-spoke can be built with three settings and no control policy. On every Controller serving the network (disabled by default):

```text
Controller1(config)# system
Controller1(config-system)# topology hub-and-spoke enable
```

On the hub, which becomes a transport gateway:

```text
Hub1# config-transaction
Hub1(config)# system
Hub1(config-system)# transport-gateway enable
Hub1(config-system)# commit
```

On each spoke:

```text
Edge1# config-transaction
Edge1(config)# system
Edge1(config-system)# site-type spoke
Edge1(config-system)# commit
```

In SD-WAN Manager, the same settings are the Topology field (Hub and Spoke) of the Controller System template, and the Transport Gateway and Site Type fields of the router System template. A router can have up to four site types: br, branch, cloud, spoke, type-1, type-2 and type-3.

The result applies to **all VRFs**:

- Controllers filter what they advertise. Hubs receive all TLOCs and routes. Spokes receive only the hubs' TLOCs and routes, so there are no BFD sessions between spokes.
- The hub re-originates the spokes' routes, and all spoke-to-spoke traffic flows through it. It must therefore have every VRF that the spokes exchange.
- Sites that are not spokes are still advertised to the spokes, which build BFD sessions to them; the design is then not a true hub-and-spoke.

Restrictions: a transport gateway used as a hub must not have the site type spoke; on-demand tunnels are not supported in this topology; and there is no automatic migration from a hub-and-spoke built with control policy.

Verify on the Controller with `show running-config` (a `topology hub-and-spoke` block with `enable`) and `show omp summary`, whose output includes the line `topology hub-and-spoke`. On a spoke, `show sdwan bfd sessions` lists sessions only to the hubs, and `show sdwan omp routes vpn 1` and `show ip route vrf 1` show other spokes' prefixes reached through the hub.

<!-- section: key-points -->
## Key points

- VPN 0 = transport (global VRF), VPN 512 = management (`Mgmt-intf`), service VPNs 1 to 65525 except 512; up to 2,000 VRFs in the overlay and 500 per device from 17.13.1a.
- A per-VRF label advertised in OMP carries the segment across a transport that is unaware of VPNs.
- Service VPN on IOS XE: `config-transaction`, `vrf definition`, `vrf forwarding` on the interface, `address-family ipv4 vrf` under `sdwan omp`; verify with `show ip vrf brief` and `show sdwan omp routes vpn`.
- VPN membership policy: on the Controllers, always outbound, one per wizard policy; it decides which VPNs a site may join.
- Sharing between VPNs: router `route-replicate` (no OMP routes, no IPv6, 1000 routes per VRF), Controller `export-to`, or data policy `set vpn`.
- Default topology is full mesh. Change it with the classic wizard (Hub-and-Spoke, Mesh regions, Custom Control), the Topology page, simplified hub-and-spoke, or Multi-Region Fabric.
- Simplified hub-and-spoke: `topology hub-and-spoke enable` on Controllers, `transport-gateway enable` on hubs, `site-type spoke` on spokes; applies to all VRFs; no spoke-to-spoke BFD and no on-demand tunnels.
