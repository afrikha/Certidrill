Multicast in Catalyst SD-WAN keeps the protocols the site already knows (PIM and IGMP) and replaces the WAN part of the tree with OMP signaling and replicators. ENSDWI objective 3.6.1 asks you to **describe** this support: which roles a WAN Edge router can play, how receiver interest and sources are signaled through the SD-WAN Controllers, what a replicator does, how rendezvous points are discovered, and which limits apply. Configuration details are kept to what helps recognize a correct design.

<!-- section: multicast-model | objectives: 3.6.1 -->
## The overlay multicast model

The Cisco Catalyst SD-WAN multicast overlay:

- extends PIM Source-Specific Multicast (PIM-SSM) across the overlay using OMP;
- integrates PIM Sparse Mode (PIM-SM) in the customer VPNs with OMP in the overlay, building on IOS XE MVPN, and uses replicators to optimize the distribution tree;
- accepts IGMPv2 and IGMPv3 reports from hosts and advertises the receivers' interest to remote routers with OMP, so joins and prunes are dynamic.

| Side | What the WAN Edge router does |
| --- | --- |
| Service side (VPN 1 and up) | Acts as a native PIM router: forms PIM neighborships with local routers, receives IGMP reports from hosts, can be the first hop router (directly connected source), the last hop router or the RP for the site |
| Transport side (overlay) | Sends multicast autodiscover routes and multicast service routes to the Controllers through OMP; forwards multicast traffic in the IPsec or GRE tunnels |

PIM is not configured in VPN 0 (transport) or VPN 512 (management): the overlay does not run PIM between WAN Edge routers. Both PIM-SSM and Any Source Multicast (ASM) are supported in the service VPNs.

Multicast uses the same tunnels as unicast. The data-plane encryption is AES-256-GCM, with a fallback to AES-256-CBC for multicast traffic according to the Cisco Catalyst SD-WAN Design Guide. Cisco also requires at least one unicast route whose next hop is a WAN Edge router in the routing table for multicast traffic to be forwarded.

> **Exam trap.** "Enable PIM on the WAN interfaces so the routers can form neighborships across the overlay" is never the answer. PIM stays on the service side; OMP carries the multicast state between sites.

<!-- section: omp-signaling | objectives: 3.6.1 -->
## OMP signaling: autodiscover routes and service routes

Two kinds of multicast information travel in OMP:

| OMP information | Sent by | Content | Use |
| --- | --- | --- | --- |
| Multicast autodiscover route | Every PIM-enabled WAN Edge | Whether the router is a replicator and its local threshold | Lets every router learn the replicators of its VPN |
| Multicast service route | A WAN Edge that received a PIM join or IGMP report | Group, source (or RP for a shared-tree join) and RP | The Controller forwards the join toward the router that connects to the source or the RP |

The flow for a receiver at a branch:

1. A host sends an IGMP report; the branch WAN Edge (or a local PIM router) creates the join.
2. The WAN Edge advertises a multicast service route in OMP; the Controller relays it toward the WAN Edge that serves the source or the RP, through a replicator when one is used.
3. Traffic flows from the source site to the replicator, which copies it to every interested WAN Edge, which forwards it on the service side.

On a router, these routes are visible with `show sdwan omp multicast-auto-discover` and `show sdwan omp multicast-routes`. In this Cisco example, the router 172.16.255.16 originates its own autodiscover route (`C,Red,R`) and learns those of the other multicast routers from two Controllers:

```text
Edge1# show sdwan omp multicast-auto-discover
Code:
C   -> chosen
I   -> installed
Red -> redistributed
Rej -> rejected
L   -> looped
R   -> resolved
S   -> stale
Ext -> extranet
Inv -> invalid
ADDRESS       SOURCE                                 
FAMILY   VPN  ORIGINATOR     FROM PEER      STATUS   
-----------------------------------------------------
ipv4     1    172.16.255.11  172.16.255.19  C,I,R    
                             172.16.255.20  C,I,R    
         1    172.16.255.14  172.16.255.19  C,I,R    
                             172.16.255.20  C,I,R    
         1    172.16.255.15  172.16.255.19  C,I,R    
                             172.16.255.20  C,I,R    
         1    172.16.255.16  0.0.0.0        C,Red,R  
         1    172.16.255.21  172.16.255.19  C,I,R    
                             172.16.255.20  C,I,R    
```

The multicast routes show a shared-tree join, `(*,G)`, for group 225.0.0.1 toward the RP 10.20.25.18:

```text
Edge1# show sdwan omp multicast-routes
Code:
C   -> chosen
I   -> installed
Red -> redistributed
Rej -> rejected
L   -> looped
R   -> resolved
S   -> stale
Ext -> extranet
Inv -> invalid
ADDRESS              SOURCE                                                                                
FAMILY   TYPE   VPN  ORIGINATOR     DESTINATION    GROUP      SOURCE   FROM PEER      RP           STATUS  
-----------------------------------------------------------------------------------------------------------
ipv4     (*,G)  1    172.16.255.14  172.16.255.16  225.0.0.1  0.0.0.0  172.16.255.19  10.20.25.18  C,I,R   
                                                                       172.16.255.20  10.20.25.18  C,I,R
```

<!-- section: replicators | objectives: 3.6.1 -->
## Replicators

Without replication help, the router with a local source (or the RP) would send one copy of the stream for each remote receiver site over its own WAN links. A replicator receives the stream, replicates it and forwards it to the other WAN Edge routers with receivers in the same VPN. It is typically a router at a colocation site or at a site with high-speed WAN connections, and it does not need PIM interfaces of its own.

Rules to remember:

- At least one replicator is mandatory in an overlay multicast configuration. The role is set per VRF, and a replicator serves only its own VPN.
- Replicators advertise themselves with multicast autodiscover routes; the Controllers pass their location to the PIM-enabled routers, and replicator selection can use geographic location (GPS).
- Two IOS XE Catalyst SD-WAN devices at the same site must both be configured as replicators for traffic to flow.
- With Auto-RP, the replicator should be the Auto-RP mapping agent.

```text
Edge1(config)# sdwan multicast address-family ipv4 vrf 1 replicator threshold 7500
```

In SD-WAN Manager, the same settings are in the Multicast feature (Service Profile of a configuration group, from release 17.11.1a) or the Multicast feature template of a service VPN: Local Replicator, Threshold and SPT Only.

> **Exam tip.** A replicator is an SD-WAN role, not a PIM role. If a question asks which component copies a stream once per receiving site across the overlay, the answer is the replicator, not the RP.

<!-- section: rendezvous-points | objectives: 3.6.1 -->
## Rendezvous points and RP discovery

For ASM, the root of the shared tree is a rendezvous point. In Catalyst SD-WAN, the RP can be a WAN Edge router or a non-SD-WAN router of the local site. When sources and receivers are in the same site, the RP must be in that site too.

| RP discovery | SD-WAN specifics |
| --- | --- |
| Static RP | RP address per group range (ACL); Override gives the static mapping precedence when a dynamic mapping conflicts |
| Auto-RP and Auto-RP proxy | RP-to-group mappings are propagated to local PIM routers and across the overlay to remote sites of the same VPN; the replicator should be the mapping agent; Cisco requires Auto-RP to be disabled in SPT-only mode |
| PIM BSR (from 17.5.1a) | Every site needs its own RP; SPT-only mode is mandatory on all sites for streams that cross sites; not supported with hub-and-spoke multicast; cannot coexist with Auto-RP |

SPT-only mode (`spt-only` under `sdwan multicast address-family ipv4 vrf 1`, or SPT Only in the Multicast feature) ensures that the RPs communicate with each other using the shortest-path tree. The PIM template also has an SPT Threshold (in kbps): configuring it keeps traffic on the shared tree through the RP until the rate is reached.

```text
Edge1# show platform software sdwan multicast remote-nodes vrf 1                                         
Multicast SDWAN Overlay Remote Nodes (* - Replicator):                            
                                           Received                Sent           
                 SPT-Only               (X,G)      (S,G)      (X,G)      (S,G)    
 System IP       Mode         Label   Join/Prune Join/Prune Join/Prune Join/Prune 
 172.16.255.11   Yes          1003        0/0        0/0        0/0        0/0    
 172.16.255.14   Yes          1003        0/0        0/0        1/0      10/10    
 172.16.255.16   Yes          1003        0/0        0/0        0/0        0/0    
 172.16.255.21   Yes          1003        0/0        0/0        0/0        0/0    
```

This output confirms that every remote multicast node runs in SPT-only mode and counts the joins and prunes exchanged with each of them; replicators are marked with an asterisk.

MSDP (from 17.11.1a) lets a WAN Edge acting as RP exchange source information with RPs in non-SD-WAN PIM domains. It converts Source Active messages to OMP routes and back, needs `spt-only` and `msdp-interworking` under `sdwan multicast address-family ipv4 vrf 1`, and is configured with a CLI template only. MSDP peers must be at the same site: the two WAN Edge routers of a dual-homed site do peer with each other, with a Source Active filter to prevent loops, but MSDP never runs between SD-WAN sites. Anycast RP on SD-WAN routers is not supported.

<!-- section: service-side-config | objectives: 3.6.1 -->
## Service-side building blocks

The service side uses standard IOS XE multicast commands in the service VRF. The Cisco sample configuration for a router that is RP and mapping agent:

```text
Edge1(config)# ip multicast-routing vrf 1 distributed
Edge1(config)# ip pim vrf 1 autorp listener
Edge1(config)# ip pim vrf 1 send-rp-announce Loopback1 scope 12 group-list 10
Edge1(config)# ip pim vrf 1 send-rp-discovery Loopback1 scope 12
Edge1(config)# ip pim vrf 1 ssm default
Edge1(config)# interface GigabitEthernet0/0/2
Edge1(config-if)# vrf forwarding 1
Edge1(config-if)# ip pim sparse-mode
Edge1(config-if)# ip igmp version 3
```

PIM and IGMP must be configured in every VPN that carries multicast. ACLs that restrict RP selection cannot be created in the PIM feature template; Cisco requires a CLI add-on template for them.

<!-- section: restrictions | objectives: 3.6.1 -->
## Restrictions and design limits

| Not supported | Consequence |
| --- | --- |
| IPv6 multicast in the overlay or underlay | Overlay multicast is IPv4 only |
| Dynamic BFD tunnels for multicast | Multicast never triggers an on-demand tunnel |
| Multicast with asymmetric unicast routing | The reverse path must match the unicast path |
| Data policy matching multicast | Data policies match only unicast; use `default-action accept` so multicast passes |
| Bidirectional PIM | Not supported in hub-and-spoke or full-mesh deployments |
| vEdge in roles other than last hop router | IOS XE devices can be first hop, last hop, RP and replicator |

Multicast over a hub-and-spoke overlay (from 17.15.1a) has its own rules: RP and replicator on hub sites only, the `spoke` command under the multicast address family of each spoke, configuration through CLI add-on templates only, no on-demand tunnels between spokes, centralized control policy only, and no MSDP. Multicast over TLOC extension and multicast application-aware routing are supported from 17.3.2.

<!-- section: key-points -->
## Key points

- PIM-SM, PIM-SSM and IGMPv2/v3 run on the service side; OMP carries multicast state between sites; no PIM in VPN 0 or VPN 512.
- Multicast autodiscover routes advertise replicators and thresholds; multicast service routes carry joins toward the source or RP.
- At least one replicator is mandatory; two IOS XE routers at one site must both be replicators; with Auto-RP, the replicator should be the mapping agent.
- RP discovery: static, Auto-RP (and proxy) or BSR; BSR needs an RP per site and SPT-only everywhere, and cannot coexist with Auto-RP.
- MSDP connects non-SD-WAN domains and runs only between routers of one site, never between SD-WAN sites; no Anycast RP, no IPv6, no Bidir PIM, no dynamic BFD tunnels for multicast.
- Data policies do not match multicast: keep `default-action accept`.
