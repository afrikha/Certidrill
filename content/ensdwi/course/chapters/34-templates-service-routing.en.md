On the service side, a WAN Edge router behaves like any LAN router: it offers a redundant default gateway with VRRP and peers with site routers using OSPF, BGP or EIGRP. What changes in Catalyst SD-WAN is the glue with the overlay: which routes enter OMP, which OMP routes are handed to the site, how loops are prevented, and how gateway redundancy follows the WAN state. This chapter covers ENSDWI objectives 3.5.1 to 3.5.4 through the SD-WAN Manager feature templates and the matching IOS XE CLI. Generic protocol operation (DR election, EIGRP DUAL, BGP attributes) belongs to ENCOR and ENARSI and is not repeated here.

<!-- section: template-model | objectives: 3.5.1, 3.5.2, 3.5.3, 3.5.4 -->
## Where the service-side protocols are configured

In a device template, routing protocols are additional templates attached to a VPN template:

| Template location | Protocols | Purpose |
| --- | --- | --- |
| Transport & Management VPN, Additional VPN 0 Templates | OSPF, BGP | Underlay: reach a provider or a CE router when the WAN Edge is not directly on the transport |
| Service VPN, Additional VPN Templates | OSPF, BGP, EIGRP | Service side: peer with the routers of the site |
| Service VPN, interface template (VRRP tab) | VRRP | First-hop redundancy on a LAN interface |

Each field has a scope: Default, Global (one value for all devices) or Device Specific (a value entered per device when the template is attached, from a CSV file or the attach form). EIGRP is supported only on IOS XE Catalyst SD-WAN devices and only on the service side. Anything a template does not expose is added with a CLI add-on template. With configuration groups, the same protocols are routing features of the Service Profile (for example, the EIGRP Routing feature).

| Direction | OSPF | BGP | EIGRP |
| --- | --- | --- | --- |
| Protocol into OMP by default | Intra-area and inter-area only | No | No |
| How to add it | `advertise ospf external` for external routes | `advertise bgp` | `advertise eigrp` |
| OMP into protocol by default | No | No | No |
| How to add it | Redistribute OMP in the OSPF template | `redistribute omp` | `redistribute omp metric` |

Connected and static routes also enter OMP by default.

> **Exam trap.** Redistribution between OMP and a site protocol is configured in two places: the protocol (OMP into OSPF, BGP or EIGRP) and OMP (`advertise` for the protocol into OMP). Configuring only one side gives one-way reachability.

<!-- section: vrrp | objectives: 3.5.1 -->
## VRRP with WAN-aware tracking

VRRP runs only on service-side interfaces (not in VPN 0 or VPN 512). The active router answers ARP for the virtual IP with the virtual MAC 0000.5E00.01xx, where xx is the group ID. In the VRRP tab of the Cisco VPN Interface Ethernet template:

| Field | Value |
| --- | --- |
| Group ID | 1 to 255 |
| Priority | 1 to 254, default 100; highest priority becomes primary |
| Timer | Advertisement interval in milliseconds (100 to 40950); backups elect a new primary after three missed advertisements |
| Track OMP | Fail over when the primary loses all its OMP sessions |
| Track Prefix List | Track OMP plus a list of remote prefixes; fail over immediately when all of them are lost |
| IP Address | Virtual IP, different from both routers' interface addresses |

The SD-WAN problem VRRP must solve: a router that loses every WAN control connection still has its LAN interface up, so it would remain the gateway and black-hole overlay traffic. Track OMP waits for the OMP hold timer before failing over; Track Prefix List reacts as soon as the prefixes disappear, so Cisco prefers it. The Cisco Catalyst SD-WAN Design Guide recommends configuring Track OMP or Track Prefix List only on the primary router: on both, a site-wide control outage could disable the gateway on both routers. Cisco also warns that a 100 ms timer can make VRRP fail under heavy LAN traffic.

From release 17.18.1a, Track OMP no longer shuts the VRRP group down: SD-WAN Manager sends `vrrp track omp decrement 10` instead of `vrrp track omp shutdown`. For the backup to take over, the priorities of the two routers must then differ by less than 10.

From release 17.7.1a, VRRP can also track objects (a WAN interface, a tunnel interface or a Secure Internet Gateway tunnel) and combine them in a track list. With `tloc-change increase-preference`, the router that becomes VRRP primary raises the preference of its TLOCs, so return traffic from remote sites follows the new primary (traffic symmetry):

```text
Edge1(config)# track 100 interface GigabitEthernet1 line-protocol
Edge1(config)# track 200 interface GigabitEthernet3 line-protocol
Edge1(config)# track 400 list boolean and
Edge1(config-track)# object 100
Edge1(config-track)# object 200
Edge1(config)# interface GigabitEthernet2
Edge1(config-if)# vrf forwarding 1
Edge1(config-if)# ip address 10.10.1.1 255.255.255.0
Edge1(config-if)# vrrp 1 address-family ipv4
Edge1(config-if-vrrp)# address 10.10.1.10 primary
Edge1(config-if-vrrp)# track 400 decrement 10
Edge1(config-if-vrrp)# tloc-change increase-preference 333
```

Here GigabitEthernet2 is the LAN interface, and GigabitEthernet1 and GigabitEthernet3 are the uplinks. Restrictions: only a physical uplink or a tunnel interface can be tracked (not an IP prefix as an object), a track list holds up to 16 objects, and `tloc-change increase-preference` can be set on only one VRRP group. Cisco recommends the same base TLOC preference on both VRRP routers.

```text
Edge1# show vrrp
GigabitEthernet2 - Group 1 - Address-Family IPv4
State is MASTER
State duration 37 mins 52.978 secs
Virtual IP address is 10.10.1.10
Virtual MAC address is 0000.5E00.0101
Advertisement interval is 1000 msec
Preemption enabled
Priority is 100
State change reason is VRRP_TRACK_UP
Tloc preference configured, value 333
Track object 400 state UP decrement 10
Master Router is 10.10.1.1 (local), priority is 100
Master Advertisement interval is 1000 msec (expires in 607 msec)
Master Down interval is unknown
FLAGS: 1/1
```

`show track brief` lists the tracked objects and their state.

> **Exam tip.** "The site gateway stays on a router that lost its WAN" calls for Track OMP or Track Prefix List; "remote sites keep sending return traffic to the old primary" calls for `tloc-change increase-preference`.

<!-- section: ospf | objectives: 3.5.2 -->
## OSPF template and OMP interaction

The OSPF feature template has Basic Configuration (router ID; distances for external, inter-area and intra-area routes, all 110 by default), Redistribute (protocol BGP, Connected, NAT, OMP, EIGRP or Static, with an optional route policy), Area (area 0 is mandatory; stub or NSSA, no summary, translate) and interfaces with timers (hello 10 seconds, dead 40 seconds by default), cost, network type and authentication. The template is used both on the service side and in VPN 0, where OSPF reaches a provider router when the WAN Edge is not directly connected to the transport.

SD-WAN specifics:

- OSPF intra-area and inter-area routes enter OMP automatically; external routes need `advertise ospf external`. The OSPF cost travels in OMP as the origin metric; the lowest metric is preferred, which lets remote sites prefer one of two routers at a site.
- OMP routes enter OSPF only when OMP is added under Redistribute. They become external routes with the DN bit set, so other routers do not redistribute them again.
- A WAN Edge that receives such a route with the DN bit installs it with administrative distance 252 (one more than OMP), so the overlay route wins; if OMP disappears, the OSPF route takes over.
- A PE router, or any router running OSPF in a VRF, ignores routes with the DN bit set. The Design Guide workaround is `capability vrf-lite` under the OSPF VRF configuration of that receiving router.
- Cisco recommends point-to-point network type where possible to speed up convergence.

> **Exam trap.** The DN bit is the reason a distribution switch running VRFs drops the OMP routes advertised by the WAN Edge. The fix is on the receiving switch (`capability vrf-lite`), not on the WAN Edge.

<!-- section: bgp | objectives: 3.5.3 -->
## BGP template, redistribution and loop prevention

The BGP feature template holds the AS number, router ID, Propagate AS Path, the administrative distances (external 20, internal 200), the Redistribute list (static, connected, OSPF, OMP, EIGRP, NAT) and the neighbors (remote AS, keepalive 60 seconds and hold time 180 seconds by default, EBGP multihop, password, maximum prefix, AS override, Allowas-in, send community, route policies in and out). On the service side, choose OMP under Redistribute, because OMP is not redistributed into BGP by default. In VPN 0, BGP typically peers with the provider and advertises a loopback TLOC or a TLOC extension subnet with a route policy.

The equivalent CLI on a service VPN:

```text
Edge1(config)# router bgp 100
Edge1(config-router)# address-family ipv4 vrf 100
Edge1(config-router-af)# neighbor 10.0.0.1 remote-as 200
Edge1(config-router-af)# neighbor 10.0.0.1 activate
Edge1(config-router-af)# redistribute omp
Edge1(config-router-af)# propagate-aspath
```

```text
Edge1(config)# sdwan
Edge1(config-sdwan)# omp
Edge1(config-omp)# address-family ipv4 vrf 100
Edge1(config-vrf-100)# advertise bgp
```

`redistribute omp` accepts an optional `route-map`. A route map on the BGP neighbor can also set an OMP tag (`set omp-tag`), which then appears as the `tag` attribute of the OMP route.

Loop prevention specific to SD-WAN:

| Mechanism | What it does |
| --- | --- |
| Site of Origin (SoO) extended community | Carries the site ID; OMP does not redistribute a BGP route back into the site it came from |
| `propagate-aspath` | AS path is not carried into OMP by default; this includes it so BGP routers can detect loops |
| `overlay-as` (under OMP) | Gives the overlay its own AS number in the AS path; devices with the same overlay AS do not forward routes containing it. It has no effect unless `propagate-aspath` is configured on the router that redistributes OMP into BGP |

When BGP routes enter OMP, the origin protocol and the MED travel as the origin metric (lowest preferred). Propagate Community (from 17.3.1a) carries BGP communities through OMP.

> **Exam trap.** BGP and OMP do not exchange routes in either direction by default. A BGP neighbor that is up but whose prefixes never reach remote sites is missing `advertise bgp`.

<!-- section: eigrp | objectives: 3.5.4 -->
## EIGRP template and OMP interaction

The EIGRP feature template is available for service VPNs on IOS XE Catalyst SD-WAN devices. It sets the autonomous system (1 to 65535), the networks, the redistributed protocols with an optional route policy, the interfaces (with summary addresses), authentication (MD5 or HMAC-SHA-256) and the timers: hello 5 seconds and hold 15 seconds by default.

Redistribution metrics are not template fields: Cisco documents setting them with a CLI add-on template. EIGRP is configured in named mode. OMP routes are redistributed in the address-family topology with a metric (bandwidth, delay, reliability, load, MTU), and EIGRP routes enter OMP with `advertise eigrp`:

```text
Edge1(config)# router eigrp INSTANCE1
Edge1(config-router)# address-family ipv4 unicast vrf 1 autonomous-system 100
Edge1(config-router-af)# topology base
Edge1(config-router-af-topology)# redistribute omp metric 1000000 100 255 1 1500
```

Loop prevention: OMP routes redistributed into EIGRP are external routes with the external protocol OMP-Agent. In the routing table they carry the SDWAN-Down bit and administrative distance 252, so they are never advertised back to the Controllers. When EIGRP routes enter OMP, the composite metric (bandwidth and delay) becomes the origin metric. The Design Guide recommends tuning EIGRP metrics through the delay parameter.

```text
Edge1# show eigrp address-family ipv4 vrf 1 topology 192.168.44.4/24
EIGRP-IPv4 VR(vpn) Topology Entry for AS(100)/ID(192.168.1.44)
           Topology(base) TID(0) VRF(1)
EIGRP-IPv4(100): Topology base(0) entry for 192.168.44.4/24
  State is Passive, Query origin flag is 1, 1 Successor(s), FD is 1
  Descriptor Blocks:
  192.168.1.5, from Redistributed, Send flag is 0x0
      Composite metric is (1/0), route is External
      Vector metric:
        Minimum bandwidth is 0 Kbit
        Total delay is 0 picoseconds
        Reliability is 0/255
        Load is 0/255
        Minimum MTU is 0
        Hop count is 0
        Originating router is 192.168.1.44
      External data:
        AS number of route is 0
        External protocol is OMP-Agent, external metric is 4294967294
        Administrator tag is 0 (0x00000000)
```

In `show ip route vrf 1`, OMP routes appear with code `m` and distance 251, next to EIGRP external routes (`D EX`).

<!-- section: key-points -->
## Key points

- Service-side protocols are additional templates of a service VPN; OSPF and BGP also exist for VPN 0. EIGRP is IOS XE only and service side only.
- Into OMP by default: connected, static, and OSPF intra- and inter-area routes. BGP, EIGRP and OSPF external need `advertise`. OMP enters no protocol by default.
- VRRP: priority 1 to 254 (default 100), Track OMP waits for the OMP hold timer (decrement of 10 from 17.18.1a), Track Prefix List fails over immediately; configure tracking on the primary only.
- `tloc-change increase-preference` keeps return traffic symmetric with the VRRP primary.
- OMP to OSPF: external routes with the DN bit, AD 252 on the receiving WAN Edge; VRF routers need `capability vrf-lite`.
- OMP to BGP: `redistribute omp`; loop prevention with SoO, `propagate-aspath` and `overlay-as`.
- OMP to EIGRP: `redistribute omp metric`, external protocol OMP-Agent, SDWAN-Down bit, AD 252.
