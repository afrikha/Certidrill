A VRF (virtual routing and forwarding instance) gives a router or Layer 3 switch several independent routing tables. Each Layer 3 interface belongs to one table, so traffic in one VRF cannot reach another unless you leak routes on purpose, and the same subnet can exist in two VRFs. **VRF-lite** is the use of VRFs without MPLS: the separation is carried hop by hop, with one subinterface, SVI or tunnel per VRF on every link. ENCOR objective 2.2.a asks you to configure and verify it; the classic exam traps are the order of commands on an interface and the `vrf` keyword missing from a verification command.

<!-- section: vrf-concepts | objectives: 2.2.1 -->
## VRF and VRF-lite concepts

| Concept | Meaning |
| --- | --- |
| VRF | A routing table, a forwarding table (CEF) and the interfaces and routing protocol instances bound to it |
| Global table | The default routing table: every interface not assigned to a VRF |
| Interface membership | A Layer 3 interface belongs to exactly one VRF (or to the global table) at a time |
| Overlapping addresses | Allowed between VRFs: `10.1.1.0/24` can exist in VRF STAFF and VRF GUEST on the same router |
| Route distinguisher (RD) | Makes VPN routes unique in MP-BGP; in pure VRF-lite it is only a label (`rd 65000:10`) |
| Route targets | Control import and export of routes between VRFs through BGP; effective only if BGP runs |

**Why VRF-lite.** An enterprise separates user groups (staff, guests, building management, PCI systems) or merges a company whose addresses overlap, without an MPLS core. Typical designs: a campus core with one VRF per department, a guest VRF whose only exit is the firewall, and a VRF-lite handoff between an SD-Access border and a fusion device.

**Hop by hop.** VRF-lite has no labels: each device must know which VRF a packet belongs to from the interface it arrives on. Between two routers, one physical link carries several VRFs with 802.1Q subinterfaces (or SVIs on switches), one per VRF, and each VRF runs its own routing instance across the link.

```text
            Gi0/0/0.10 (VRF STAFF) 10.0.12.1/30    Gi0/0/0.10 (VRF STAFF) 10.0.12.2/30
   [R1] ===================== 802.1Q trunk link ===================== [R2]
            Gi0/0/0.20 (VRF GUEST) 10.0.12.1/30    Gi0/0/0.20 (VRF GUEST) 10.0.12.2/30
```

The two VRFs reuse the same transit subnet: legal, because they are different tables.

> **Exam trap.** VRF-lite does not need MPLS, LDP or MP-BGP. If the question says "without MPLS" and "separate routing tables", the answer is VRF-lite; route targets do nothing without BGP.

<!-- section: vrf-configuration | objectives: 2.2.1 -->
## Configuring VRFs on IOS XE

IOS XE has two VRF syntaxes. The current, multiprotocol one is `vrf definition`, with an address family per protocol; the legacy, IPv4-only one is `ip vrf` with `ip vrf forwarding` on interfaces. `vrf upgrade-cli` migrates legacy VRFs to the multiprotocol model.

R1, with a staff LAN and a guest LAN that use the same addresses, and the trunk to R2:

```text
R1(config)# vrf definition STAFF
R1(config-vrf)# rd 65000:10
R1(config-vrf)# address-family ipv4
R1(config-vrf-af)# exit-address-family
R1(config-vrf)# exit
R1(config)# vrf definition GUEST
R1(config-vrf)# rd 65000:20
R1(config-vrf)# address-family ipv4
R1(config-vrf-af)# exit-address-family
R1(config-vrf)# exit
R1(config)# interface GigabitEthernet0/0/1.10
R1(config-subif)# encapsulation dot1Q 10
R1(config-subif)# vrf forwarding STAFF
R1(config-subif)# ip address 10.1.1.1 255.255.255.0
R1(config-subif)# exit
R1(config)# interface GigabitEthernet0/0/1.20
R1(config-subif)# encapsulation dot1Q 20
R1(config-subif)# vrf forwarding GUEST
R1(config-subif)# ip address 10.1.1.1 255.255.255.0
R1(config-subif)# exit
R1(config)# interface GigabitEthernet0/0/0.10
R1(config-subif)# encapsulation dot1Q 110
R1(config-subif)# vrf forwarding STAFF
R1(config-subif)# ip address 10.0.12.1 255.255.255.252
R1(config-subif)# exit
R1(config)# interface GigabitEthernet0/0/0.20
R1(config-subif)# encapsulation dot1Q 120
R1(config-subif)# vrf forwarding GUEST
R1(config-subif)# ip address 10.0.12.1 255.255.255.252
```

Rules that the exam tests:

| Rule | Consequence |
| --- | --- |
| `address-family ipv4` under `vrf definition` activates IPv4 in the VRF; IPv6 needs `address-family ipv6` | Configure a family for each protocol the VRF carries; the Catalyst 9500 VRF-lite guide marks the step optional for IPv4 (the default) and mandatory for IPv6 |
| `vrf forwarding` **removes** every IPv4 and IPv6 address already configured on the interface | Assign the VRF first, then the IP address; if you do it the other way, re-enter the address |
| An interface belongs to one VRF only | Two VRFs on one link need two subinterfaces (two VLANs) |
| The VLAN tag must match on both ends, and the VRF on both ends must be the intended one | R2's `Gi0/0/0.10` must use VLAN 110 and VRF STAFF, or the VRFs are cross-connected |
| On Catalyst switches, VRF interfaces must be Layer 3 (SVI or routed port) | `vrf forwarding` goes on `interface Vlan10`, not on an access port |

On a Catalyst switch, `ip routing` must be enabled, and the Layer 3 TCAM is shared between all VRFs; the `maximum routes` command keeps one VRF from consuming the space of the others. A packet whose destination is not in its VRF's table is dropped; it never falls back to the global table.

> **Exam trap.** The sequence `ip address` then `vrf forwarding` leaves the interface without an address: `vrf forwarding` removes it, and pings from the LAN fail until the address is re-entered.

<!-- section: vrf-routing | objectives: 2.2.1 -->
## Routing inside a VRF

Every routing source must be bound to the VRF. A static route without `vrf` lands in the global table; a routing process without `vrf` belongs to the global table too, so it runs only over global interfaces and forms no adjacency over the VRF's interfaces, even if its `network` statements match their addresses.

| Source | IOS XE syntax |
| --- | --- |
| Static route | `ip route vrf STAFF 0.0.0.0 0.0.0.0 10.0.12.2` |
| OSPFv2 | A process per VRF: `router ospf 10 vrf STAFF` (and `router ospf 20 vrf GUEST`) |
| EIGRP named mode | `address-family ipv4 vrf STAFF autonomous-system 1` under `router eigrp NAME` |
| BGP | `address-family ipv4 vrf STAFF` under `router bgp`, neighbors inside it |

```text
R1(config)# router ospf 10 vrf STAFF
R1(config-router)# network 10.0.12.0 0.0.0.3 area 0
R1(config-router)# network 10.1.1.0 0.0.0.255 area 0
R1(config-router)# exit
R1(config)# router ospf 20 vrf GUEST
R1(config-router)# network 10.0.12.0 0.0.0.3 area 0
R1(config-router)# network 10.1.1.0 0.0.0.255 area 0
```

The same `network` statements appear in both processes, yet they match different interfaces: each process sees only the interfaces of its VRF. An OSPF process is bound to one VRF. When OSPF runs between a provider edge (PE) and a VRF-lite customer edge (CE), Cisco's configuration guides say to use the `capability vrf-lite` subcommand under `router ospf`.

**Shared services.** VRFs that must reach a common resource (DHCP, DNS, the internet through a firewall) need route leaking: BGP route-target import and export, or a fusion device (router or firewall) that routes between VRF interfaces and enforces policy. With VRF-lite, the fusion firewall design is common because it inspects the traffic between groups.

> **Exam trap.** `ip route 0.0.0.0 0.0.0.0 10.0.12.2` without `vrf` installs the route in the global table; the VRF still has no default route.

<!-- section: vrf-verification | objectives: 2.2.1 -->
## Verifying and troubleshooting VRF-lite

Every verification command needs the VRF name; without it, the command looks at the global table.

| Command | Shows |
| --- | --- |
| `show vrf` | Each VRF with its default RD, protocols (`ipv4`, `ipv6`) and interfaces |
| `show vrf detail STAFF` | Address families, route targets, interfaces |
| `show ip vrf` | Legacy view: name, default RD, interfaces |
| `show ip route vrf STAFF` | The routing table of the VRF |
| `show ip protocols vrf STAFF` | Routing processes of the VRF |
| `show ip arp vrf STAFF` | ARP entries learned on the VRF's interfaces |
| `ping vrf STAFF 10.0.12.2` / `traceroute vrf STAFF 10.0.12.2` | Reachability inside the VRF |

A technician reports that guest hosts reach R1's guest gateway but nothing beyond it, while staff traffic works. Technician's note: in `show vrf` on R1, VRF STAFF lists `Gi0/0/1.10` and `Gi0/0/0.10`, but VRF GUEST lists only `Gi0/0/1.20`.

Diagnosis: `Gi0/0/0.20`, the guest subinterface toward R2, is not in the VRF (its `vrf forwarding GUEST` line is missing), so it sits in the global table and the GUEST OSPF process never forms an adjacency over it. Fix: `vrf forwarding GUEST` on `Gi0/0/0.20`, then re-enter its IP address.

| Symptom | Likely cause |
| --- | --- |
| `ping 10.1.1.10` from R1 fails, but the host is up | The ping used the global table: use `ping vrf STAFF 10.1.1.10` |
| Interface has no IP address after configuration | `vrf forwarding` was entered after `ip address` |
| OSPF neighbor missing in one VRF only | Subinterface of that VRF in the wrong VRF or VLAN on one side, or the network statement is in another VRF's process |
| Routes in `show ip route` but not in `show ip route vrf STAFF` | The routing process or static route was configured without the VRF |
| Two VRFs see each other's routes | Subinterfaces cross-connected (VLAN 110 mapped to STAFF on R1 and to GUEST on R2) |

> **Exam tip.** In an exhibit, check three things on each side of a link: the VLAN tag of the subinterface, its `vrf forwarding` line and the VRF of the routing process. A mismatch on any of them breaks one VRF only.

<!-- section: key-points -->
## Key points

- VRF = separate routing and forwarding table; an interface belongs to one VRF; addresses may overlap between VRFs. VRF-lite = VRFs without MPLS, one subinterface or SVI per VRF per link.
- `vrf definition NAME` + `rd` + `address-family ipv4` (and `ipv6` if needed); `vrf forwarding NAME` on the interface **before** `ip address`, because it removes existing addresses.
- Bind every routing source to the VRF: `ip route vrf`, `router ospf ID vrf NAME`, EIGRP and BGP `address-family ipv4 vrf NAME`.
- Verify with `show vrf`, `show ip route vrf NAME`, `ping vrf NAME`, `show ip arp vrf NAME`; a command without `vrf` reads the global table.
- Route targets act only with BGP; shared services need route leaking or a fusion router or firewall.
