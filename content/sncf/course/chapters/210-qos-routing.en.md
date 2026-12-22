Threat Defense is a router as well as a firewall: every allowed connection needs an egress interface and a next hop, and the answer to "why does this traffic leave by the wrong interface?" is found in the routing table, in a policy-based route or in a NAT rule. This chapter covers how Threat Defense chooses a path, what each routing method can do, then the QoS policy, which limits the bandwidth of traffic that access control has already accepted. ECMP zones and tracked static routes have their own chapter in the deployment module.

<!-- section: route-selection | objectives: 2.5.3 -->
## How Threat Defense chooses a route

Two different comparisons are often confused:

1. **Building the table.** When several sources offer a route to the **same prefix and length**, the lowest **administrative distance** wins; within one protocol, the lowest metric wins.
2. **Forwarding a packet.** Among the installed routes that match the destination, the **longest prefix** wins, whatever its distance. With no match, the default route is used; with no default route, the packet is dropped.

| Source | Default distance | Source | Default distance |
| --- | --- | --- | --- |
| Connected | 0 | OSPF | 110 |
| Static route, VPN route | 1 | IS-IS | 115 |
| EIGRP summary | 5 | RIP | 120 |
| External BGP | 20 | EIGRP external | 170 |
| Internal EIGRP | 90 | Internal and local BGP | 200 |

Selected lines from FTD1:

```text
> show route
Gateway of last resort is 203.0.113.1 to network 0.0.0.0

S*    0.0.0.0 0.0.0.0 [1/0] via 203.0.113.1, outside
C     10.1.0.0 255.255.255.0 is directly connected, inside
O     10.20.0.0 255.255.0.0 [110/20] via 10.1.0.2, 00:12:41, inside
S     10.20.8.0 255.255.248.0 [1/0] via 10.1.0.3, inside
```

The brackets hold the distance, then the metric. A packet to `10.20.9.5` goes to `10.1.0.3`: the `/21` covers `10.20.8.0` to `10.20.15.255` and is longer than the `/16`. `10.20.40.7` matches only the OSPF route.

> **Exam trap.** The static route above does not win because its distance is 1; it wins because it is more specific. An OSPF `/24` inside that `/21` would beat it.

When a better route appears, an open connection **keeps its original path** by default; if that path fails, it is torn down after the connection holddown time (15 seconds by default). With a floating connection timeout (0 by default, which means never; at least 30 seconds), it is closed after that timeout and can be rebuilt on the better path. Only interfaces of the same ECMP zone let the flow move without being torn down.

<!-- section: static-management-routes | objectives: 2.5.3 -->
## Static routes and the management routing tables

A static route on the device's **Routing** page needs an interface, one or more network objects, a **Gateway** and a **Metric** (default 1).

| Requirement | Setting |
| --- | --- |
| Default route | Network `0.0.0.0/0` or `::/0` |
| Backup for a route learned by OSPF | A **floating** static route: a metric higher than the protocol's distance, for example 200 against 110 |
| Drop traffic to a prefix without an access rule | A route to the **Null0** interface |
| A separate default route for traffic arriving from VPN tunnels that end on the device | **Tunneled** option: one per device, default route only, no ECMP |
| Remove the route when the next hop stops answering | **Route Tracking** with an SLA monitor: IPv4 only |
| Send traffic to a network of another virtual router | Route leak: select the other router's interface and leave the gateway empty |

In a routed device with bridge groups, the static route names the **BVI**; in transparent mode, it names a **member interface**.

The device has more than one table. Traffic **through** the device uses the **data** routing table. Interfaces set to management-only have their own table. The Management interface itself, which carries the connection to the Management Center, uses a separate Linux table, set with `configure network` commands and not by a static route deployed from the Management Center.

| Question | Command |
| --- | --- |
| Which route do data interfaces use? | `show route` |
| Which routes does a user-defined virtual router hold? | `show route vrf name` |
| What is the Management interface's gateway? | `show network` |
| Which extra static routes does the Management interface have? | `show network-static-routes` |

> **Exam trap.** A device that has lost the Management Center is not repaired by looking at `show route`: that command shows the data interfaces. Read `show network` and test with `ping system`, which uses the Management interface.

<!-- section: dynamic-routing | objectives: 2.5.3 -->
## Dynamic routing protocols and virtual routers

OSPF, BGP and EIGRP all require **routed** firewall mode.

| Protocol | What to know on Threat Defense |
| --- | --- |
| OSPFv2 | At most two processes per virtual router. Hello 10 s and dead 40 s by default on Ethernet; both must match the neighbor. An MTU mismatch prevents the adjacency unless MTU checking is ignored |
| OSPFv3 | IPv6 only, global virtual router only |
| EIGRP | One process per device, IPv4 only, global virtual router only. Hello 5 s, hold 15 s; the AS number must match the neighbors |
| BGP | One AS number per device, IPv4 and IPv6 address families. Keepalive 60 s, hold 180 s. An eBGP neighbor that is not directly connected needs a higher TTL (multihop) |

Two BGP details cause tickets: a neighbor stays inactive until its address is **enabled**, and BGP over a virtual tunnel interface needs a TTL greater than one. **Redistribution** is explicit: a static route or a connected network is not advertised by OSPF, EIGRP or BGP until you redistribute it or, where the protocol allows, list the network.

A **virtual router** is a separate routing table for a group of interfaces, so two departments can use the same `192.168.1.0/24`. An interface belongs to one virtual router. The **global** virtual router always exists and holds every interface you have not assigned elsewhere.

| Feature | User-defined virtual router | Global virtual router |
| --- | --- | --- |
| Static routes, OSPFv2, BGP | Yes | Yes |
| OSPFv3, EIGRP, RIP, multicast, policy-based routing | No | Yes |
| Virtual tunnel interfaces (route-based VPN) | Yes | Yes |
| Policy-based site-to-site VPN and remote access VPN | No | Yes |

- Virtual routers are not isolated by security policy: a rule with the zone **any** applies to all of them. Put the interfaces of each virtual router in their own zones, and name the source interface in NAT rules when addresses overlap.
- Route leaks are **one-way** and do not chain: connections opened **from the other side** need a second leak, and a leak from VR1 to VR2 and another from VR2 to VR3 do not connect VR1 to VR3.
- Internet access for two virtual routers with the same subnet: in each, a default route to the global outside interface without a gateway; in the global one, the default route with its gateway; and one PAT rule per inside interface, each with its own translated address.
- Traffic from the device to DNS, or to AAA servers used by VPN, leaves through the global virtual router.

> **Exam trap.** "EIGRP must run in the guest virtual router" cannot be configured. In a user-defined virtual router the dynamic protocols are OSPFv2 and BGP.

<!-- section: policy-based-routing | objectives: 2.5.3 -->
## Policy-based routing and the NAT egress interface

Policy-based routing (PBR) chooses the exit by something other than the destination: source, ports, application, user or security group tag. Typical use: a branch sends a SaaS application straight to the Internet and the rest through the VPN.

1. Create an **extended access list** object that describes the traffic. A Block entry excludes traffic from PBR; it does not drop it. One entry holds either a destination address or an application, user or SGT, not both.
2. Add a policy-based route on the **ingress** interface.
3. Under **Send To**, choose egress interfaces or a next-hop IP address.
4. With egress interfaces, choose the ordering: by order, by interface priority (lowest value first; equal values share the traffic), or by a measured value.

| Ordering | Prefers the interface with |
| --- | --- |
| Minimal Jitter, Minimal Round Trip Time, Minimal Packet Loss | The lowest measured value |
| Maximum Mean Opinion Score | The best estimated voice quality |

Measured orderings need **path monitoring** on the interfaces (ICMP or HTTP probes). Matching on an application needs DNS that crosses the firewall **in clear text** and **trusted DNS servers**: the device recognizes the application from the DNS answer, before the first packet of the connection. If clients use encrypted DNS, the rule does not match.

Limits: routed interfaces of the global virtual router only; a static virtual tunnel interface can be an egress but not an ingress, a dynamic one cannot be an egress. On a cluster, PBR cannot match an application, user or SGT. Unicast RPF drops PBR traffic, so disable it. The chosen egress still needs a valid route.

The order of decisions for a new connection is:

1. If a NAT rule selects the egress interface, that interface is used and PBR is **not** triggered.
2. Otherwise PBR is evaluated, on the first packet only.
3. Traffic that PBR does not match, or for which no valid egress is available, follows the routing table.

NAT uses the destination interface named in the rule. For an **identity NAT** rule (the usual VPN exemption), **Perform Route Lookup for Destination Interface** makes the device consult the routing table instead.

> **Exam trap.** The route is right, `show route` proves it, and traffic still leaves by another interface: look for a NAT rule that names a destination interface, then for PBR. Neither appears in the routing table; Packet Tracer shows both.

<!-- section: qos-policy | objectives: 2.5.3 -->
## QoS policy: what it does and where it applies

The QoS policy on Threat Defense does **rate limiting** (policing): traffic above the limit is dropped. It does not reserve bandwidth.

| Fact | Consequence |
| --- | --- |
| It applies to traffic that access control **allows or trusts** | A trusted flow can still be rate limited |
| It does not apply to **fastpathed** traffic | A prefilter Fastpath rule for backups cancels their QoS limit |
| It works on **routed** interfaces | Not on a transparent firewall's interfaces, inline sets or passive interfaces |
| It does not support site-to-site VPN and VTI interfaces, or interfaces in an ECMP zone | Limit the traffic elsewhere, for example on the inside interface |
| One deployed QoS policy per device | Put all the rules of a device in the same policy |

> **Exam trap.** To exempt a trusted flow from deep inspection **and** keep its rate limit, use a **Trust** rule in the access control policy. **Fastpath** removes both.

<!-- section: qos-rules | objectives: 2.5.3 -->
## QoS rules: interfaces, directions and limits

Rules are evaluated top-down and the first match applies. Traffic that matches no rule is not limited. Each rule has:

- **Apply QoS On**: the interfaces in the source interface objects or those in the destination interface objects. The chosen side needs a zone or interface group; it cannot stay "any".
- **Traffic Limit Per Interface**: a **Download Limit** and an **Upload Limit** in **megabits** per second. The default is **Unlimited**.
- Conditions: networks, users, applications, ports, URLs, security group tags. An application condition needs an enabled detector.

Three points decide most questions:

- Direction is relative to the **connection initiator**. When an inside user fetches a file from the Internet, the file is download. When an Internet client fetches a file from your published server, the file is also download, although it leaves your network.
- The limit applies to **each** interface separately. A rule at 100 Mbps on a zone with two interfaces allows 100 Mbps on each, up to 200 Mbps in total; there is no aggregate limit.
- A limit **higher than the interface's maximum throughput** has no effect: the traffic is not rate limited.

Example: limit video streaming for users behind FTD1, but not for the training room (`10.1.50.0/24`).

| Order | Source network | Application | Apply QoS On | Download | Upload |
| --- | --- | --- | --- | --- | --- |
| 1 | `10.1.50.0/24` | Streaming filter | Destination: outside zone | Unlimited | Unlimited |
| 2 | `10.1.0.0/16` | Streaming filter | Destination: outside zone | 50 | 10 |

In the opposite order, the training room would match the `/16` first and be limited.

There is no logging option in a QoS rule. To see its effect, enable logging at the **end of the connection** in the access control rule that handles the traffic: the connection event then shows how much traffic was dropped and which QoS policy and rule applied. On the CLI, `show service-policy police` shows the policing counters.

<!-- section: key-points -->
## Key points

- Administrative distance chooses between sources for the same prefix; the longest prefix chooses the route for a packet.
- Floating static route: metric above the distance of the dynamic protocol. Route tracking is IPv4 only. Null0 drops.
- `show route` covers data interfaces; the Management interface uses `show network` and `ping system`.
- User-defined virtual routers run static routes, OSPFv2 and BGP. OSPFv3, EIGRP, PBR, remote access VPN and policy-based VPN stay in the global virtual router. Leaks are one-way.
- PBR acts on the ingress interface and the first packet; application matching needs clear-text DNS through the firewall and trusted DNS servers; a NAT rule that sets the egress prevents PBR.
- QoS polices allowed or trusted traffic on routed interfaces; never fastpathed traffic, VPN or VTI interfaces.
- QoS limits are in Mbps, per interface and per direction, seen from the connection initiator; no match means no limit.
