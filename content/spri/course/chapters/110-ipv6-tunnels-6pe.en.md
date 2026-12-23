Two IPv6 sites must talk, and the network between them only forwards IPv4. Three answers are in the exam: a static IPv6-in-IPv4 tunnel (1.6.a), the 6to4 tunnel that builds itself from the address (1.6.b), and 6PE, which uses the MPLS core of a provider (1.6.c). The exam verb is "Describe": know what each one puts in the packet, who must be changed, and what limits it.

All three connect IPv6 to IPv6. If one end speaks only IPv4, the answer is translation (chapter 111).

<!-- section: choosing | objectives: 1.6.1, 1.6.2, 1.6.3 -->
## Three ways to cross an IPv4 network

| Criterion | Static tunnel | 6to4 | 6PE |
| --- | --- | --- | --- |
| Added in front of the IPv6 packet | IPv4 header, protocol 41 | IPv4 header, protocol 41 | Two MPLS labels, **no** IPv4 header |
| How the far end is found | Written in the configuration | Extracted from the IPv6 destination address | BGP next hop, and an LSP to it |
| Shape | Point-to-point | Point-to-multipoint | Any to any, between provider edge routers |
| IPv6 prefix of the sites | Any | 2002::/16, derived from an IPv4 address | Any |
| Who changes | The two ends | The border routers | The PE routers. P and customer routers don't change |
| Middle of the network | Any IPv4 network that lets protocol 41 pass | The same | An MPLS core |
| Status | In use, for a few links | **Outdated**: never choose it for a new design | In use at providers |

Decide with the requirement:

- two or three stable sites, any IPv4 provider: static tunnel;
- a provider with an MPLS core that must offer IPv6 to many customers without touching the core: 6PE;
- the same, with one separate routing table per customer: 6VPE, which adds VRFs. 6PE works in the **global** table.

<!-- section: static-tunnels | objectives: 1.6.1 -->
## Static IPv6-in-IPv4 tunnels

A manual tunnel is a permanent link between two routers. Both ends are dual stack. The interface has an IPv6 address; its source and destination are IPv4 addresses. Example on IOS XE, between R1 (192.0.2.1, site 2001:db8:1::/48) and R2 (198.51.100.7, site 2001:db8:2::/48):

```text
R1(config)# ipv6 unicast-routing
R1(config)# interface Tunnel0
R1(config-if)# ipv6 address 2001:db8:ff::/127
R1(config-if)# tunnel source 192.0.2.1
R1(config-if)# tunnel destination 198.51.100.7
R1(config-if)# tunnel mode ipv6ip
R1(config-if)# exit
R1(config)# ipv6 route 2001:db8:2::/48 Tunnel0
```

R2 mirrors it: address 2001:db8:ff::1/127, source and destination exchanged, route to 2001:db8:1::/48.

| Line | Role |
| --- | --- |
| `tunnel mode ipv6ip` | IPv6 is the passenger, IPv4 the transport. Nothing else can be carried |
| `tunnel source` | A local IPv4 address, or an interface that has one |
| `tunnel destination` | The other end. It must be reachable **in IPv4** |
| `ipv6 route` | The tunnel is only a link: without a route, no site traffic enters it |

**Compared with GRE.** Without a `tunnel mode` line, IOS XE builds a GRE tunnel. GRE also carries IPv6, and other protocols such as the CLNS packets of IS-IS; its header is 4 bytes longer. Choose `ipv6ip` for IPv6 only, GRE if IS-IS or IPv4 must cross the same tunnel.

<!-- section: static-tunnel-faults | objectives: 1.6.1 -->
## What goes wrong in a static tunnel

| Symptom | Cause | Evidence |
| --- | --- | --- |
| Nothing crosses, IPv4 ping between the ends works | A filter on the path blocks **IP protocol 41** | The access list permits TCP, UDP and ICMP only |
| Nothing crosses, configurations look alike | One end uses `ipv6ip` (protocol 41), the other the default GRE (protocol 47) | `tunnel mode` missing on one side |
| Tunnel ends ping each other in IPv6, sites don't | No IPv6 route through the tunnel, on one side or both | `show ipv6 route` |
| Small packets pass, large transfers stop | MTU | See below |

**MTU.** The IPv4 header takes 20 bytes. On a path of 1500 bytes, 1480 bytes remain for the IPv6 packet: 1500 - 20. IPv6 routers don't fragment packets in transit; the router that can't forward one sends an ICMPv6 "Packet Too Big" message to the source. If a filter drops these messages, the source never learns the right size: the session opens, then large packets disappear.

IPv6 requires 1280 bytes on every link. RFC 4213 asks for a default tunnel MTU between 1280 and 1480 bytes.

**Security.** The tunnel doesn't encrypt or authenticate. RFC 4213 asks the receiving end to check that the outer source address is the configured one, which stops simple injection only. If the path isn't trusted, protect it with IPsec.

> **Exam trap.** For IPv6, the whole tunnel is **one hop**: the hop limit falls by one, and a traceroute shows nothing of the IPv4 routers. A long delay between two "adjacent" IPv6 hops is an indication of a tunnel.

<!-- section: 6to4 | objectives: 1.6.2 -->
## 6to4: the destination is in the address

6to4 (RFC 3056) removes the configured destination. Each site takes its public IPv4 address, writes it in hexadecimal and puts it after 2002::/16. The result is a /48 prefix for the site.

| Step | Site 1 | Site 2 |
| --- | --- | --- |
| IPv4 address of the border router | 192.0.2.1 | 198.51.100.7 |
| Each byte in hexadecimal | c0 00 02 01 | c6 33 64 07 |
| Prefix of the site | 2002:c000:201::/48 | 2002:c633:6407::/48 |

A host of site 1 sends to 2002:c633:6407:1::5. The border router reads the 32 bits after 2002, finds c633:6407, and sends the packet in IPv4 to 198.51.100.7. It works for every 6to4 site without any configuration per site.

```text
R1(config)# interface Tunnel0
R1(config-if)# ipv6 address 2002:c000:201::1/64
R1(config-if)# tunnel source 192.0.2.1
R1(config-if)# tunnel mode ipv6ip 6to4
R1(config-if)# exit
R1(config)# ipv6 route 2002::/16 Tunnel0
```

> **Exam trap.** There is no `tunnel destination` in this configuration, and that's correct. If a question shows a 6to4 tunnel that doesn't work, look for the missing route to 2002::/16, a prefix that doesn't match the IPv4 source, or a private IPv4 address.

Rules to remember:

- The IPv4 address must be public and unique. RFC 3056 forbids an RFC 1918 address: the return packet would have nowhere to go.
- If the IPv4 address changes, the whole IPv6 prefix of the site changes.
- An IOS XE router supports only one 6to4 tunnel.
- The remaining 16 bits of the /48 number the subnets of the site: 2002:c000:201:1::/64, 2002:c000:201:2::/64.

<!-- section: 6to4-outdated | objectives: 1.6.2 -->
## Why 6to4 is outdated

Between two 6to4 sites, the method is simple. The trouble starts when one end has an ordinary IPv6 address, such as 2001:db8:5::1: it contains no IPv4 address, so a **relay router** must stand between the 6to4 world and the native IPv6 Internet.

| Direction | Which relay | Problem |
| --- | --- | --- |
| 6to4 to native | The nearest one, found with the anycast address 192.88.99.1 | Nobody guarantees that it exists or works |
| Native to 6to4 | Any router that announces 2002::/16 in IPv6 | Usually another relay, run by someone else |

In a configuration, the anycast relay is the next hop of the default route: `ipv6 route ::/0 2002:c058:6301::`, because c058:6301 is 192.88.99.1.

The path is asymmetric and depends on strangers. The failure rate was high enough for some content providers to delay IPv6. RFC 7526 therefore deprecates the **anycast relay** and its address 192.88.99.1.

> **Exam trap.** RFC 7526 deprecates the anycast relay, **not** the basic 6to4 of RFC 3056 nor the prefix 2002::/16. In practice, both are avoided: a customer needs native IPv6, 6PE or a managed tunnel. 6rd (RFC 5969) kept the idea but uses the provider's own prefix and relays, which removes the dependence on strangers.

<!-- section: 6pe-control-plane | objectives: 1.6.3 -->
## 6PE: what the PE routers announce

The provider already has an IPv4 MPLS core. With 6PE (RFC 4798), only the PE routers become dual stack. The core keeps its IPv4 IGP and its label protocol: P routers have no IPv6 address and no IPv6 route.

Three exchanges take place:

1. **PE to customer**: ordinary IPv6, with static routes, an IGP or BGP.
2. **PE to PE**: iBGP over IPv4, with the IPv6 address family. Each prefix is sent **with a label**: AFI 2, SAFI 4 (labeled unicast).
3. **PE to core**: LDP, or another label protocol, builds the LSP to the IPv4 loopback of each PE.

The next hop links the last two. The PE announces its own IPv4 address, encoded as an **IPv4-mapped IPv6 address**: 10.0.0.3 becomes ::ffff:10.0.0.3. The receiving PE extracts 10.0.0.3 and uses the LSP that leads there.

Configuration for the session between R1 (IOS XR, 10.0.0.1) and R3 (IOS XE, 10.0.0.3) in AS 64500:

```text
router bgp 64500
 address-family ipv6 unicast
  redistribute connected
  allocate-label all
 !
 neighbor 10.0.0.3
  remote-as 64500
  update-source Loopback0
  address-family ipv6 labeled-unicast
```

```text
R3(config)# ipv6 unicast-routing
R3(config)# router bgp 64500
R3(config-router)# neighbor 10.0.0.1 remote-as 64500
R3(config-router)# neighbor 10.0.0.1 update-source Loopback0
R3(config-router)# address-family ipv6
R3(config-router-af)# neighbor 10.0.0.1 activate
R3(config-router-af)# neighbor 10.0.0.1 send-label
```

| Function | IOS XR | IOS XE |
| --- | --- | --- |
| Assign labels to IPv6 prefixes | `allocate-label all` in the IPv6 unicast family | Done by `send-label` |
| Send them to the neighbor | `address-family ipv6 labeled-unicast` | `neighbor ... send-label` |

<!-- section: 6pe-forwarding-faults | objectives: 1.6.3 -->
## 6PE: two labels, and the faults

A packet goes from a customer of R2 to 2001:db8:3::/48, behind R3 (both IOS XE). On R2:

| Command on R2 | Result |
| --- | --- |
| `show bgp ipv6 labels` | Next hop ::FFFF:10.0.0.3, in/out label `notag/20` |
| `show ipv6 cef 2001:db8:3::/48` | `tags imposed {19 20}` |

| Router | Labels of the packet it sends | Reason |
| --- | --- | --- |
| R2 (ingress PE) | 19, 20 | 20 was announced by R3 in BGP; 19 leads to 10.0.0.3, from LDP |
| P1 | 24, 20 | Exchanges the outer label only |
| P2 | 20 | Penultimate hop: removes the outer label |
| R3 (egress PE) | None: IPv6 | Label 20 tells it that the packet is IPv6 |

**Why is the second label mandatory?** With one label only, P2 would remove it and find an IPv6 packet, which it can't handle. With two, P2 still sends an MPLS packet. The inner label may be an ordinary one or IPv6 Explicit Null (value 2); recent IOS XR documentation describes the second choice. Several prefixes with the same inner label are therefore not a fault.

| Symptom | Cause |
| --- | --- |
| Prefix received without a label, traffic fails | `send-label`, `allocate-label` or the labeled family missing on one side |
| Route with a label, IPv4 ping between loopbacks works, IPv6 traffic lost in the core | The **LSP** to the PE loopback is broken: check LDP on every link (chapter 41) |
| Next hop not resolved | The PE loopback isn't in the IPv4 IGP |
| Large packets lost | The core MTU must hold the labels: two labels add 8 bytes, and 4 remain after the penultimate hop |
| A P router has no IPv6 route to the customer | Normal: it switches labels |

> **Exam trap.** The BGP session of 6PE runs over **IPv4**, and the prefixes are IPv6. An answer that asks to enable IPv6 routing or OSPFv3 on the P routers is wrong.

<!-- section: key-points -->
## Key points

- Tunnels and 6PE connect IPv6 to IPv6; they don't translate.
- Static tunnel: `tunnel mode ipv6ip`, IPv4 source and destination, protocol 41, 20 bytes of overhead, an IPv6 route through it.
- 6to4: 2002:(IPv4 in hexadecimal)::/48, no destination, a route to 2002::/16, a public IPv4 address. Outdated; its anycast relay is deprecated.
- 6PE: dual-stack PE routers, unchanged core, iBGP over IPv4 with SAFI 4, IPv4-mapped next hop.
- 6PE label stack: outer = LSP to the PE, inner = announced by the PE in BGP.
- `allocate-label all` with `ipv6 labeled-unicast` on IOS XR; `send-label` on IOS XE.
- 6PE = global table; 6VPE = VRFs.
