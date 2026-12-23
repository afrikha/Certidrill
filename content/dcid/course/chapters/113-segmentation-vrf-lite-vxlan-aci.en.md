Segmentation limits who can talk to whom. Three questions decide the method. Do the groups need separate routing tables? Must they be separated inside one subnet? How far must the separation extend? This chapter covers objective 1.4.5 (VRF lite) and objective 1.8.1 (segmentation with VXLAN and Cisco ACI).

<!-- section: segmentation-levels | objectives: 1.8.1 -->
## Three levels of segmentation

| Level | What it separates | Tools | Doesn't do |
| --- | --- | --- | --- |
| **Layer 2** | Broadcast domains | VLAN, L2VNI, ACI bridge domain | Block routed traffic: subnets of the same VRF reach each other |
| **Layer 3, macro-segmentation** | Routing tables; overlapping addresses become possible | VRF, extended by VRF lite or by an L3VNI; ACI VRF | Filter inside the VRF |
| **Groups, micro-segmentation** | Machines, whatever their subnet | ACI endpoint groups (EPG) and endpoint security groups (ESG) with contracts; VXLAN group policy | Separate routing tables |

The levels are complementary. A usual design takes a few VRFs for populations that must never mix (customers, production, payment, management) and groups inside each VRF for the applications.

Two frequent mistakes:

- **One VRF per application.** Each new VRF costs routing sessions, addresses and a route leak or a firewall for every exchange. Use VRFs when separate routing or overlapping addresses are required.
- **One VLAN per application as a security measure.** The default gateway routes between them. Without an access list, a group policy or a firewall, nothing is filtered.

> **Exam trap.** Different VLANs or L2VNIs in one VRF are **not** isolated at Layer 3. "The two departments must not exchange any traffic, and their addresses overlap" means two VRFs.

<!-- section: vrf-lite | objectives: 1.4.5 -->
## VRF lite: what it costs

A VRF is a separate routing table on a device. **VRF lite** extends VRFs from device to device without MPLS and without an overlay: each hop knows every VRF. On NX-OS, an interface belongs to one VRF only. To carry several VRFs on a link, you therefore need one logical interface per VRF:

```text
Link between two routers, three VRFs
  Ethernet1/1.10   802.1Q 10   VRF PROD    192.0.2.0/31    eBGP session 1
  Ethernet1/1.20   802.1Q 20   VRF PCI     192.0.2.2/31    eBGP session 2
  Ethernet1/1.30   802.1Q 30   VRF GUEST   192.0.2.4/31    eBGP session 3
```

The cost is a product. For one address family:

| Design | Subinterfaces (both ends) | Point-to-point subnets | Sessions |
| --- | --- | --- | --- |
| 1 link, 3 VRFs | 6 | 3 | 3 |
| 4 links, 3 VRFs | 24 | 12 | 12 |
| 4 links, 25 VRFs | 200 | 100 | 100 |

**VRFs × links** gives the subnets and the sessions; double it for the subinterfaces. Dual stack usually adds as many IPv6 subnets. Each new tenant is a change on every hop.

| VRF lite fits | VRF lite doesn't fit |
| --- | --- |
| Few VRFs, few hops | Dozens of VRFs, or VRFs that change every week |
| Handoff from a fabric to a WAN router, a firewall or a campus core | Transport across a whole leaf and spine fabric |
| Equipment of several vendors: only 802.1Q and ordinary routing are needed | A provider network that must not see the VRFs |

**Failure modes.** A missing subinterface on one of two parallel links cuts one VRF when the other link fails; nobody notices before. All VRFs still share the bandwidth of the link: VRF lite isolates routes, not capacity.

> **Exam trap.** VRF lite separates, it doesn't encrypt. Confidentiality on the link needs encryption in addition.

<!-- section: vxlan-segmentation | objectives: 1.8.1 -->
## VXLAN EVPN: VRFs that only the edge knows

In a VXLAN EVPN fabric, a tenant VRF is identified by its **L3VNI**. Leaves that host the tenant have the VRF; the spines only route between tunnel addresses. Add a tenant and the spines don't change.

| | VRF lite in the whole fabric | VXLAN EVPN |
| --- | --- | --- |
| VRFs known by | Every device on the path | The leaves concerned |
| Routing sessions | One per VRF and per link | One set of EVPN sessions for all VRFs |
| New tenant | Subinterfaces and sessions at every hop | VRF, L3VNI and segments on the leaves |
| Same subnet on several leaves | Needs Layer 2 between them | Included, with an anycast gateway |
| Price | Configuration that grows with each VRF | An overlay to operate, larger MTU, VTEP hardware |

By default, everything inside a tenant VRF can communicate. Filtering inside the VRF has three answers:

| Method | Good for | Limit |
| --- | --- | --- |
| Access lists on the gateways | A few stable rules between subnets | Rules written with addresses; every leaf to update; nothing inside a subnet |
| Firewall between VRFs or by redirection | Inspection with state | Capacity and symmetric paths (chapter 18) |
| **Group policy option (GPO)** | Rules between security groups, whatever the subnet | Recent: from NX-OS 10.4(3)F, on supported hardware |

With **GPO**, each leaf classifies endpoints into security groups by VLAN, MAC address, IP address or prefix. The 16-bit group tag travels in the VXLAN header, and security contracts permit or deny traffic between groups. Points for a design:

- A new tenant VRF is **unenforced**. When you enforce it, choose a default: permit (contracts list the exceptions) or deny (contracts list what is allowed).
- Members of one group always communicate (Cisco's paper, up to NX-OS 10.5(3)): two machines to separate need two groups.
- All leaf VTEPs need the same routing template, which takes a **reload**: plan it before production.
- Contracts use a policy TCAM of their own, not the space of access lists, QoS and NAT.
- External prefixes, such as those of the branches, are classified on the border leaves.
- Sites that don't support the policy can coexist through VXLAN EVPN Multi-Site, but their routes arrive with a single common tag. You can't distinguish their groups.

> **Exam tip.** "Existing VXLAN EVPN fabric on NX-OS, servers of the same subnet to separate, no new controller" describes GPO, not more VRFs and not ACI.

<!-- section: aci-segmentation | objectives: 1.8.1 -->
## Cisco ACI: groups by design

ACI starts from the opposite default: a VRF is enforced, and two endpoint groups can't exchange unicast traffic until a contract permits it.

| Object | Boundary | Choose it for |
| --- | --- | --- |
| Tenant | Administration; contains the VRFs | Customers or teams that manage their own policy |
| VRF | Routing and addresses | Overlapping addresses, separate exits |
| **EPG** | Security group inside **one bridge domain** | A group that matches a VLAN or a port group |
| **ESG** | Security group across the **whole VRF** | An application spread over several subnets; groups that change without a new VLAN |
| Contract | Traffic allowed between groups | Ports and direction; can redirect to a firewall |

A migration often starts **network-centric**: one EPG per VLAN, open contracts, so that nothing breaks. It then moves to **application-centric** groups. ESGs make the second step easier, since a machine changes group without changing its VLAN or its address. The order:

1. Map all the EPGs to one ESG with EPG selectors, in a change window: their class ID changes, which drops traffic for a moment.
2. Move the machines to application ESGs with tag selectors, which take precedence. Tags of virtual machines need a read-write integration with vCenter.
3. Add the contracts between ESGs. A contract between an ESG and an EPG isn't supported.
4. Remove the open access.

The number of rules is a sizing point. Each contract between two groups consumes policy memory in the leaves:

| Option | Rules | Security |
| --- | --- | --- |
| A contract for each pair of groups | Grow with the pairs: 30 groups that all need one another make 30 × 29 / 2 = 435 pairs | Finest |
| vzAny (all the groups of the VRF) for a common service | One relation instead of one per group | Same filter for all |
| Preferred group, one per VRF | One permit, plus denies for each group left outside | Members are open to one another |
| One ESG for several EPGs | Fewer groups, so fewer pairs | Open inside the ESG |

> **Exam trap.** Members of one EPG or one ESG communicate freely by default. "Backup clients must reach the server but never each other" needs isolation inside the group, plus a contract with the server. Between two ESGs of one subnet, a selector on the IP address alone doesn't filter bridged traffic: select by tag or MAC address.

<!-- section: leaving-the-fabric | objectives: 1.4.5, 1.8.1 -->
## Taking the segments out of the fabric

Toward a WAN or a campus, both kinds of fabric commonly use VRF lite:

| Fabric | Handoff | Unit of cost |
| --- | --- | --- |
| VXLAN EVPN | Border leaf: subinterface and session in each VRF. eBGP is the recommended protocol; an IGP needs redistribution | VRFs × external links |
| ACI | One L3Out per VRF, with routed subinterfaces to share a link, or SVIs if the router is attached by vPC | VRFs × external links, plus one L3Out per VRF |

Design points:

- Place this role on **border leaves**. Cisco recommends keeping it off the spines for scale and simplicity.
- Connect each border leaf to **two** external routers, with **all** VRFs on each link.
- NX-OS VTEPs don't carry VXLAN over subinterfaces. If a link has VRF lite subinterfaces, the tunnels use its parent interface. With several subinterfaces, this parent can't be an external connection of the default VRF.
- The group tag doesn't cross an ordinary VRF lite link: only routes and IP packets do. Classify again on the other side.
- With a VXLAN extension between sites (chapter 110), VRFs cross without a session per VRF.

**Communication between VRFs** is a decision, not a side effect:

| Need | Choice | Limit |
| --- | --- | --- |
| A few shared prefixes (DNS, backup, Internet exit) | Route leaking at one central point, usually the border leaf | No inspection; overlapping prefixes would conflict; not transitive: an imported prefix can't be imported again into a third VRF; filter what you leak |
| Every exchange inspected | A firewall with one interface per VRF | It becomes a bottleneck and a failure point: size it, make it redundant |

> **Exam trap.** Route leaking opens reachability, it doesn't filter. If the stem says "inspected" or "logged by the firewall", leaking fails, even with a route map.

<!-- section: worked-example | objectives: 1.4.5, 1.8.1 -->
## Worked example: a regional hospital

**Requirements.** (a) Two merged hospitals keep overlapping addresses during three years. (b) Medical devices share one subnet with office machines; the two must be separated without new addresses. (c) 12 tenants, with two new ones each year, must not require changes on the core switches of the fabric. (d) The WAN routers come from another vendor and support only 802.1Q and BGP.

| Option | a | b | c | d |
| --- | --- | --- | --- | --- |
| 1. One VRF, one VLAN per department, access lists | **No** | **No**: new subnets | Yes | Yes |
| 2. VRF lite on every link of the fabric | Yes | **No** | **No**: every hop changes | Yes |
| 3. VXLAN EVPN with one VRF per tenant, nothing else | Yes | **No**: a VRF doesn't filter inside | Yes | Yes, VRF lite at the border |
| 4. VXLAN EVPN as in 3, extended with VXLAN to the WAN routers | Yes | **No** | Yes | **No** |
| **5. VRF per tenant plus security groups (ACI with ESGs, or VXLAN EVPN with GPO), VRF lite at the border** | Yes | Yes | Yes | Yes |

**Cost of the border.** Two border leaves, each linked to two WAN routers: 4 links. With 12 VRFs, that is 48 subnets and 48 eBGP sessions; after three years, 18 VRFs and 72. This is acceptable if automated.

**ACI or GPO?** The requirements above don't decide. "Keep the existing NX-OS fabric" points to GPO, if every leaf supports it. "One policy controller, groups closed by default" points to ACI.

<!-- section: key-points -->
## Key points

- VLAN and L2VNI separate broadcast domains; VRFs separate routing; EPGs, ESGs and GPO groups separate machines.
- VRF lite: one subinterface, one subnet and one session per VRF **and per link**. Good for few VRFs and for handoffs.
- VXLAN EVPN: the VRF exists only on the leaves concerned, identified by its L3VNI; the spines don't change.
- NX-OS tenant VRFs are open inside until you add filtering. ACI denies between groups until a contract permits.
- EPG: one bridge domain. ESG: the whole VRF. Members of one group are open to one another by default.
- Border: VRF lite with eBGP on border leaves, all VRFs on every link. In ACI, one L3Out per VRF.
- Route leaking gives reachability; only a firewall inspects.

Sources: [Microsegmentation and VXLAN GPO](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/securing-datacenters-with-microsegmentation-and-vxlan-gpo.html), [External VRF connectivity and route leaking](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/103x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-103x/m_configuring_external_vrf_connectivity_and_route_leaking_93x.html), [Layer 3 virtualization](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_configuring_layer_3_virtualization.html), [ACI ESG Design Guide](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-aci-esg-design-guide.html), [ACI L3Out](https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/guide-c07-743150.html).
