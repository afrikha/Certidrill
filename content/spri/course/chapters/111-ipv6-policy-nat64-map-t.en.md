This chapter joins two jobs of the edge router. The first is to decide what happens to an IPv6 packet: accept it, drop it, or send it somewhere other than the routing table says (1.6.d, "IPv6 policy enforcement"). The second is to translate between IPv6 and IPv4 when tunnels aren't enough: NAT64 and MAP-T (1.6.e).

Cisco's exam topics don't define "IPv6 policy enforcement". This course reads it as IPv6 access lists and policy-based routing. FlowSpec, which distributes filters in BGP, is in chapter 19.

<!-- section: ipv6-access-lists | objectives: 1.6.4 -->
## IPv6 access lists: filter without breaking IPv6

An IPv6 access list works like an IPv4 one: entries in order, the first match decides, everything else is denied at the end. It always has a name, and it uses prefix lengths.

Example: a customer owns 2001:db8:10::/48. The provider accepts only this source on the customer interface, on R1 (IOS XR):

```text
RP/0/RP0/CPU0:R1(config)# ipv6 access-list CUST-IN
RP/0/RP0/CPU0:R1(config-ipv6-acl)# 10 permit icmp any any nd-ns
RP/0/RP0/CPU0:R1(config-ipv6-acl)# 20 permit icmp any any nd-na
RP/0/RP0/CPU0:R1(config-ipv6-acl)# 30 permit ipv6 2001:db8:10::/48 any
RP/0/RP0/CPU0:R1(config-ipv6-acl)# 40 deny ipv6 any any
RP/0/RP0/CPU0:R1(config-ipv6-acl)# exit
RP/0/RP0/CPU0:R1(config)# interface GigabitEthernet0/0/0/1
RP/0/RP0/CPU0:R1(config-if)# ipv6 access-group CUST-IN ingress
RP/0/RP0/CPU0:R1(config-if)# commit
```

| Function | IOS XR | IOS XE |
| --- | --- | --- |
| Create the list | `ipv6 access-list NAME` | `ipv6 access-list NAME` |
| Apply it to an interface | `ipv6 access-group NAME ingress` or `egress` | `ipv6 traffic-filter NAME in` or `out` |
| Display it | `show access-lists ipv6` | `show ipv6 access-list` |

**Neighbor Discovery.** IPv6 has no ARP: a router finds the MAC address of its neighbor with ICMPv6 Neighbor Solicitation and Neighbor Advertisement. If a list blocks them, the link is up and nothing passes. The IOS XR guide says that each IPv6 list ends with implicit permits for these two messages, then the implicit deny. An explicit `deny ipv6 any any` comes **before** the implicit lines and hides them. That's why entries 10 and 20 are written above: they are safe on every system.

**Packet Too Big.** IPv6 routers don't fragment packets in transit. They send the ICMPv6 message "Packet Too Big" to the source. In front of servers, a list that denies all ICMPv6 breaks large transfers, although small pings work.

> **Exam trap.** "The IPv4 policy is correct, so the site is protected" is false: an IPv4 list never sees IPv6 packets. A dual-stack interface needs both lists.

<!-- section: ipv6-pbr | objectives: 1.6.4 -->
## Policy-based routing: choose the path from the source

Normal routing looks at the destination only. Policy-based routing (PBR) lets the ingress router choose a next hop from the source, the port or the packet length. Example on R2 (IOS XE): traffic from 2001:db8:20::/48 must leave through the provider 2001:db8:ff:2::1.

```text
R2(config)# ipv6 access-list FROM-LAB
R2(config-ipv6-acl)# permit ipv6 2001:db8:20::/48 any
R2(config-ipv6-acl)# exit
R2(config)# route-map LAB-EXIT permit 10
R2(config-route-map)# match ipv6 address FROM-LAB
R2(config-route-map)# set ipv6 next-hop 2001:db8:ff:2::1
R2(config-route-map)# exit
R2(config)# interface GigabitEthernet0/0/1
R2(config-if)# ipv6 policy route-map LAB-EXIT
```

| Case | What the router does |
| --- | --- |
| Packet permitted by the list, `permit` entry | Uses the `set` lines |
| Packet that matches a `deny` entry of the route map | **Routed normally**, not dropped |
| Packet that matches no entry | Routed normally |
| Next hop not usable | The `set` line is ignored |

The `set` lines are tried in a fixed order: `set ipv6 next-hop`, `set interface`, `set ipv6 default next-hop`, `set default interface`. The word **default** changes the logic: these two act only when the routing table has no explicit route to the destination.

IOS XR writes the same intention in the access list itself. This is ACL-based forwarding:

```text
RP/0/RP0/CPU0:R1(config)# ipv6 access-list LAB-EXIT
RP/0/RP0/CPU0:R1(config-ipv6-acl)# 10 permit ipv6 2001:db8:20::/48 any nexthop1 ipv6 2001:db8:ff:2::1
RP/0/RP0/CPU0:R1(config-ipv6-acl)# 20 permit ipv6 any any
RP/0/RP0/CPU0:R1(config-ipv6-acl)# exit
RP/0/RP0/CPU0:R1(config)# interface GigabitEthernet0/0/0/1
RP/0/RP0/CPU0:R1(config-if)# ipv6 access-group LAB-EXIT ingress
```

An entry can name up to three next hops, each with a tracked object. Here, the list is still an access list: without line 20, the other traffic is **dropped**.

| Symptom | Cause |
| --- | --- |
| PBR has no effect, the route map is right | It is applied to the **outgoing** interface: it belongs on the interface that receives the packet |
| Pings from the router itself don't follow the policy (IOS XE) | Packets that the router creates need `ipv6 local policy route-map` |
| The next hop is ignored | It isn't a directly connected global address known in the routing table |
| After ACL-based forwarding on IOS XR, other sources are cut | No final `permit` |

> **Exam trap.** A `deny` in a PBR route map means "don't apply the policy", never "drop the packet". To drop, use an access list on the interface.

<!-- section: nat64 | objectives: 1.6.5 -->
## NAT64: IPv6 clients, IPv4 servers

An IPv6-only host can't send a packet to an IPv4 address. With NAT64, the IPv4 server gets an IPv6 address: a prefix, then the 32 bits of the IPv4 address (RFC 6052). The translator reads them and builds an IPv4 packet.

| Prefix used | Server 198.51.100.7 (hexadecimal c633:6407) becomes |
| --- | --- |
| Well-known prefix 64:ff9b::/96 | 64:ff9b::c633:6407 |
| Provider's prefix 2001:db8:64::/96 | 2001:db8:64::c633:6407 |

The well-known prefix must not represent private IPv4 addresses: for servers in 10.0.0.0/8, use your own prefix.

**How does the client learn this address?** From **DNS64**. When a name has only an A record, the DNS64 server creates a AAAA record with the prefix. NAT64 and DNS64 are two functions: both must use the same prefix.

| Criterion | Stateful NAT64 | Stateless NAT64 |
| --- | --- | --- |
| State | One entry per flow | None: the address contains everything |
| Address of the IPv6 host | Any | Must be IPv4-translatable: it contains an IPv4 address |
| IPv4 addresses used | Shared by many hosts, with ports | One per IPv6 host |
| Who can start a session | The IPv6 side. The IPv4 side needs a static entry | Both sides |
| Two routers in parallel | The flow must stay on the router that has its state | Any router can translate any packet |

> **Exam trap.** Stateless NAT64 doesn't save IPv4 addresses. "Thousands of IPv6-only clients share a few public addresses" means **stateful**.

<!-- section: nat64-configuration | objectives: 1.6.5 -->
## Stateful NAT64 on IOS XE

```text
R2(config)# ipv6 access-list V6-CLIENTS
R2(config-ipv6-acl)# permit ipv6 2001:db8:20::/48 any
R2(config-ipv6-acl)# exit
R2(config)# interface GigabitEthernet0/0/1
R2(config-if)# nat64 enable
R2(config-if)# interface GigabitEthernet0/0/2
R2(config-if)# nat64 enable
R2(config-if)# exit
R2(config)# nat64 prefix stateful 2001:db8:64::/96
R2(config)# nat64 v4 pool PUBLIC 203.0.113.16 203.0.113.23
R2(config)# nat64 v6v4 list V6-CLIENTS pool PUBLIC overload
```

| Line | If it is missing or wrong |
| --- | --- |
| `nat64 enable` on **both** interfaces | No translation |
| `nat64 prefix stateful` | The router uses 64:ff9b::/96; clients whose DNS64 uses another prefix fail |
| Access list | Only the listed sources are translated |
| `overload` | One IPv4 address per client: the ninth client fails with this pool of eight |

`show nat64 translations` displays the entries. On IOS XR, stateful NAT64 belongs to the carrier-grade NAT service (`service-type nat64 stateful` in a `service cgn` instance), with the same two elements: an `ipv6-prefix` and an IPv4 `address-pool`.

Read the symptom in this order. The client receives no AAAA record: DNS64. It has one, but with a prefix that the router doesn't know: the prefixes differ. The address is right and no entry appears: interface, access list or route. An application fails while the web works: it writes IPv4 addresses inside its messages, which a translator doesn't change without a specific gateway.

<!-- section: map-t | objectives: 1.6.5 -->
## MAP-T: IPv4 customers across an IPv6 network

The need is the opposite one: customers still have IPv4 hosts, the provider's network is IPv6 only, and public IPv4 addresses must be shared. MAP-T (RFC 7599) translates twice:

1. the customer router (**CE**) applies NAT to the shared public address, uses only **its own ports**, then translates IPv4 to IPv6;
2. the **border router** (BR) translates IPv6 back to IPv4 toward the Internet.

The state stays in the customer router. The border router keeps none: it calculates everything from rules. It also checks that the source port belongs to the port set of the customer, and drops the packet if it doesn't.

| Element | Role |
| --- | --- |
| Basic mapping rule (BMR) | Links an IPv6 prefix, an IPv4 prefix and the port sharing. Gives each CE its IPv4 address and its ports |
| Default mapping rule (DMR) | The IPv6 prefix of the border router: represents every IPv4 destination **outside** the domain |
| Forwarding mapping rule (FMR) | Direct traffic between CEs. Optional; not supported by the IOS XE feature |
| PSID | The number of the CE's port set |

| Solution | Where is the per-flow state? | In the provider's network |
| --- | --- | --- |
| Stateful NAT64 | In the provider's router | IPv6 clients to IPv4 servers |
| MAP-T | In the customer's router | IPv4 translated to IPv6, then back |
| MAP-E | In the customer's router | IPv4 **encapsulated** in IPv6 |

> **Exam trap.** The T of MAP-T means translation, the E of MAP-E encapsulation. With MAP-T, core routers see ordinary IPv6 packets with TCP or UDP inside.

<!-- section: map-t-calculation | objectives: 1.6.5 -->
## MAP-T: configuration and calculation

Border router on IOS XE (the default mapping rule comes first):

```text
R2(config)# nat64 map-t domain 1
R2(config-nat64-mapt)# default-mapping-rule 2001:db8:b001:ffff::/64
R2(config-nat64-mapt)# basic-mapping-rule
R2(config-nat64-mapt-bmr)# ipv6-prefix 2001:db8:b001::/56
R2(config-nat64-mapt-bmr)# ipv4-prefix 198.51.100.128/28
R2(config-nat64-mapt-bmr)# port-parameters share-ratio 16 start-port 1024
```

`show nat64 map-t domain 1` then gives share ratio 16, 64 contiguous ports, start port 1024.

| Quantity | Calculation |
| --- | --- |
| Customers per IPv4 address | 16, so the PSID has 4 bits |
| Port bits | 6 (offset) + 4 (PSID) + 6 (64 contiguous ports) = 16 |
| Ports per customer | 63 blocks × 64 = 4032. Ports 0 to 1023 aren't used |
| Customers in the domain | 16 addresses × 16 = 256 |
| Prefix of each customer | 56 + 4 (IPv4 host bits) + 4 (PSID) = **/64** |

Customer with 198.51.100.130 (host bits 2) and PSID 5: its IPv6 prefix is 2001:db8:b001:25::/64. Its first ports are 1024 + 5 × 64 = 1344 to 1407, then a new block every 1024 ports: 2368 to 2431, and so on.

The CE and the border router must have the same rules. If the share ratio differs, each one calculates other ports, and the border router drops packets of valid customers. On IOS XR, the same quantities are called `sharing-ratio` and `contiguous-ports`, in a `service-type map-t-cisco` instance.

<!-- section: key-points -->
## Key points

- IPv6 lists: permit Neighbor Discovery before an explicit deny, and let Packet Too Big pass. IOS XR: `ipv6 access-group`; IOS XE: `ipv6 traffic-filter`.
- PBR acts on the receiving interface; no match or `deny` = normal routing. ACL-based forwarding on IOS XR stays a filter.
- NAT64 = IPv6 clients to IPv4 servers; DNS64 supplies the address, with the same prefix.
- Stateful: shared addresses, sessions from the IPv6 side. Stateless: one address per host, no state.
- MAP-T = IPv4 across an IPv6 network, two translations, no per-flow state in the border router.
- BMR = the customers, DMR = the outside, PSID = the port set.
