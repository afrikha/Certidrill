Direct Internet Access (DIA) lets a branch send internet-bound traffic straight out of its local transport instead of backhauling it through the overlay to a data center. In Cisco Catalyst SD-WAN, DIA is always **NAT DIA**: traffic leaves a service VPN, crosses into the transport VPN (VPN 0) and is translated by NAT on the transport interface. This chapter covers the two ways to send traffic to DIA (a NAT DIA route or a centralized data policy), the NAT options on the transport interface, the trackers that withdraw DIA when the internet path fails, regional DIA advertised through OMP, and the security features that depend on DIA.

Topology for the chapter: branch router Edge1 has its LAN in service VPN 1 (10.0.0.0/24 on GigabitEthernet2) and an internet transport `biz-internet` on GigabitEthernet3 (192.0.2.1/24, next hop 192.0.2.2) in VPN 0. Edge1 also reaches the data center over an `mpls` color.

<!-- section: dia-overview | objectives: 4.5.1 -->
## DIA design choices

| Method | What is sent to DIA | Where it is configured |
| --- | --- | --- |
| NAT DIA route | Everything that matches the route in the service VPN (usually 0.0.0.0/0) | Service VPN: NAT route (`ip nat route vrf ... global`), config group or VPN feature template |
| Centralized data policy, action NAT VPN | Only the matched traffic (applications, prefixes, DSCP) | SD-WAN Controller policy, `nat use-vpn 0` |
| Regional DIA through OMP | A hub advertises its NAT route into the overlay; spokes without their own internet exit use it | `advertise network ... interface` under OMP (CLI template) |

Benefits listed by the NAT guide: better application performance and user experience at the branch, less bandwidth consumed on the overlay and on the central site, and lower bandwidth cost. The trade-off is security: each branch becomes an internet edge, which is why DIA is usually combined with the router's zone-based firewall and UTD features, or with a cloud security service (DNS security, SIG or SSE, covered in later chapters).

> **Exam trap.** SD-WAN Manager does **not** add the NAT DIA route in the service VPN unless at least one type of NAT is enabled on a WAN interface. A DIA route with no NAT on the transport side is a configuration that never takes effect.

<!-- section: nat-on-transport | objectives: 4.5.1 -->
## NAT on the transport interface

The transport interface carries `ip nat outside`, and the service VPN gets a NAT DIA route that points into the global (VPN 0) table. The NAT guide shows this layout:

```text
Edge1(config)# interface GigabitEthernet3
ip address 192.0.2.1 255.255.255.0
ip nat outside
no shut

interface GigabitEthernet2
vrf forwarding 1
ip address 10.0.0.1 255.255.255.0
no shut

ip nat route vrf 1 0.0.0.0 0.0.0.0 global
ip route 0.0.0.0 0.0.0.0 192.0.2.2
```

In the routing table of VRF 1, the route installed this way carries the code **Nd - NAT DIA** (`show ip route vrf 1`). In configuration groups, NAT is enabled under **Transport & Management Profile > VPN 0 > Ethernet Interface > NAT**.

| NAT method | Notes |
| --- | --- |
| Interface overload | Default: PAT to the transport interface address |
| DIA pool | A pool of public addresses; addresses are picked randomly, not round-robin |
| Loopback | Translate to the address of a loopback interface |
| Multiple methods (Release 17.14.1a) | A default method plus alternatives selected with `match-interface`; IPv4 only |

Limits and defaults from the NAT guide:

- One IP address supports about **55,000 TCP and 55,000 UDP** translations; each address of a pool supports about 64,000 of each.
- Translation timeouts: **UDP 1 minute, TCP 60 minutes** by default (configurable from 1 to 8947 minutes).
- NAT chooses the exit interface per packet from the best path, then keeps the flow on the NAT session while it exits the same interface. An interface that goes down and up can move later packets to another interface.
- NAT creates translations for DIA traffic **even when the zone-based firewall drops** that traffic.
- NAT DIA does not carry non-tunnel traffic over an L3 TLOC extension.
- An address used in a NAT pool cannot also be an interface address or a static NAT mapping.

<!-- section: dia-data-policy | objectives: 4.5.1 -->
## Selective DIA with a centralized data policy

A NAT DIA route sends all matching traffic to the internet, including a private destination that has no more specific route. To send only some applications locally (for example SaaS and web traffic) while keeping the rest on the overlay, use a centralized data policy with the **NAT VPN** action. In policy groups, the NAT VPN action offers DIA Pool, DIA Interface and ByPass.

The policy defined on the SD-WAN Controller follows this layout in the NAT guide:

```text
data-policy MULTIPLE-NAT-DIA-TRAFFIC
  vpn-list VPN1
   sequence 1
    match source-data-prefix-list NAT-DIA-PREFIX-LIST
    !
    action accept
     count VPN1-TRAFFIC
     nat use-vpn 0
     nat source-dia-pool 1
   !
   default-action drop
```

`nat use-vpn 0` sends the matched traffic to the transport VPN after source NAT; `nat source-dia-pool` or `nat source-dia-interface` selects the NAT method. The policy is applied with `apply-policy site-list NAME data-policy NAME` followed by the direction `all`, `from-service` or `from-tunnel`.

| Action or setting | Effect |
| --- | --- |
| `nat use-vpn 0` | Send matched traffic to DIA |
| `nat fallback` | Routing-based alternative for traffic sent to DIA (Release 17.3.2): it can use another route when the DIA path cannot be used. GUI: NAT VPN, Fallback checkbox |
| `redirect-dns umbrella` | Send DNS requests to Umbrella; only for DIA, and needs no explicit `nat use-vpn 0` |
| Flow stickiness | On by default with a NAT DIA data policy: a flow stays on the NAT or non-NAT path of its first packet. Disable with `flow-stickiness-disable` in a CLI add-on |

> **Exam trap.** The default action of a centralized data policy is **drop**. A DIA policy that matches only SaaS prefixes and keeps `default-action drop` blocks every other flow in VPN 1, including traffic to the data center. Set the default action to accept unless blocking is intended.

> **Exam tip.** A policy applied `from-tunnel` is also applied to return DIA (underlay) traffic, not only to traffic arriving over the tunnels.

<!-- section: dia-trackers | objectives: 4.5.1 -->
## NAT DIA trackers

Without a tracker, nothing tells the router that the internet behind the provider is unreachable while its transport interface stays up, so the NAT DIA route can remain in the service VPN and attract traffic that goes nowhere. A **NAT DIA tracker** probes an endpoint with IP SLA; the source of the probes is the IP address of the transport interface to which the tracker is applied. When the probes fail or exceed the latency threshold, the router **withdraws the NAT DIA route** from the service VPN, so internet traffic follows the next route (typically the overlay default route to the data center); the route is reinstalled when the endpoint answers again.

| Parameter | Default | Range or values |
| --- | --- | --- |
| Tracker type | HTTP (endpoint IP, DNS name or API URL) | `interface` (HTTP), ICMP with `interface-icmp` (Release 17.13.1a) |
| Interval | 60 seconds (HTTP); an ICMP tracker probes every 2 seconds | 20 to 600 seconds (HTTP) |
| Multiplier | 3 | 1 to 10 |
| Threshold | 300 ms | 100 to 1000 ms |
| Tracker group | Boolean `or` | `or` or `and`; exactly two trackers per group (Release 17.7.1a) |

Rules: one tracker or one tracker group per interface; IPv6 trackers from Release 17.11.1a (API URL endpoint only); an ICMP tracker needs a host route to the endpoint through the DIA interface. With `boolean or` the group stays up while either tracker is up; with `and` both must be up.

The configuration guide shows this sequence; the exhibits below keep the guide's own interface names and addresses:

```text
Edge1# config-transaction
Edge1(config)# endpoint-tracker tracker1
Edge1(config-endpoint-tracker)# tracker-type interface
Edge1(config-endpoint-tracker)# endpoint-ip 10.1.1.1
Edge1(config-endpoint-tracker)# threshold 100
Edge1(config-endpoint-tracker)# multiplier 5
Edge1(config-endpoint-tracker)# interval 30
Edge1(config)# endpoint-tracker tracker-group1
Edge1(config-endpoint-tracker)# tracker-type tracker-group
Edge1(config-endpoint-tracker)# boolean or
Edge1(config-endpoint-tracker)# tracker-elements tracker1 tracker2
Edge1(config)# interface GigabitEthernet0/0/1
Edge1(config-if)# endpoint-tracker tracker-group1
```

Verification:

```text
Edge1# show endpoint-tracker interface GigabitEthernet1

Interface          Record Name    Status    RTT in msecs    Probe ID    Next Hop
GigabitEthernet1   tracker-t1     UP        2               1           10.1.16.13
```

```text
Edge1# show endpoint-tracker tracker-group

Tracker Name              Element trackers name    Status          RTT in msec    Probe ID
interface-tracker-group   tracker1, tracker2       UP(UP OR UP)    1,1            53, 54
```

`show endpoint-tracker records` lists threshold, multiplier, interval and tracker type for each tracker, and `show ip sla summary` shows the underlying IP SLA probes.

> **Exam trap.** A tracker does not move traffic to another internet link by itself; it removes the NAT DIA route. Where the traffic goes next depends on the remaining routes in the service VPN.

<!-- section: regional-dia-and-dependencies | objectives: 4.5.1 -->
## Regional DIA and features that depend on DIA

**Advertising the NAT route through OMP** (Release 17.5.1a, CLI template only) lets a regional hub offer its DIA exit to spokes. The hub keeps its NAT route and advertises it into OMP for the service VPN:

```text
ip nat route vrf 1 0.0.0.0 0.0.0.0 global
ip nat inside source list nat-dia-vpn-hop-access-list interface GigabitEthernet3 overload
sdwan
 omp
  address-family vrf 1
   advertise network 0.0.0.0/0 interface GigabitEthernet3
```

The spokes then learn 0.0.0.0/0 as an OMP route (code `m`) pointing to the hub, and their internet traffic exits at the hub instead of at a distant data center.

Features that **require a NAT DIA route** on the router:

| Feature | Why |
| --- | --- |
| URL filtering cloud lookups | Reputation and category lookups go to the cloud |
| Advanced Malware Protection | File reputation queries go to the cloud |
| Umbrella DNS security on the router | DNS is redirected to Umbrella resolvers over DIA |

| Symptom | Likely cause |
| --- | --- |
| DIA route missing in the service VPN | No NAT on the WAN interface, or a tracker has withdrawn the route |
| Internet works, everything else in VPN 1 is dropped | DIA data policy with `default-action drop` |
| Users lose internet although the WAN link is up | No tracker on the DIA interface |
| Spokes do not use the hub for internet | NAT route not advertised in OMP for that VPN |

<!-- section: key-points -->
## Key points

- DIA in Catalyst SD-WAN is NAT DIA: service VPN traffic crosses into VPN 0 and is translated on the transport interface (`ip nat outside`).
- Two ways in: a NAT DIA route (`ip nat route vrf 1 0.0.0.0 0.0.0.0 global`, code Nd) for all traffic, or a centralized data policy with `nat use-vpn 0` for selected traffic.
- SD-WAN Manager adds the NAT DIA route only if NAT is enabled on a WAN interface.
- NAT methods: interface overload (default), DIA pool, loopback; several methods with `match-interface` from 17.14.1a. About 55,000 TCP plus 55,000 UDP translations per address.
- Data policy default action is drop; flow stickiness is on by default; `nat fallback` gives DIA traffic a routing alternative; `redirect-dns umbrella` works only for DIA.
- NAT DIA trackers (HTTP or ICMP) withdraw the NAT route when the endpoint fails; HTTP defaults: interval 60 s, multiplier 3, threshold 300 ms; groups of two trackers with `or` (default) or `and`.
- A hub can advertise its NAT route through OMP (`advertise network 0.0.0.0/0 interface`) for regional DIA.
- URL filtering, AMP and Umbrella DNS security on the router depend on a NAT DIA route.
