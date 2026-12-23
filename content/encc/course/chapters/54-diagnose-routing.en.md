The tunnel is up and the application still doesn't answer: the next suspect is routing. Objective 5.2.1 asks you to diagnose BGP between an IOS XE router and a cloud network, objective 5.2.2 to diagnose OSPF, redistribution and static routes around it. The configurations are in chapters 36 and 37; if the tunnel itself is down, go back to chapters 51 to 53.

<!-- section: follow-the-route | objectives: 5.2.1, 5.2.2 -->
## Follow the route

A flow needs a route in **each direction**. The prefix of the cloud must reach the user's gateway, and the prefix of the site must reach the cloud's route table. Check the stations in order:

| Station | Command or screen | If the prefix is missing here |
| --- | --- | --- |
| BGP session | `show ip bgp summary` | Session problem |
| Received from the cloud | `show ip bgp <prefix>` | Cloud advertisement or inbound filter |
| Routing table of the edge router | `show ip route <prefix>` | A better route, or an unreachable next hop |
| Campus | `show ip route ospf` on the core | Redistribution into OSPF |
| Sent to the cloud | `show ip bgp neighbors <peer> advertised-routes` | `network`, redistribution or outbound filter |
| Cloud network | Effective routes or route table | Propagation, limits, a preferred route |

For the last line, look in AWS at the route table of the subnet and its propagation, in Azure at the effective routes of a network interface, in Google Cloud at the Cloud Router status.

> **Exam tip.** Ping from the router can succeed when users fail, because the router uses its tunnel address as the source. Test with the source address of a real user subnet.

<!-- section: bgp-session | objectives: 5.2.1 -->
## The BGP session doesn't come up

```text
R1# show ip bgp summary
BGP router identifier 10.255.10.1, local AS number 65010
Neighbor        V    AS MsgRcvd MsgSent   TblVer  InQ OutQ Up/Down  State/PfxRcd
10.20.255.4     4 65515       0       0        1    0    0 never    Active
169.254.10.1    4 64520     363     323        8    0    0 00:54:21        3
```

The last column holds a **number** when the session is established: the count of prefixes received. A **word** (Idle, Active) means that there is no session. Here, Azure has never been up.

The log usually names the cause:

| Evidence | Cause | Correction |
| --- | --- | --- |
| `2/2 (peer in wrong AS)` | `remote-as` or the ASN on the cloud side | Same values at both ends, each in its place |
| `2/3 (BGP identifier wrong)` | Duplicate router ID | `bgp router-id` |
| `multihop open delayed … (no route)` | No specific route to the peer address | Host route through the tunnel |
| `Connection refused by remote host` | The peer doesn't expect this source address | `update-source`, peer address on the cloud side |
| `%TCP-6-BADAUTH` | Password different or absent on one side | Same key at both ends |
| Active, no message | TCP port 179 filtered, wrong peer address | Access lists, addresses |

The Azure peer, 10.20.255.4, is inside the virtual network, not on the tunnel subnet. The router has only a default route, and [**a default route is never used to establish a BGP session**](https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13752-24.html). Give it a host route, and the TTL that a non-adjacent peer needs:

```text
R1(config)# ip route 10.20.255.4 255.255.255.255 Tunnel1
R1(config)# router bgp 65010
R1(config-router)# neighbor 10.20.255.4 ebgp-multihop 255
R1(config-router)# neighbor 10.20.255.4 update-source Loopback0
```

Provider rules:

- **Azure.** ASN 65515 belongs to the gateway by default and can't be reused on-premises. With APIPA peers, the on-premises router must be able to **initiate** the session. The router's BGP address must not be its public address.
- **Google Cloud.** The tunnel must be Established before the session. The same ASN at both ends gives "Local ASN conflicts with peer ASN".

> **Exam trap.** "Active" sounds healthy and isn't. A number is healthy; 0 means a session without any route received.

<!-- section: bgp-flaps | objectives: 5.2.1, 5.2.2 -->
## The session comes and goes

| Symptom | Cause | Correction |
| --- | --- | --- |
| `4/0 (hold time expired)`, small messages pass and updates don't | MTU: large packets are lost | Compare the MSS in `show ip bgp neighbors` with a DF ping, correct `ip mtu` |
| `4/0 (hold time expired)` at random | Packet loss, busy CPU | Interface counters, packet capture |
| Session closed as soon as all the prefixes are sent | Provider's prefix limit | Summarize or filter |
| `%TUN-5-RECURDOWN … recursive routing` | The route to the tunnel destination points into the tunnel | Host route through the physical interface |

**Prefix limits** are a favorite cause: the campus has grown.

| Provider | Prefixes accepted from the router | Documented effect above the limit |
| --- | --- | --- |
| [Azure VPN Gateway](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq) | 4,000 | The BGP session is dropped |
| [Google Cloud Router](https://docs.cloud.google.com/network-connectivity/docs/router/support/troubleshoot-bgp-sessions) | 5,000 per session | Session closed until somebody resets it: disable, then enable the peer |
| [AWS Site-to-Site VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html) | 100 on a virtual private gateway, 1,000 on a transit gateway | Not stated on the quota page |

Send the cloud a summary. For Google Cloud, do it **before** you enable the peer again.

**Recursive routing** appears when the cloud or the campus advertises a prefix that contains the tunnel destination. The router disables the interface for a few minutes, enables it, and learns the same route again, so the neighbors flap. Add a static host route to the tunnel destination:

```text
R1(config)# ip route 198.51.100.4 255.255.255.255 203.0.113.1
```

**Timers.** Azure uses fixed values (keepalive 60 s, hold time 180 s) and doesn't support BFD on site-to-site connections.

<!-- section: missing-routes | objectives: 5.2.1 -->
## Session up, routes missing

**Nothing is advertised to the cloud.**

| Method on the router | Condition that fails | Check |
| --- | --- | --- |
| `network 10.10.0.0 mask 255.255.0.0` | The **exact** prefix and mask must be in the routing table | `show ip route 10.10.0.0 255.255.0.0` |
| `aggregate-address` | A more specific prefix must be in the **BGP table** | `show ip bgp 10.10.0.0 255.255.0.0 longer-prefixes` |
| Route learned from another peer | Only the **best** path is advertised | `show ip bgp <prefix>` |

A site with only 10.10.1.0/24 and 10.10.2.0/24 has no route 10.10.0.0/16, so the `network` command stays silent. A static route to Null0 for the summary corrects it.

**The prefix is received but not installed.** In `show ip bgp`, two causes are visible:

- the next hop is **(inaccessible)**: a second router of the site learned the route by iBGP with the cloud's address as next hop. Configure `next-hop-self` on the router that holds the tunnel;
- **RIB-failure**: another route to the same prefix has a lower administrative distance, often a forgotten static route. `show ip bgp rib-failure` lists them.

**The cloud received it and doesn't use it.** In Google Cloud:

```text
gcloud compute routers get-status cr-europe --region=europe-west1

    destRange: 10.10.0.0/16
    nextHopIp: 169.254.10.2
    priority: 100
    routeStatus: ACTIVE
    routeType: BGP
```

`DROPPED` marks a filtered route. Prefixes above the quota of learned routes are dropped too: summarize. In Azure, a prefix **identical** to one of the virtual network is rejected; advertise a larger one. An AWS virtual private gateway takes the longest prefix first; for the same prefix, the [order](https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html) is BGP over Direct Connect, static VPN route, BGP over VPN. One exception: in the route table of the VPC, the local route beats a propagated route that overlaps it, even a more specific one.

> **Exam trap.** Cloud Router doesn't pass the routes learned from one peer to its other peers by default. Two branches connected to the same Cloud Router can both reach the VPC and not each other. The solution is a Network Connectivity Center hub, with the tunnels as hybrid spokes and site-to-site data transfer enabled.

<!-- section: wrong-path | objectives: 5.2.1 -->
## Traffic takes the wrong path

| Symptom | Cause | Correction |
| --- | --- | --- |
| Return traffic from Google Cloud uses the backup | Prepending compared only inside one Cloud Router task in the legacy mode; a route without MED counts as MED 0, the best | Set an explicit MED on **both** sessions |
| Return traffic from AWS uses the wrong tunnel | Longest prefix, type of route, AS path, MED | Compare in this order |
| One tunnel of two carries nothing toward the cloud | Only one best path installed | `maximum-paths`, identical attributes |
| No ECMP from AWS | Virtual private gateway | ECMP needs a transit gateway |
| A stateful firewall drops replies | Azure active-active doesn't guarantee the same tunnel in both directions | Prefer one tunnel with BGP attributes, or use active-standby |

Local preference and weight act on traffic that **leaves** the site, AS path and MED on what the cloud sends back.

<!-- section: ospf-redistribution | objectives: 5.2.2 -->
## OSPF and redistribution

**The campus doesn't know the cloud prefix.** Look at the origin of the route on the edge router, then at the redistribution:

| Symptom | Cause | Correction |
| --- | --- | --- |
| Edge has the BGP route, the core doesn't | No `redistribute bgp` under OSPF, or the route map denies it | Correct the route map; type `subnets` |
| Only routes learned from the second edge router by iBGP are missing | iBGP routes aren't redistributed into an IGP by default | Redistribute eBGP on each edge; `bgp redistribute-internal` only with strict filters |
| Default route missing | `redistribute static` doesn't include 0.0.0.0/0; OSPF into BGP leaves it out too | `default-information originate`; in BGP, `network 0.0.0.0` also works |
| External LSA present, route absent on the core | A distribute list | Correct the list |
| Same symptom in another area | The [forwarding address](https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13682-10.html) isn't known through an **internal** route: a summary (`area range`) or a type 3 filter on the area border router hides it | Remove the summary or the filter |

**The cloud doesn't know a campus prefix.** `redistribute ospf` into BGP takes only internal routes (intra-area and inter-area) by default. A subnet that entered OSPF as external, such as a merged company's network, stays behind. Add the types, and keep `internal`: `match external` alone excludes the internal routes. The N1 and N2 routes of an NSSA need `nssa-external`.

```text
R1(config)# router bgp 65010
R1(config-router)# address-family ipv4
R1(config-router-af)# redistribute ospf 10 match internal external 1 external 2 route-map OSPF-TO-CLOUD
```

**The path changes after an outage and doesn't come back.** With redistribution in both directions, the cloud prefix can return from OSPF into BGP. A route originated by redistribution has weight 32,768, a route received from a peer has weight 0, so the wrong one wins. Tag the routes when they enter OSPF and deny the tag on the way back, or give the eBGP neighbor a higher `weight`.

**OSPF over a tunnel to a virtual router** stays in EXSTART or EXCHANGE when the MTU differs: set the same `ip mtu` at both ends. If the neighbor is FULL but the routes are absent and the database says that the advertising router is not reachable, the network types differ: set `ip ospf network` identically.

<!-- section: static-routes | objectives: 5.2.2 -->
## Static routes

A static VPN needs the site's prefixes on the cloud side too: static routes of the AWS connection, address space of the Azure local network gateway.

| Symptom | Cause | Correction |
| --- | --- | --- |
| Tunnel interface up, cloud unreachable, no failover | The static route follows the interface, not the reachability of the cloud | IP SLA and `track` on the route |
| Backup route used permanently | Its administrative distance isn't higher than that of the main route | Raise it above 20 for eBGP, 110 for OSPF; above 110 too if the prefix can return through OSPF from a second edge router |
| New subnet unreachable from the cloud | Prefix missing on the cloud side | Add it to both ends |
| After an outage, traffic stays on the floating static route | It is redistributed into BGP, where its weight of 32,768 beats 0 | Remove `redistribute static`, advertise the summary with `network` |

> **Exam trap.** A floating static route with distance 200 works against eBGP (20) and OSPF (110), but has the same value as iBGP (200).

<!-- section: key-points -->
## Key points

- Follow the prefix in both directions: session, received, installed, campus, advertised, cloud table.
- A default route never establishes a BGP session: add a host route to the peer.
- `network … mask` needs the exact route; RIB-failure means a better administrative distance elsewhere.
- By default, OSPF into BGP takes internal routes only, and iBGP doesn't enter OSPF.

