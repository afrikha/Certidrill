BGP is the common language of the cloud gateways: Google Cloud HA VPN requires it, AWS needs it for ECMP, and Azure needs it as soon as you have two routers. This chapter covers objective 3.3.1: how to peer IOS XE with each cloud, what to filter, how to choose the path in each direction, and when ECMP works.

Topology for the chapter: R1 (AS 65010, LAN 10.10.0.0/16) has two tunnels to each of three clouds: an AWS transit gateway, Azure VPN Gateway and Google Cloud HA VPN. The tunnels are those of chapters 32 to 34. A second router, R2, comes last.

<!-- section: peering-by-cloud | objectives: 3.3.1 -->
## Peering with each cloud

The sessions are **eBGP** inside the tunnels. The provider decides most of the values:

| | AWS Site-to-Site VPN | Azure VPN Gateway | Google Cloud HA VPN | Cisco Secure Access |
| --- | --- | --- | --- | --- |
| Default ASN on the cloud side | 64512 | 65515 | None: you choose a private ASN | 32644 (64512 for older organizations) |
| Peer addresses | A /30 for each tunnel | GatewaySubnet address, or APIPA 169.254.21.0 to 169.254.22.255 | A /30 from 169.254.0.0/16 for each tunnel | 169.254.0.0/24 |
| Peer on R1's connected subnet | Yes | No, except with APIPA | Yes | Yes |
| Default timers of the cloud (keepalive, hold) | See the downloaded configuration | 60 s, 180 s (fixed) | 20 s, 60 s | Hold 90 s |
| BFD | Not on Transit Gateway Connect | Not supported | Not supported on VPN tunnels | See the provider's page |

Four rules follow from this table:

- **One ASN on your side must suit every cloud.** It has to differ from each cloud ASN. 64512 on R1 collides with the AWS default and with older Secure Access organizations. 65515 collides with Azure. If one neighbor still expects a former ASN, `neighbor 169.254.30.1 local-as 65011 no-prepend replace-as` shows this ASN to that neighbor only, and hides the real one in the AS path.
- **A peer that isn't directly connected** needs three things: a host route through the right tunnel, `update-source`, and `ebgp-multihop`. This is the normal case with Azure. AWS Transit Gateway Connect also requires multihop, with a TTL of 2 (chapter 32).
- **The default route doesn't bring up a multihop session.** IOS XE doesn't establish it if the only route to the peer is 0.0.0.0/0.
- **The hold time used is the lower of the two.** With IOS XE defaults (60 and 180 seconds), a session to Cloud Router uses 60 seconds. Without BFD, this value, together with dead peer detection, sets the failover time.

```text
R1(config)# router bgp 65010
R1(config-router)# neighbor 169.254.30.1 remote-as 64512
R1(config-router)# neighbor 169.254.30.1 description AWS transit gateway, tunnel 1
R1(config-router)# neighbor 10.20.255.4 remote-as 65515
R1(config-router)# neighbor 10.20.255.4 update-source Loopback0
R1(config-router)# neighbor 10.20.255.4 ebgp-multihop 255
R1(config-router)# neighbor 169.254.10.1 remote-as 64520
R1(config-router)# neighbor 169.254.10.1 timers 20 60
```

> **Exam trap.** Two branches in the same AS 65010, both connected to the same cloud gateway, don't learn each other's prefixes through it. Each router finds its own ASN in the AS path and drops the route. Give each site its own private ASN. An Azure gateway then passes the routes of one site to the other, except the default route.

<!-- section: advertise-filter | objectives: 3.3.1 -->
## What to advertise, what to accept

`network` advertises a prefix only if the routing table holds **exactly** that prefix and mask. To announce the summary 10.10.0.0/16 when R1 holds only /24 routes, add `ip route 10.10.0.0 255.255.0.0 Null0`, or use `aggregate-address 10.10.0.0 255.255.0.0`. The two differ when the LAN is lost: the static route keeps the prefix advertised, whereas the [aggregate](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-basic-net-0.html) needs at least one more specific route in the BGP table. Add `summary-only` to stop advertising the more specific routes.

Without a filter, R1 re-advertises to each cloud the routes that it learned from the others. R1 becomes a **transit router between clouds**, through your internet access. If you didn't plan this, filter the outbound direction on every session.

| Filter | Direction | Why |
| --- | --- | --- |
| Only your own prefixes | Out | No accidental transit between clouds |
| No default route | Out | Azure accepts it and sends **all** the internet traffic of the VNet to your site (forced tunneling). Secure Access forbids it. To send it to one neighbor on purpose, use `neighbor … default-originate` |
| Only the prefixes of this cloud | In | An error in the cloud can't attract traffic of your site |
| Maximum number of prefixes | In | Protects the memory and the routing table of R1 |

```text
R1(config)# ip prefix-list SITE-OUT seq 5 permit 10.10.0.0/16
R1(config)# ip prefix-list AZURE-IN seq 5 permit 10.20.0.0/16 le 24
R1(config)# router bgp 65010
R1(config-router)# address-family ipv4
R1(config-router-af)# network 10.10.0.0 mask 255.255.0.0
R1(config-router-af)# neighbor 10.20.255.4 activate
R1(config-router-af)# neighbor 10.20.255.4 prefix-list SITE-OUT out
R1(config-router-af)# neighbor 10.20.255.4 prefix-list AZURE-IN in
R1(config-router-af)# neighbor 10.20.255.4 maximum-prefix 100 80
```

A prefix list ends with an implicit deny, so SITE-OUT blocks everything else, the default route included. An AS-path filter list that permits only `^$` (empty path) also prevents transit: it lets out only the routes that originate in your AS. By default, `maximum-prefix` closes the session when the limit is passed, and logs a warning from 75 % of it (80 % here). `warning-only` keeps the session up, and `restart` opens it again after a delay.

The clouds have limits too ([AWS](https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html), [Azure](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq), [Google](https://docs.cloud.google.com/network-connectivity/docs/router/quotas)). Summarize before you reach them:

| Service | Prefixes accepted from your router |
| --- | --- |
| AWS VPN on a virtual private gateway | **100** |
| AWS VPN on a transit gateway | 1,000 |
| Azure VPN Gateway | 4,000; above, the session is dropped |
| Google Cloud Router | 5,000 for each peer; above, the session is reset |
| Cisco Secure Access | 10,000 for each peer; above, the session is reset and blocked |

> **Exam trap.** A site with 140 branch prefixes works on a transit gateway and fails on a virtual private gateway, although the tunnels are identical. Summarize, or move to a transit gateway.

<!-- section: path-preference | objectives: 3.3.1 -->
## Choosing the path in each direction

The two directions are independent. **You** decide how traffic leaves R1. You can only **influence** how the cloud sends traffic back.

| Goal | Tool on IOS XE | Scope |
| --- | --- | --- |
| R1 sends through tunnel 1 | Higher `weight` on that neighbor | R1 only |
| The whole site leaves through R1 | Higher **local preference**, inbound route map | All iBGP routers of the AS |
| The cloud returns through tunnel 1 | More specific prefix, AS-path prepending or MED, outbound | Depends on the cloud |

**The longest prefix comes first.** It is compared before any BGP attribute. If one path advertises 10.10.0.0/17 and the other 10.10.0.0/16, the /17 wins, whatever the AS path. To share the return traffic and keep a backup, advertise the /16 on both tunnels, 10.10.0.0/17 on Tunnel1 only and 10.10.128.0/17 on Tunnel2 only. If a tunnel fails, the /16 of the other one covers everything.

**On R1**, two BGP paths to the same prefix are compared in this order: highest weight, highest local preference, shortest AS path, lowest origin, lowest MED. Between routing sources, the administrative distance decides: eBGP (20) beats OSPF (110). To prefer an OSPF route over a private link for one prefix, enter `network 10.30.0.0 mask 255.255.0.0 backdoor`: the distance of the BGP route becomes 200, and R1 doesn't advertise the prefix.

For identical prefixes, each cloud reads the attributes differently ([AWS](https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html), [Google](https://docs.cloud.google.com/network-connectivity/docs/router/concepts/learned-routes)):

| Cloud | What decides between your paths |
| --- | --- |
| AWS | Direct Connect routes, then static VPN routes, then BGP VPN routes. Between BGP VPN routes: shortest AS path, then lowest MED |
| Azure | Shortest AS path: Azure honors prepending |
| Google Cloud | Lowest MED. In the default (legacy) best path mode, the AS path length counts only between sessions of the same Cloud Router |

At AWS, the health of a tunnel endpoint comes before any BGP attribute. AWS also sets a MED on a tunnel during the maintenance of an endpoint. If your router supports asymmetric routing, AWS advises **against** prepending on one of the two tunnels, so that this MED keeps its effect.

> **Exam trap.** Two routers of a site connect to two different Cloud Routers, and prepending has no effect in Google Cloud. In legacy mode, the AS path isn't compared between Cloud Routers. Use MED.

> **Exam trap.** On R1, MED is compared only between paths whose neighboring AS is the same. That is true for two tunnels to the same cloud, and false for paths through two providers, unless you configure `bgp always-compare-med`.

<!-- section: active-passive | objectives: 3.3.1 -->
## Active-passive between two tunnels

R1 prefers Tunnel1 to Google Cloud in both directions. For outgoing traffic, it sets the local preference. For return traffic, it sends a lower MED on Tunnel1:

```text
R1(config)# ip prefix-list SITE-OUT seq 5 permit 10.10.0.0/16
R1(config)# route-map GCP-T1-IN permit 10
R1(config-route-map)# set local-preference 200
R1(config-route-map)# route-map GCP-T1-OUT permit 10
R1(config-route-map)# match ip address prefix-list SITE-OUT
R1(config-route-map)# set metric 100
R1(config-route-map)# route-map GCP-T2-OUT permit 10
R1(config-route-map)# match ip address prefix-list SITE-OUT
R1(config-route-map)# set metric 200
R1(config-route-map)# router bgp 65010
R1(config-router)# address-family ipv4
R1(config-router-af)# neighbor 169.254.10.1 route-map GCP-T1-IN in
R1(config-router-af)# neighbor 169.254.10.1 route-map GCP-T1-OUT out
R1(config-router-af)# neighbor 169.254.11.1 route-map GCP-T2-OUT out
R1(config-router-af)# end
R1# clear ip bgp 169.254.10.1 soft
R1# clear ip bgp 169.254.11.1 soft
```

The default local preference is 100, so Tunnel2 stays in reserve. A route map also ends with an implicit deny: a prefix that matches no `permit` entry isn't advertised. The soft clear keeps the sessions open.

For Azure, replace the MED with prepending on the less preferred session:

```text
R1(config)# route-map AZ-BACKUP-OUT permit 10
R1(config-route-map)# match ip address prefix-list SITE-OUT
R1(config-route-map)# set as-path prepend 65010 65010
```

Prepend only your own ASN. This tool suits two connections, from two routers or two sites.

> **Exam trap.** A policy in one direction only creates **asymmetric routing**: traffic leaves through Tunnel1 and comes back through Tunnel2. Routing works, but a stateful firewall that sees only one direction drops the traffic. Set both directions.

<!-- section: ecmp | objectives: 3.3.1 -->
## ECMP: both ends must agree

By default, IOS XE installs **one** BGP path. `maximum-paths` allows more, but only between [equal paths](https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html):

- same weight, local preference, AS-path length, origin and MED;
- same neighboring AS, or same AS path, depending on the software release;
- same IGP metric to the next hop.

```text
R1(config)# router bgp 65010
R1(config-router)# address-family ipv4
R1(config-router-af)# maximum-paths 2
```

Two gateways with different ASNs, such as two transit gateways, don't meet the condition on the AS. Add [`bgp bestpath as-path multipath-relax`](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/iosxe/qualified-cli-command-reference-guide/m-bgp-commands.html) under `router bgp`: the AS paths then only need the same **length**.

These commands concern the traffic that R1 **sends**. For the return:

| Gateway | ECMP toward your site |
| --- | --- |
| AWS virtual private gateway | **No**: one tunnel is selected |
| AWS transit gateway | Yes, with **BGP** VPN connections. Not with static routing, and [not between different ASNs](https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html): use the same customer ASN on all the connections |
| AWS Transit Gateway Connect | Yes, between Connect peers that advertise the same prefixes with the same AS path. Not between the two BGP sessions of one peer |
| Azure active-active | Yes, over both tunnels. The bandwidth remains the one of the SKU |
| Google Cloud HA VPN | Yes, with the same MED on each session |
| Cisco Secure Access | Yes, in one network tunnel group, up to 10 tunnels |

ECMP shares **flows**, not packets, between the tunnels. A single flow never exceeds the capacity of one tunnel.

> **Exam trap.** "Double the VPN bandwidth to AWS" with a virtual private gateway: `maximum-paths` on R1 isn't enough, because AWS still returns through one tunnel. The answer is a **transit gateway** with BGP and ECMP.

<!-- section: two-routers | objectives: 3.3.1 -->
## Two routers on the site

R1 and R2 each have tunnels to the cloud and exchange their routes over iBGP. R1 is preferred. R2 sends prepended routes to the cloud, and R1 raises the local preference:

```text
R1(config)# route-map PRIMARY-IN permit 10
R1(config-route-map)# set local-preference 200
R1(config-route-map)# router bgp 65010
R1(config-router)# neighbor 10.255.10.2 remote-as 65010
R1(config-router)# neighbor 10.255.10.2 update-source Loopback0
R1(config-router)# address-family ipv4
R1(config-router-af)# neighbor 10.255.10.2 activate
R1(config-router-af)# neighbor 10.255.10.2 next-hop-self
R1(config-router-af)# neighbor 10.20.255.4 route-map PRIMARY-IN in
```

`next-hop-self` is essential: without it, R2 receives a next hop that is a tunnel address of R1, and it may have no route to it. Apply PRIMARY-IN to every cloud neighbor of R1. The local preference travels over iBGP, so R2 also sends its traffic through R1 while R1 has a route.

The LAN must follow the same choice: use HSRP or the IGP. Chapter 37 covers the redistribution of BGP into OSPF, and chapter 21 the availability targets.

<!-- section: checks | objectives: 3.3.1 -->
## Verify the result

| Question | Command |
| --- | --- |
| Is the session established, and how many prefixes arrive? | `show ip bgp summary` |
| What do I really send to this cloud? | `show ip bgp neighbors 169.254.10.1 advertised-routes` |
| Why is this path the best? | `show ip bgp 10.30.0.0/20` |
| Are both paths installed? | `show ip route 10.30.0.0` |

Check the route table of the cloud as well. Chapter 54 covers the diagnosis.

<!-- section: key-points -->
## Key points

- eBGP in each tunnel. Choose an ASN that differs from 64512, 65515 and 32644. Azure peers in GatewaySubnet need a host route and multihop.
- No BFD on Azure VPN or Google HA VPN: the hold time and dead peer detection set the failover time.
- Filter outbound on every session: only your prefixes, no default route, no transit between clouds.
- Limits: AWS 100 (virtual private gateway) or 1,000 (transit gateway), Azure 4,000, Google 5,000, Secure Access 10,000.
- The longest prefix wins before any attribute. Then AWS and Azure read the AS path, and Google Cloud mainly the MED.
- Weight and local preference act on outgoing traffic; prefix length, prepending and MED act on return traffic.
- ECMP needs `maximum-paths` on IOS XE and support on the cloud side. An AWS virtual private gateway doesn't offer it.
