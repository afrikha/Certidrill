Multi-Pod and Remote Leaf extend one fabric. **Multi-Site** connects several fabrics, each with its own APIC cluster, so that a failure or a mistake stays inside one site. The price is a second level of management: an orchestrator that defines the common policies and pushes them to each APIC cluster. This chapter covers the inter-site network, the control and data planes, schemas and templates, stretched and shadow objects, and the ways to extend a bridge domain.

<!-- section: architecture | objectives: 6.2.1 -->
## Several clusters, one orchestrator

Each **site** is a complete ACI fabric. Three components join the sites:

| Component | Role |
| --- | --- |
| **Orchestration** in Cisco Nexus Dashboard | Defines tenants and policies for several sites, configures the inter-site connectivity, detects differences |
| **Inter-site network** (ISN) | Routed IP network between the spines of the sites |
| **MP-BGP EVPN and VXLAN** between spines | Exchange of endpoint information, transport of the traffic |

Orchestration is a feature of Nexus Dashboard, no longer a separate product: it was formerly Nexus Dashboard Orchestrator and, before that, Multi-Site Orchestrator. Older documents use these names. You enable it for each ACI fabric in Nexus Dashboard (Advantage or Premier license), then work under **Manage > Orchestration**.

| | Multi-Pod | Multi-Site |
| --- | --- | --- |
| APIC clusters | One | One **per site** |
| Change domain | Shared by all pods | Separate; a template can be deployed to one site |
| Network between locations | PIM Bidir, DHCP relay, larger MTU | **Larger MTU only**: no multicast, no DHCP relay |
| BUM between locations | Multicast in the IPN | **Ingress replication** by the spines |
| Identifiers (VNID, class ID) | The same everywhere | Local to each site, **translated** by the spines |
| Distance | 50 ms round trip | Intercontinental |
| Best fit | Active/active, one application across two rooms | Disaster recovery, isolation between regions |

The orchestrator is a management tool: it is not in the data path, and neither are the APICs. It must reach the APICs on their out-of-band or in-band addresses, with up to 500 ms of round-trip time. Do not connect it in a way that depends on a fabric that it manages.

> **Exam trap.** "An erroneous change in one data center must not be able to affect the other" excludes Multi-Pod, however redundant the pods are: they share one APIC cluster. The answer is Multi-Site.

<!-- section: isn | objectives: 6.2.1 -->
## The inter-site network

| Requirement | Detail |
| --- | --- |
| Links to the spines | Point-to-point Layer 3 **subinterfaces with VLAN 4**, on the spine and on the first router |
| Routing | OSPF, or eBGP; OSPF and BGP can coexist in the domain, one protocol per link is recommended |
| MTU | At least 50 bytes above the endpoint frames. The control plane uses 9000-byte packets by default: carry them, or reduce the control-plane MTU on each APIC |
| Isolation | A dedicated VRF is recommended when the network is shared |
| QoS | Preserve the DSCP values; prioritize the BGP sessions between spines |

A too small MTU has a typical symptom: the BGP sessions **establish**, but endpoint updates or large data packets are lost, because the spines cannot reassemble fragmented VXLAN packets.

Not every spine needs to be connected; plan at least two per site. Two sites, and only two, can also be connected with back-to-back spines, on dark fiber or an equivalent point-to-point service. When a third site joins, all spines connect to the ISN, and the dark fiber moves to the first routers of the two sites.

The spines announce a small number of /32 addresses to the network:

| Address | Scope | Use |
| --- | --- | --- |
| **BGP EVPN router ID** | One per spine | Source of the BGP sessions between sites |
| **Overlay unicast TEP** (O-UTEP) | Anycast, one per pod | Source and destination of unicast traffic between sites |
| **Overlay multicast TEP** (O-MTEP) | Anycast, one per site | Destination of replicated BUM traffic |

These addresses are independent of the internal TEP pools. The internal pools do not have to be exchanged and may even **overlap** between sites, although separate pools are the best practice for new fabrics. Filter them on the first router of the ISN. In Multi-Pod, on the contrary, an overlap is not allowed.

An **external TEP pool** per site is also needed for the *intersite L3Out*, which lets the endpoints of a site use the L3Out of another one: the tunnel then goes from leaf to leaf.

The wizard **Inter-Fabric Connectivity**, in the Orchestration page, configures all this: BGP peering (full mesh by default, or route reflectors within one autonomous system), addresses, spines and links. The administrator configures the routers of the ISN separately.

<!-- section: control-data-plane | objectives: 6.2.1 -->
## Control plane, data plane and translation

Inside each site, nothing changes: leaves report endpoints to the local spines with COOP. Between sites, the spines exchange **EVPN type 2 routes**, which are host routes. Two properties matter:

- An endpoint is advertised with the O-UTEP of its site. A move between two leaves of the same site is invisible for the others.
- Information is exchanged **only when the policy requires it**: for a stretched EPG, or when a contract links EPGs of different sites. This limits the size of the tables.

The path of a packet from a host in Site 1 to a host in Site 2:

1. The leaf of Site 1 does not know the destination and sends the packet to the spine proxy.
2. The spine finds the O-UTEP of Site 2 in its database and sends the packet across the ISN.
3. The **receiving spine** in Site 2 **translates** the VNID and the class ID of Site 1 into the local values, then forwards to the leaf.
4. The leaf of Site 2 learns the remote endpoint, with the O-UTEP of Site 1 as its location. For the next packets, the policy is applied on the ingress leaf.

Translation exists because each APIC cluster allocates its own identifiers: VNID 16000001 may be bridge domain `Web` in Site 1 and something else in Site 2. The orchestrator installs the translation tables on the spines. Without an entry, the receiving spine **drops** the packet.

> **Exam trap.** Creating the same tenant, VRF, EPG and contract, with the same names, on both APICs does not make them one object. The spines have no translation entries, and the traffic is dropped. The objects must be deployed **from the orchestrator**.

<!-- section: schemas-templates | objectives: 6.2.1 -->
## Schemas, templates and sites

| Object | Definition |
| --- | --- |
| **Schema** | A container of application templates, usually one schema per tenant |
| **Application template** | VRFs, bridge domains, EPGs, contracts of **one tenant**. It is the unit of deployment |
| **Site association** | The list of sites to which the template is deployed |

The association decides everything:

- Template associated with **one site**: its objects are local to this site.
- Template associated with **several sites**: its objects are **stretched**.

Some properties are the same everywhere (the subnet of a stretched bridge domain), others are set **per site**: the physical or VMM domain, the static ports, the L3Out of the bridge domain.

A usual organization for one tenant, with two sites:

```text
Schema: Radiology
  Template: Stretched-Net     -> Site1, Site2   VRF, contracts, stretched BDs and EPGs
  Template: Stretched-Ext     -> Site1, Site2   external EPGs
  Template: Site1-Only        -> Site1          local BDs and EPGs
  Template: Site2-Only        -> Site2          local BDs and EPGs
```

Rules enforced by the orchestrator:

- A template is deployed to **all** its sites together. To change one site only, use a template associated with this site only.
- Dependencies are respected: the template with the VRF is deployed before the template with its bridge domain, and removed after it.
- No circular dependency between templates: with the VRF in template 1 and its bridge domain in template 2, template 1 cannot also contain an EPG of this bridge domain. This is why external EPGs often have their own template.

Before the deployment, the **deployment plan** shows what will be created in which site. Versions of a template are kept, so you can return to an earlier one.

**Autonomous templates** also deploy the same configuration to several sites, but create independent objects, without stretching and without VXLAN between the sites. They fit fabrics that have no ISN.

Other template types cover tenant policies, L3Outs, service devices, fabric policies and monitoring.

**Drift.** Objects deployed by the orchestrator can still be modified on the APIC. The orchestrator then reports a difference; the administrator either imports the change or deploys the template again. The rule for daily work is simple: what the orchestrator created is modified in the orchestrator.

**Existing fabrics.** Policies are imported from the APIC into templates, then deployed back, without interruption. Objects that represent the same thing in two sites must have the **same name**: the orchestrator does not merge `BD-Site1` and `BD-Site2`.

<!-- section: stretched-shadow | objectives: 6.2.1 -->
## Stretched objects and shadow objects

A **stretched** object is really present in several sites, and can have endpoints in each of them.

A **shadow** object is a copy that the orchestrator creates so that the translation can work. Suppose EPG `Web` exists only in Site 1 and EPG `DB` only in Site 2, with a contract between them in the orchestrator. Site 1 receives a shadow EPG `DB` with its bridge domain and subnet; Site 2 receives a shadow `Web`. No endpoint is connected to them.

> **Exam trap.** An administrator finds in Site 1 an EPG and a bridge domain that nobody deployed there, and plans to delete them on the APIC. They are **shadow objects** of a contract between sites. Deleting them breaks the traffic.

A stretched EPG needs no contract for its own endpoints: communication within an EPG is allowed by default, across sites too. Two EPGs that are local to different sites need a contract, or another permission defined in the orchestrator (preferred group, vzAny).

<!-- section: bd-scenarios | objectives: 6.2.1 -->
## Three ways to treat a bridge domain

The behavior is chosen for each bridge domain, with two options: **L2 Stretch** and, available only with it, **Inter-Fabric BUM Traffic Allow** (Intersite BUM Traffic Allow in older releases).

| Scenario | L2 Stretch | BUM between sites | Use |
| --- | --- | --- | --- |
| Layer 3 only | Off | Off | Different subnets in each site, routed communication |
| Layer 2 without flooding | **On** | **Off** | The same subnet in both sites: **IP mobility**, disaster recovery, live migration, without extending the fault domain |
| Layer 2 with flooding | **On** | **On** | Applications that need broadcast or Layer 2 multicast, such as some clusters |

The second scenario is the strength of Multi-Site. The gateway exists in both sites, ARP requests are delivered in unicast to the known endpoint, and a broadcast storm remains in its site. Do not enable ARP flooding on the APIC for such a bridge domain: the flooded requests would stay in the site, and ARP between the sites would fail.

In the third, one spine per bridge domain is the designated forwarder. It sends a unicast copy of each BUM frame to the O-MTEP of every other site: this is **ingress replication**, and the reason why the ISN needs no multicast. **Optimized WAN Bandwidth** gives the bridge domain a multicast group from a separate range, so that the frames of others are not replicated with it. It is off for imported bridge domains.

When a subnet is stretched, both sites announce it to the WAN. Incoming traffic can arrive in the wrong site, cross the ISN and return by the other exit, which a stateful firewall refuses. The remedy is the advertisement of **host routes** by the L3Out of the site in which the endpoint is located.

> **Exam tip.** Read the requirement word by word. "Keep the IP address after recovery in the other site" means L2 Stretch without BUM. "The cluster heartbeat uses broadcast" adds Inter-Fabric BUM Traffic Allow. "Routed only" means neither.

<!-- section: combined | objectives: 6.2.1 -->
## Combining and troubleshooting

A Multi-Pod fabric can be one site of a Multi-Site domain: an active/active pair in one city, and a recovery site far away. Each pod has its own O-UTEP; the site has one O-MTEP. Two spines, in different pods, act as BGP **speakers** toward the other sites.

| Symptom | First check |
| --- | --- |
| No BGP session between sites | Routes to the EVPN router IDs, VLAN 4 subinterfaces, OSPF or BGP with the ISN |
| Sessions up, endpoints or large packets missing | MTU of the ISN |
| Session up, one EPG pair does not communicate | Contract deployed from the orchestrator, shadow objects, translation entries |
| Unicast works, broadcast does not | Inter-Fabric BUM Traffic Allow on the bridge domain |
| Sites that communicate through their L3Outs lose traffic after a first contract between sites | The shadow subnet moves the traffic of the other EPGs to VXLAN, without translation entries: do not mix the two paths |
| Template shown as out of sync | Change made directly on the APIC |

On a spine, `show dcimgr repo vnid-maps` and `show dcimgr repo sclass-maps` display the translation entries for VNIDs and class IDs.

<!-- section: key-points -->
## Key points

- One APIC cluster per site: separate change and fault domains.
- Orchestration in Nexus Dashboard deploys the common policies; it is not in the data path.
- ISN: VLAN 4 subinterfaces, OSPF or eBGP, larger MTU. **No multicast**.
- MP-BGP EVPN between spines; the receiving spine translates VNID and class ID.
- Schema = container; template = one tenant, a list of sites, the unit of deployment.
- Several sites on a template = stretched objects. A contract between site-local EPGs = shadow objects.
- L2 Stretch without BUM gives IP mobility without flooding; BUM uses ingress replication toward the O-MTEP.
- Change the objects in the orchestrator, not on the APIC.

Sources: [ACI Multi-Site Architecture White Paper](https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739609.html), [Connecting Multiple ACI Fabrics Through the Orchestration Page, Nexus Dashboard 4.3.1](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/connecting-multiple-aci-fabrics-orchestration.html), [ACI Multi-Pod White Paper](https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-737855.html); [Schemas and Application Templates, Nexus Dashboard 4.3.1](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/schemas-and-application-templates.html).
