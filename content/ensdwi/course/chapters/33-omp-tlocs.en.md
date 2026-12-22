The Overlay Management Protocol (OMP) is the control protocol of the Catalyst SD-WAN overlay. It runs between each WAN Edge router and the SD-WAN Controllers (formerly vSmart), and it carries everything a router needs to forward traffic: service-side prefixes, the TLOCs that reach them, and the keys and policies that go with them. This chapter covers ENSDWI objectives 3.3.1 (configure OMP) and 3.4.1 (configure TLOCs): what OMP advertises by default, how best paths are chosen, which timers and limits matter, and how color, restrict, preference, weight and the other TLOC settings shape the tunnels.

<!-- section: omp-route-types | objectives: 3.3.1 -->
## OMP sessions and route types

OMP peering is established between system IP addresses over the DTLS or TLS control connections. A router keeps one OMP session per Controller, even when it has a control connection to that Controller on several transports. The Controller acts like a BGP route reflector: it receives routes, applies centralized control policy, and reflects them to the other routers. Routers never exchange OMP routes directly with each other.

| OMP advertisement | Content | Main attributes |
| --- | --- | --- |
| OMP route (vRoute) | A service-side prefix learned from the site (connected, static, OSPF, BGP, EIGRP and so on) | TLOC, originator system IP, origin protocol and metric, preference, site ID, tag, VPN |
| TLOC route | A transport endpoint of a router | Private and public address and port, carrier, color, encapsulation, preference, site ID, tag, weight |
| Service route | A service (firewall, IPS, application optimization) connected to the site and offered to other sites for service insertion | Originator system IP, TLOC, VPN |

An OMP route is installed in the forwarding table only if the TLOC it points to is active, that is, a BFD session is up to that TLOC.

> **Exam trap.** The OMP route "preference" (an attribute of the prefix) and the TLOC preference (an attribute of the transport endpoint) are two different steps of best-path selection. Both prefer the higher value.

<!-- section: omp-advertisement | objectives: 3.3.1 -->
## What OMP advertises and how to change it

| Route source | Advertised into OMP by default? |
| --- | --- |
| Connected, static | Yes |
| OSPF intra-area and inter-area | Yes |
| OSPFv3 intra-area and inter-area (IPv6 address family) | Yes |
| OSPF external | No, `advertise ospf external` |
| BGP | No, `advertise bgp` |
| EIGRP | No, `advertise eigrp` |
| IS-IS, LISP | No |

The opposite direction is never automatic: OMP routes are redistributed into OSPF, BGP or EIGRP only when the protocol is configured to do so (chapter 34). On IOS XE Catalyst SD-WAN devices, OMP routes have an administrative distance of 251, higher than that of the other routing protocols (iBGP is 200), so a route learned locally from the site wins over the same prefix learned through the overlay.

Advertisement is configured under `sdwan`, `omp`, per address family, either for all VRFs or for one VRF:

```text
Edge1(config)# sdwan
Edge1(config-sdwan)# omp
Edge1(config-omp)# address-family ipv4
Edge1(config-ipv4)# advertise bgp
```

```text
Edge1# config-transaction
Edge1(config)# sdwan
Edge1(config-sdwan)# omp
Edge1(config-omp)# address-family ipv4 vrf 1
Edge1(config-vrf-1)# advertise aggregate 10.0.0.0/8 aggregate-only
```

Rules that Cisco states for these commands:

- The VRF-level configuration does not override the global configuration. To advertise BGP for only some VRFs, remove `advertise bgp` from the global address family and add it under each VRF.
- `advertise aggregate` advertises the aggregate and all the more specific prefixes by default; `aggregate-only` advertises only the aggregate.
- `overlay-as` under `omp` gives OMP its own AS number, added to the AS path of BGP updates; devices sharing that overlay AS do not forward routes that already contain it. It appears in the AS path only when `propagate-aspath` is configured under BGP on the router that redistributes OMP (chapter 34).

In SD-WAN Manager, the Cisco OMP feature template (and the OMP feature of the System profile in configuration groups) exposes the same settings: advertised protocols per address family, overlay AS, number of paths advertised per prefix, ECMP limit, graceful restart and timers.

<!-- section: omp-best-path | objectives: 3.3.1 -->
## Best-path selection, send-path-limit and ECMP

When several OMP routes exist for the same prefix, the WAN Edge router (and the Controller, for the steps that apply to it) compares them in this order. The Multi-Region Fabric and affinity steps are left out here:

| Step | Rule |
| --- | --- |
| 1 | The path must be valid; an active path beats a stale one |
| 2 | Lower administrative distance (on the WAN Edge) |
| 3 | Higher OMP route preference |
| 4 | Direct path preferred over a transport gateway path (default) |
| 5 | Higher TLOC preference (on the WAN Edge) |
| 6 | Origin type: connected, static, EIGRP summary, eBGP, EIGRP internal, OSPF intra-area, OSPF inter-area, IS-IS level 1, EIGRP external, OSPF external, IS-IS level 2, iBGP, unknown |
| 7 | Lower origin metric |
| 8 | On the Controller: a path received from the edge beats the same path from another Controller |
| 9 | If the router IDs are equal, lower private IP address |

If two routes from two different sites are equal at the end, the Controller selects both.

Two limits control how many equal paths travel and get installed:

| Command (under `omp`) | Where | Default | Effect |
| --- | --- | --- | --- |
| `send-path-limit` | WAN Edge and Controller | 4 | Number of equal-cost route-TLOC tuples advertised per prefix (1 to 16 on a device; a Controller can send up to 32 to edges from 20.9.x) |
| `ecmp-limit` | WAN Edge | 4 | Number of OMP paths installed in the routing table (1 to 16) |
| `send-backup-paths` | Controller | Off | Also advertises the first non-best path |

A router with eight TLOCs and a dual-router site can produce many tuples for the same prefix; with the default limit of 4, the Controller advertises only the best four. From IOS XE Catalyst SD-WAN 17.18.2, a Controller can send one advertisement per system IP, instead of one per TLOC, to the peers that support it. It returns to one per TLOC when a control policy treats the TLOCs, colors or services differently.

> **Exam tip.** Higher send-path-limit and ECMP limit values are a prerequisite for dynamic on-demand tunnels, because spokes must receive both the direct paths and the backup paths through the hub.

<!-- section: omp-timers | objectives: 3.3.1 -->
## Graceful restart and timers

OMP graceful restart lets a router keep forwarding with its cached OMP information when it loses its Controllers, and lets a Controller keep a router's routes while the router reconnects. It is enabled by default.

| Setting | Default | Notes |
| --- | --- | --- |
| Graceful restart | Enabled | `no graceful-restart` disables it; a configuration change flaps the OMP session |
| Graceful restart timer | 43200 seconds (12 hours) | `timers graceful-restart-timer`, up to 604800 seconds (7 days) |
| Hold time | 300 seconds in current releases | `timers holdtime`; keepalive is one third of the hold time; if peers disagree, the higher value is used |
| Advertisement interval | 1 second | `timers advertisement-interval` |
| End-of-RIB (EOR) timer | 300 seconds | `timers eor-timer`, range 1 to 3600 seconds |

Each side's own timer governs how long the other side keeps its routes. If a Controller uses 300 seconds and a router 600 seconds, the Controller keeps the router's routes for 600 seconds and the router keeps the Controller's routes for 300 seconds. Rebooting the router during the outage loses the cache. Because data-plane keys also expire, the Cisco Catalyst SD-WAN Design Guide recommends an IPsec rekey timer at least twice the graceful restart timer.

```text
Edge1(config)# sdwan
Edge1(config-sdwan)# omp
Edge1(config-omp)# timers holdtime 300
Edge1(config-omp)# ecmp-limit 6
Edge1(config-omp)# send-path-limit 14
```

> **Exam trap.** The default hold time changed across releases (60, 300 and 5400 seconds have each been the default at some point). Graceful restart is the mechanism that keeps traffic flowing when the Controllers are unreachable, not a long hold time.

<!-- section: omp-verify | objectives: 3.3.1 -->
## Verifying OMP routes

`show sdwan omp peers` lists the OMP sessions, `show sdwan omp summary` the counters, and `show sdwan omp routes` the routes with status codes: C chosen, I installed, Red redistributed, Rej rejected, L looped, R resolved, S stale, Inv invalid, U TLOC unresolved, IA on-demand inactive. A detailed entry shows the attributes, as in this Cisco example of a BGP route redistributed into OMP with a tag:

```text
Edge1# show sdwan omp routes 10.0.0.0/8
---------------------------------------------------
omp route entries for vpn 100 route 10.0.0.0/8
---------------------------------------------------
               RECEIVED FROM:
peer            172.16.0.0
path-id         470777
label           1002
status          C,I,R
loss-reason     not set
lost-to-peer    not set
lost-to-path-id not set
    Attributes:
     originator       10.0.0.1
     type             installed
     tloc             172.16.0.1, mpls, ipsec
     ultimate-tloc    not set
     domain-id        not set
     overlay-id        1
     site-id          1
     preference       not set
     tag              10000
     origin-proto     eBGP
     as-path          not set
     unknown-attr-len not set
```

A route with `C,I,R` was chosen, installed and has a resolved TLOC. A route that is received but not installed (status without `I`) usually points to a TLOC with no BFD session, or exceeds the ECMP limit.

<!-- section: tloc-attributes | objectives: 3.4.1 -->
## TLOC identity: system IP, color and encapsulation

A TLOC is the tuple system IP, color, encapsulation. The system IP (`system-ip` under `system`) identifies the router; the color names the transport; the encapsulation is IPsec or GRE.

| Color group | Colors | Addresses used between two TLOCs |
| --- | --- | --- |
| Private | `mpls`, `metro-ethernet`, `private1` to `private6` | Private addresses when both TLOCs have private colors |
| Public | `3g`, `biz-internet`, `blue`, `bronze`, `custom1` to `custom3`, `default`, `gold`, `green`, `lte`, `public-internet`, `red`, `silver` | Public (post-NAT) addresses as soon as one side has a public color |

Two routers at the same site with public colors use their private addresses toward each other. The `carrier` setting (`carrier1` to `carrier8`, default `default`) refines this for private colors behind NAT: same carrier, private addresses; different carriers, public addresses.

A color can be assigned to only one tunnel interface per router. When no color is configured, the TLOC uses color `default`.

<!-- section: tloc-config | objectives: 3.4.1 -->
## Configuring TLOC behavior: restrict, preference, weight and more

```text
Edge1(config)# sdwan
Edge1(config-sdwan)# interface GigabitEthernet1
Edge1(config-interface-GigabitEthernet1)# tunnel-interface
Edge1(config-tunnel-interface)# color mpls restrict
Edge1(config-tunnel-interface)# encapsulation ipsec weight 10
Edge1(config-tunnel-interface)# hello-interval 1000
Edge1(config-tunnel-interface)# hello-tolerance 12
Edge1(config-tunnel-interface)# max-control-connections 1
```

| Setting | Default | Effect |
| --- | --- | --- |
| `restrict` (with `color`) | Off | The TLOC builds tunnels only to remote TLOCs of the same color |
| Tunnel group (Groups field) | None | A TLOC with a group ID builds tunnels only to TLOCs with the same group ID or with no group |
| TLOC preference (IPSEC Preference, GRE Preference fields) | 0 | Higher preference wins in OMP best-path; remote sites send traffic to that TLOC |
| `weight` (with `encapsulation`) | 1 | Load sharing between TLOCs of equal preference: weights 10 and 1 give about 10 flows to 1 |
| `max-control-connections` | Maximum OMP sessions | 0 means no control connection on this TLOC (data only) |
| `hello-interval`, `hello-tolerance` | 1000 ms, 12 s | Control connection hellos; tolerance at least twice the interval |
| `last-resort-circuit` | Off | The circuit stays dormant and carries traffic only when the other tunnel interfaces fail; switching back waits 7 seconds |
| `low-bandwidth-link` | Off | On a spoke with a link such as LTE, sends all BFD and control hellos at the same time to save radio use |
| `port-hop` | On | Behind NAT, rotates through the base ports (12346, 12366, 12386, 12406, 12426) when a connection attempt fails. From 17.18.1a, the Port Hop field of SD-WAN Manager is deprecated in favor of Full Port Hop (off by default) |
| `vmanage-connection-preference` | 5 | Which TLOC carries the connection to SD-WAN Manager; 0 never |

TLOC preference is set in SD-WAN Manager, with the IPSEC Preference and GRE Preference fields of the interface template or configuration group feature (range 0 to 4294967295).

> **Exam trap.** Weight balances traffic only between TLOCs that already tie on preference. A TLOC with preference 100 and weight 1 still takes all the traffic away from a TLOC with preference 0 and weight 255.

<!-- section: tloc-verify | objectives: 3.4.1 -->
## Verifying TLOCs

`show sdwan omp tlocs` lists every TLOC the router has learned, with its addresses, ports and BFD status. This Cisco example shows two remote routers, each with an lte and a 3g TLOC learned from two Controllers:

```text
Edge1# show sdwan omp tlocs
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
                                                                                                                                       PUBLIC           PRIVATE          
                                                                    PSEUDO                   PUBLIC                   PRIVATE  PUBLIC  IPV6    PRIVATE  IPV6     BFD     
TLOC IP          COLOR            ENCAP  FROM PEER        STATUS    KEY     PUBLIC IP        PORT    PRIVATE IP       PORT     IPV6    PORT    IPV6     PORT     STATUS  
-------------------------------------------------------------------------------------------------------------------------------------------------------------------------
172.16.254.1     lte              ipsec  172.16.254.1     C,I,R     1       10.102.2.2       12366   10.102.2.2       12366    ::      0       ::       0        -       
                                         172.16.255.132   C,R       1       10.102.2.2       12366   10.102.2.2       12366    ::      0       ::       0        -       
172.16.254.1     3g               ipsec  172.16.254.1     C,I,R     1       10.101.2.2       12366   10.101.2.2       12366    ::      0       ::       0        -       
                                         172.16.255.132   C,R       1       10.101.2.2       12366   10.101.2.2       12366    ::      0       ::       0        -       
```

`show sdwan omp tlocs detail` adds the encryption parameters of each TLOC, and `show sdwan control local-properties` shows the local TLOCs with their settings.

<!-- section: key-points -->
## Key points

- OMP runs between system IPs, one session per Controller; the Controller reflects OMP routes, TLOC routes and service routes.
- Connected, static and OSPF internal routes enter OMP by default; OSPF external, BGP and EIGRP need `advertise`; OMP never enters another protocol by default.
- OMP routes have administrative distance 251 on IOS XE; an OMP route is installed only if its TLOC has a BFD session up.
- Best path: validity, administrative distance, higher OMP preference, direct over transport gateway, higher TLOC preference, origin type, lower metric.
- `send-path-limit` and `ecmp-limit` default to 4; graceful restart is on, timer 43200 seconds.
- A TLOC is system IP, color, encapsulation; private colors pair on private addresses, any public color forces public addresses.
- `restrict` limits tunnels to the same color; preference picks the TLOC, weight shares load among TLOCs of equal preference.
