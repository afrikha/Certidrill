The gateways of AWS, Azure and Google Cloud exchange routes with BGP or use static routes. Your campus usually runs OSPF. The router that ends the tunnel therefore translates: it gives the cloud prefixes to the campus and the campus prefixes to the cloud. This chapter shows where OSPF fits, how to redistribute without loops, and how to build static routes that fail over. BGP is in chapter 36, the tunnels in chapters 31 to 35, the diagnosis in chapter 54.

Addresses used in the chapter: campus `10.20.0.0/16`, on-premises AS 65010, one VPC `10.100.0.0/16` behind a cloud gateway in AS 64512. `R1` and `R2` are the campus edge routers.

<!-- section: where-ospf-fits | objectives: 3.3.2, 3.3.3 -->
## Where OSPF, BGP and static routes fit

| Link | Routing you can use |
| --- | --- |
| IOS XE router to AWS Site-to-Site VPN | BGP or static, chosen when the connection is created |
| IOS XE router to Azure VPN Gateway | BGP, or prefixes declared on the local network gateway |
| IOS XE router to Google Cloud HA VPN | BGP only |
| IOS XE router to Google Cloud Classic VPN | Static |
| IOS XE router to a Catalyst 8000V that you host in a cloud | Anything both routers run: OSPF, BGP, EIGRP or static |

> **Exam trap.** The documentation of the native gateways offers BGP and static routes, not OSPF. An option that enables OSPF on the tunnel to one of them is wrong, however correct its syntax is. OSPF stays on the campus side, or inside a tunnel between two Cisco routers.

<!-- section: ospf-inside-tunnel | objectives: 3.3.2 -->
## OSPF inside a tunnel to a Catalyst 8000V

A static virtual tunnel interface is routable, and IPsec encrypts what the routing table sends into it. It also carries multicast, which OSPF hellos need. Here `R1` and `CLOUD1`, a Catalyst 8000V in a VPC, already have a working tunnel (chapter 31).

```text
R1(config)# interface Tunnel30
R1(config-if)# ip address 172.16.30.1 255.255.255.252
R1(config-if)# ip mtu 1400
R1(config-if)# ip ospf network point-to-point
R1(config-if)# ip ospf 10 area 0
R1(config-if)# exit
R1(config)# router ospf 10
R1(config-router)# passive-interface default
R1(config-router)# no passive-interface Tunnel30
R1(config-router)# no passive-interface GigabitEthernet0/0/1
```

```text
CLOUD1(config)# interface Tunnel30
CLOUD1(config-if)# ip address 172.16.30.2 255.255.255.252
CLOUD1(config-if)# ip mtu 1400
CLOUD1(config-if)# ip ospf network point-to-point
CLOUD1(config-if)# ip ospf 10 area 0
CLOUD1(config-if)# exit
CLOUD1(config)# ip route 10.100.0.0 255.255.0.0 10.100.1.1
CLOUD1(config)# router ospf 10
CLOUD1(config-router)# redistribute static subnets
```

What to check on the two ends:

- **Area, timers and network type** match. A mismatch between point-to-point and broadcast can leave the neighbors FULL with no routes.
- **IP MTU** matches. A mismatch leaves the neighbors stuck in EXSTART or EXCHANGE.
- **The workload prefix** gets into OSPF. The VPC doesn't run OSPF. `CLOUD1` uses a static route to the VPC router, which is the first host address of its subnet (`10.100.1.1` here), and redistributes it.
- **The physical outside interface** stays out of OSPF, so that the tunnel endpoints aren't advertised inside the tunnel.

<!-- section: bgp-into-ospf | objectives: 3.3.2 -->
## From the cloud to the campus: BGP into OSPF

`R1` learns `10.100.0.0/16` by eBGP from the cloud gateway. The campus switches run only OSPF, so `R1` redistributes. A route map filters the routes, sets the metric and adds a tag:

```text
R1(config)# ip prefix-list CLOUD seq 5 permit 10.100.0.0/16 le 24
R1(config)# route-map CLOUD-TO-OSPF permit 10
R1(config-route-map)# match ip address prefix-list CLOUD
R1(config-route-map)# set metric 10
R1(config-route-map)# set metric-type type-2
R1(config-route-map)# set tag 900
R1(config-route-map)# exit
R1(config)# router ospf 10
R1(config-router)# redistribute bgp 65010 subnets route-map CLOUD-TO-OSPF
```

Defaults that decide answers:

| Point | Default on IOS XE |
| --- | --- |
| Metric of a BGP route redistributed into OSPF | 1 (20 for static and most other sources) |
| Route type | External type 2 |
| Tag of a BGP route | The remote AS number |
| BGP routes taken | **eBGP routes only** |

The last line matters with two edge routers. If `R2` has no tunnel and learns the VPC prefix from `R1` by iBGP, its `redistribute bgp` ignores that prefix. The command `bgp redistribute-internal`, under `router bgp`, changes this. Cisco warns that it can create loops inside the AS, and asks you to allow only approved prefixes with a route map.

On a campus switch, the result is an external route that carries the tag:

```text
SW1# show ip route 10.100.0.0
Routing entry for 10.100.0.0/16
  Known via "ospf 10", distance 110, metric 10
  Tag 900, type extern 2, forward metric 2
```

If the cloud sends many prefixes, `summary-address 10.100.0.0 255.255.0.0` under `router ospf 10` on `R1` replaces them with one external route. A **stub** area refuses redistributed routes: if `R1` is in one, change the area to an [NSSA](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-cfg-0.html), which carries them as type 7 LSAs.

A default route is an alternative. `redistribute static` doesn't inject `0.0.0.0/0` into OSPF. Use `default-information originate`: it needs a default route in the table of `R1`, unless you add `always`.

> **Exam trap.** With `always`, `R1` keeps attracting the campus traffic after it has lost its own default route. Leave the keyword out when a second edge router must take over.

<!-- section: ospf-into-bgp | objectives: 3.3.2 -->
## From the campus to the cloud: OSPF into BGP

In the other direction, `redistribute ospf` under BGP takes only **internal** routes by default: intra-area (`O`) and inter-area (`O IA`).

| Routes to send to the cloud | Command under BGP |
| --- | --- |
| Intra-area and inter-area | `redistribute ospf 10` |
| Also the externals, type 1 and type 2 | `redistribute ospf 10 match internal external 1 external 2` |

```text
R1(config)# ip prefix-list CAMPUS seq 5 permit 10.20.0.0/16 le 24
R1(config)# route-map OSPF-TO-CLOUD deny 10
R1(config-route-map)# match tag 900
R1(config-route-map)# exit
R1(config)# route-map OSPF-TO-CLOUD permit 20
R1(config-route-map)# match ip address prefix-list CAMPUS
R1(config-route-map)# exit
R1(config)# router bgp 65010
R1(config-router)# address-family ipv4
R1(config-router-af)# redistribute ospf 10 match internal external 1 external 2 route-map OSPF-TO-CLOUD
```

The `match` options accumulate: a [second command](https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/5242-bgp-ospf-redis.html) with another option is added to the first one. To remove a route type, use the `no` form with that option.

**Send few prefixes.** An AWS virtual private gateway accepts 100 dynamic routes from your router on a connection, a transit gateway 1,000. An Azure VPN gateway drops the BGP session above 4,000 prefixes. When the campus is one block, advertise the summary instead of redistributing. The `network` command needs an exact match in the routing table, which a route to `Null0` provides.

```text
R1(config)# ip route 10.20.0.0 255.255.0.0 Null0
R1(config)# router bgp 65010
R1(config-router)# address-family ipv4
R1(config-router-af)# network 10.20.0.0 mask 255.255.0.0
```

`R1` still forwards by the longest match, so the OSPF subnets win over `Null0`. Packets for the unused addresses of the block are dropped, instead of following the default route. The cost: `R1` advertises the block even when it has lost the campus.

**The default route** needs an explicit action in BGP too. Redistributing OSPF doesn't inject `0.0.0.0/0` without `default-information originate`; `network 0.0.0.0` is the other method. On Azure, an advertised default route forces all the internet traffic of the virtual network to your site.

<!-- section: two-edge-routers | objectives: 3.3.2 -->
## Two edge routers: loops and path choice

With `R1` and `R2` both redistributing in both directions, a cloud route can enter OSPF on one router and come back to BGP on the other. Two things prevent this:

1. **The default match.** A cloud route is external in OSPF, and `redistribute ospf 10` alone takes no externals.
2. **The tag**, once `match external` is configured. Both routers set tag 900 on the way in and deny it on the way out. The tag travels in the OSPF external LSA, so `R2` recognizes the routes of `R1`.

The same rule covers `R1` connected to AWS and `R2` to Azure. Without the tag, `match external` on `R2` offers the AWS prefixes to Azure, and your campus becomes a transit network between two clouds. If you want that, permit those prefixes explicitly.

For the path from the campus to the cloud, the external type decides. For the same prefix, OSPF always prefers [type 1 to type 2](https://www.rfc-editor.org/rfc/rfc2328.txt), whatever the metrics, so use the same type on both routers:

| Goal | Setting |
| --- | --- |
| `R1` primary, `R2` backup | Type 2 on both, lower metric on `R1` (10 against 100) |
| Each switch uses the nearest exit | Type 1 on both, same metric: OSPF adds the internal cost. With type 2 and equal metrics, the internal cost to the edge router also decides |

`R2` itself keeps using its own tunnel: its eBGP route has an administrative distance of 20, against 110 for the OSPF route of `R1`.

> **Exam trap.** OSPF metrics steer only the traffic that leaves the campus. The return path depends on what the cloud receives: more specific prefixes or a shorter AS path (chapter 36).

<!-- section: static-both-ends | objectives: 3.3.3 -->
## Static routes: configure both ends

Static routing suits one small site, or a connection without BGP. AWS recommends BGP when the device supports it, because BGP detects a dead path. A static route on `R1` covers one direction only. The cloud needs the reverse route:

| Cloud | Where the campus prefix is declared |
| --- | --- |
| AWS, virtual private gateway | Static routes of the VPN connection, then the VPC route table, by hand or by route propagation |
| AWS, transit gateway | The transit gateway route table |
| Azure | **Address space** of the local network gateway. With BGP, any prefix entered there is added as a static route |
| Google Cloud, Classic VPN | Remote ranges of the tunnel. The console creates the routes; the command-line tool doesn't |

When a new campus subnet falls outside the declared prefixes, someone must edit the cloud side.

On `R1`, one route points to the tunnel. Host routes protect the tunnel itself: the public address of the cloud gateway must always be reached through the provider.

```text
R1(config)# ip route 203.0.113.20 255.255.255.255 198.51.100.1
R1(config)# ip route 203.0.113.36 255.255.255.255 198.51.100.1
R1(config)# ip route 10.100.0.0 255.255.0.0 Tunnel1
```

Without the host routes, a default route that points into the tunnel, or a covering prefix learned through it, sends the encapsulated packets back into the tunnel. The router then logs `%TUN-5-RECURDOWN` and disables the tunnel for a while, and the tunnel flaps.

<!-- section: static-failover | objectives: 3.3.3 -->
## Static routes: failover between two tunnels

A static route that names its interface leaves the routing table when this interface goes down. With only a next-hop address, [the route can stay](https://www.cisco.com/c/en/us/support/docs/dial-access/floating-static-route/118263-technote-nexthop-00.html), because the router may still reach this address through another route, and the backup is never used. Name the interface. To react to a failure that leaves the interface up, track something at the far end. Here each tunnel has its own probe toward the inside address of the cloud gateway:

```text
R1(config)# ip sla 100
R1(config-ip-sla)# icmp-echo 169.254.10.1 source-interface Tunnel1
R1(config-ip-sla-echo)# frequency 10
R1(config-ip-sla-echo)# exit
R1(config)# ip sla schedule 100 life forever start-time now
R1(config)# track 100 ip sla 100 reachability
R1(config-track)# exit
R1(config)# ip route 10.100.0.0 255.255.0.0 Tunnel1 track 100 tag 900
R1(config)# ip route 10.100.0.0 255.255.0.0 Tunnel2 10 track 200 tag 900
```

Operation 200 and track 200 do the same for `Tunnel2` and `169.254.20.1`. These routes replace the untracked one above.

With [`reachability`](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_iap-eot-xe.html), the object stays up when the probe answers but exceeds its threshold. With `state` instead, it goes down in this case. `delay up 60 down 30`, under `track 100`, ignores short losses and waits before the return to `Tunnel1`.

| Element | Effect |
| --- | --- |
| `track 100` | The route is installed only while object 100 is up |
| `10` after `Tunnel2` | Administrative distance: a floating route, used when the first one disappears. The default is 1 |
| Same distance on both | Both routes are installed and `R1` shares the load |
| `permanent` | The opposite of what you need: the route stays even if the interface goes down |

AWS chooses its own tunnel for the return traffic and can change it, so `R1` must accept packets on both. AWS doesn't support ECMP on connections with static routing.

**Static next to BGP.** A static route with the default distance of 1 beats the eBGP route (20) to the same prefix. A forgotten static route keeps the traffic on an old tunnel although BGP is up. As a backup of BGP, give it a distance above that of the BGP route, for example 250.

**Static into OSPF.** The campus learns the tracked route by redistribution, and loses it when the probe fails. Match the tag, so that the host routes toward the cloud gateways stay on `R1`. Put the tag on both routes: without it on the floating route, the campus loses the prefix during a failover.

```text
R1(config)# route-map STATIC-TO-OSPF permit 10
R1(config-route-map)# match tag 900
R1(config-route-map)# exit
R1(config)# router ospf 10
R1(config-router)# redistribute static subnets route-map STATIC-TO-OSPF
```

> **Exam tip.** Read what each check proves. `show ip route static` shows the installed routes, `show track 100` the state of the tracked object, `show ip sla statistics 100` the probe.

<!-- section: key-points -->
## Key points

- Native cloud gateways: BGP or static (HA VPN: BGP only). OSPF is for the campus and for tunnels between Cisco routers.
- OSPF in a tunnel: same area, timers, network type and IP MTU on both ends.
- BGP into OSPF: eBGP routes only, metric 1, external type 2. iBGP routes need `bgp redistribute-internal` and a filter.
- OSPF into BGP: internal routes only, unless you add `match external`.
- With two edge routers, set a tag on the way into OSPF and deny it on the way into BGP. Type 1 always wins over type 2.
- Neither `redistribute static` into OSPF nor `redistribute ospf` into BGP injects a default route: use `default-information originate`.
- Static routing needs the campus prefixes on the cloud side too, and a host route to the cloud gateway outside the tunnel.
- For failover, name the tunnel interface in the route, and combine IP SLA, `track` and a floating distance. Against eBGP, the backup needs a distance above 20.
