Policy-based routing (PBR) and NAT both act on traffic selected by an access list, and both change what normal destination-based routing would do: PBR chooses a different next hop, NAT rewrites addresses. ENCOR asks you to **describe** PBR (what it matches, when it applies, what happens to traffic it does not match) and to **configure** NAT and PAT on an IOS XE router: choose the right `ip nat` statement, read `show ip nat translations` and `show ip nat statistics`, and find why a translation does not happen.

<!-- section: pbr-concepts | objectives: 3.2.4 -->
## What policy-based routing does

Normal routing looks only at the destination address. PBR lets a router forward packets according to a policy: source address, protocol, application port or packet length. Typical uses: send a guest subnet to a cheaper internet link, send backup traffic over a second WAN link, give equal access to two providers by source.

| Item | Behaviour |
| --- | --- |
| Where it applies | To packets **received** on the interface where `ip policy route-map` is configured (inbound) |
| Router-generated traffic | Not policy-routed, unless `ip local policy route-map` (global; disabled by default) |
| Policy tool | A route map: `match` selects packets, `set` decides where they go |
| Match clauses | `match ip address` (standard or extended ACL), `match length` (packet size); a route map entry without `match` matches all packets |
| Route map `permit` + match | Packet is policy-routed with the `set` clauses of that entry |
| Route map `deny` + match | Packet is not policy-routed: normal destination-based forwarding |
| No entry matches | Normal destination-based forwarding: PBR never drops a packet by itself |
| Per interface | One route map per interface |

The `set` clauses that choose the path differ by when the routing table is consulted:

| Set clause | Order |
| --- | --- |
| `set ip next-hop` | Policy first: if the specified next hop is usable, the packet goes there; otherwise the routing table is used |
| `set ip default next-hop` | Routing table first: the policy next hop is used only when there is **no explicit route** to the destination (a default route does not count as explicit) |
| `set interface` / `set default interface` | Same pair of behaviours with an outgoing interface (routers); not supported on Catalyst 9000 switches |

Example: R1 sends the guest subnet 192.168.50.0/24 to ISP-B (next hop 198.51.100.1, directly connected), while everything else follows the default route to ISP-A. The policy is applied on the LAN interface where guest traffic **enters** R1.

```text
R1(config)# ip access-list extended GUEST-NET
R1(config-ext-nacl)# permit ip 192.168.50.0 0.0.0.255 any
R1(config-ext-nacl)# exit
R1(config)# route-map PBR-GUEST permit 10
R1(config-route-map)# match ip address GUEST-NET
R1(config-route-map)# set ip next-hop 198.51.100.1
R1(config-route-map)# exit
R1(config)# interface GigabitEthernet0/0/2
R1(config-if)# ip policy route-map PBR-GUEST
```

Verification commands: `show route-map PBR-GUEST` (entries, match and set clauses), `show ip policy` (which interface uses which route map), `show ip local policy` (local PBR), and `debug ip policy`, whose lines end with `policy match`, `policy routed` or `policy rejected -- normal forwarding`.

> **Exam trap.** PBR is applied **inbound**. A route map attached to R1's WAN interface toward ISP-A does not change how LAN traffic leaves R1: it only affects packets arriving from ISP-A. Likewise, pings sourced by R1 itself ignore `ip policy route-map`; they need `ip local policy route-map`.

> **Exam tip.** On Catalyst 9000 switches, the PBR next hop must be adjacent (directly connected), only `set ip next-hop` is supported, and PBR and NAT cannot share an interface. Questions about "which traffic is not policy-routed" usually expect: non-matching traffic, `deny` entries, router-generated traffic, and traffic arriving on another interface.

<!-- section: nat-model | objectives: 3.3.2 -->
## NAT terms and order of operations

| Term | Definition | Example |
| --- | --- | --- |
| Inside local | Address of an inside host, as configured on the host (usually RFC 1918) | 192.168.10.21 |
| Inside global | Address that represents the inside host to the outside world | 203.0.113.2 |
| Outside local | Address of an outside host as it appears to the inside network | 198.51.100.80 |
| Outside global | Address assigned to the outside host by its owner | 198.51.100.80 |

"Local" is what the inside sees, "global" what the outside sees. With `ip nat inside source`, the outside addresses are not translated, so outside local equals outside global.

Every NAT configuration needs the interface roles: `ip nat inside` on the interfaces facing the private hosts, `ip nat outside` on the interface facing the provider. A packet is translated only when it crosses from an inside to an outside interface, or back. IOS XE does not support the NAT Virtual Interface (`ip nat enable`) of classic IOS.

Order of operations (Cisco tech note 6209-5, "Understand the NAT Order of Operation"):

| Direction | Order |
| --- | --- |
| Inside to outside | Input ACL on the inside interface (sees inside local), **policy routing**, **routing**, then **NAT** (local to global), then the output ACL |
| Outside to inside | Input ACL on the outside interface (sees global addresses), **NAT** (global to local), then **policy routing** and **routing**, then the output ACL |

Consequence: inside to outside, the router needs a route to the destination before any translation happens, and PBR on the inside interface matches inside local addresses. Outside to inside, PBR and routing already see the translated inside local destination. An ACL applied inbound on the outside interface must permit the inside global addresses, not the private ones.

<!-- section: static-nat | objectives: 3.3.2 -->
## Static NAT and static port forwarding

Topology: R1, inside interface Gi0/0/0 (192.168.10.0/24), outside interface Gi0/0/1 (203.0.113.2/29, provider at 203.0.113.1). The provider routes 203.0.113.0/29 to R1.

```text
R1(config)# interface GigabitEthernet0/0/0
R1(config-if)# ip nat inside
R1(config-if)# interface GigabitEthernet0/0/1
R1(config-if)# ip nat outside
R1(config-if)# exit
R1(config)# ip nat inside source static 192.168.10.10 203.0.113.3
R1(config)# ip nat inside source static tcp 192.168.10.11 8080 203.0.113.4 80
```

| Statement | Result |
| --- | --- |
| `ip nat inside source static 192.168.10.10 203.0.113.3` | One-to-one, permanent, in both directions: outside hosts can open connections to 203.0.113.3 |
| `ip nat inside source static tcp 192.168.10.11 8080 203.0.113.4 80` | Static PAT (port forwarding): only TCP 80 on 203.0.113.4 reaches TCP 8080 on the server |

Static entries exist in the translation table as soon as they are configured, with `---` in the protocol column for a full-address mapping.

<!-- section: dynamic-nat-pat | objectives: 3.3.2 -->
## Dynamic NAT and PAT

**Dynamic NAT** maps inside local addresses permitted by an ACL to addresses of a pool, one inside host per global address:

```text
R1(config)# access-list 10 permit 192.168.10.0 0.0.0.255
R1(config)# ip nat pool PUBLIC 203.0.113.5 203.0.113.6 netmask 255.255.255.248
R1(config)# ip nat inside source list 10 pool PUBLIC
```

When every pool address is in use, NAT cannot allocate an address: it drops the packet and returns an ICMP host unreachable message. The ACL defines **what** is translated; it should permit only the inside local addresses (a too permissive list such as `permit any` gives unpredictable results).

**PAT (overloading)** maps many inside hosts to one global address, keeping sessions apart by port numbers. Two forms:

| Command | Global address used |
| --- | --- |
| `ip nat inside source list 10 interface GigabitEthernet0/0/1 overload` | The address of the outside interface (follows it if DHCP changes it) |
| `ip nat inside source list 10 pool PUBLIC overload` | Addresses of the pool, each shared by many hosts |

The usual small-site configuration is the first one:

```text
R1(config)# ip nat inside source list 10 interface GigabitEthernet0/0/1 overload
```

| Requirement | Statement |
| --- | --- |
| Server reachable from the internet at a fixed address | `ip nat inside source static <local> <global>` |
| Only one service of a server published | `ip nat inside source static tcp <local> <port> <global> <port>` |
| Each host gets its own public address, no inbound access needed | `ip nat inside source list <acl> pool <name>` |
| Many hosts, one or few public addresses | `... overload` (PAT) |

> **Exam trap.** Without `overload`, a pool of two addresses serves two inside hosts at a time: the third host fails, although the configuration "looks" complete. Adding `overload` to the same statement turns it into PAT.

<!-- section: nat-verification | objectives: 3.3.2 -->
## Verifying and troubleshooting NAT

```text
R1# show ip nat translations
Pro  Inside global         Inside local          Outside local         Outside global
tcp  203.0.113.2:51000     192.168.10.21:51000   198.51.100.80:443     198.51.100.80:443
tcp  203.0.113.2:51004     192.168.10.22:51004   198.51.100.80:443     198.51.100.80:443
---  203.0.113.3           192.168.10.10         ---                   ---
```

The first two lines are PAT entries: two inside hosts share 203.0.113.2, each session identified by protocol and port. The last line is the static one-to-one mapping.

Output of a router with the static one-to-one mapping and the dynamic pool, without `overload`:

```text
R1# show ip nat statistics
Total active translations: 3 (1 static, 2 dynamic; 0 extended)
Outside interfaces:
  GigabitEthernet0/0/1
Inside interfaces:
  GigabitEthernet0/0/0
Hits: 2214  Misses: 9
Expired translations: 6
Dynamic mappings:
-- Inside Source
[Id: 1] access-list 10 pool PUBLIC refcount 2
 pool PUBLIC: id 1, netmask 255.255.255.248
        start 203.0.113.5 end 203.0.113.6
        type generic, total addresses 2, allocated 2 (100%), misses 4
```

Both pool addresses are allocated: the next inside host gets no translation. The interface lists also confirm the roles; an interface missing from them has no `ip nat inside` or `ip nat outside`.

| Tool | Use |
| --- | --- |
| `show ip nat translations` | Current entries (`verbose` adds timers) |
| `show ip nat statistics` | Interfaces with a NAT role, hits and misses, pool usage |
| `clear ip nat translation *` | Removes dynamic entries before they age out (simple entries age after 24 hours by default; `ip nat translation timeout` changes it) |
| `debug ip nat` | One line per translated packet, such as `NAT*: s=192.168.10.21->203.0.113.2, d=198.51.100.80 [70]` |

| Symptom | Likely cause |
| --- | --- |
| No translations at all | Missing `ip nat inside` or `ip nat outside`, or ACL does not permit the inside local addresses |
| Some hosts work, others fail, no `overload` | Pool exhausted |
| Outbound works, inbound connections to a server fail | No static mapping (dynamic entries are created only by inside traffic) |
| Inside to outside fails although the translation is configured | No route to the destination (routing happens before NAT) |
| Changes to the pool or ACL have no effect | Old dynamic entries still in the table: `clear ip nat translation *` |

> **Exam trap.** Static NAT is the only form that lets outside hosts **start** a connection to an inside host. Dynamic NAT and PAT create entries only when inside hosts send first.

<!-- section: key-points -->
## Key points

- PBR: route map applied inbound with `ip policy route-map`; `match ip address` / `match length`, `set ip next-hop`.
- Non-matching or `deny` traffic is routed normally; router-generated traffic needs `ip local policy route-map`.
- `set ip next-hop`: policy before routing table; `set ip default next-hop`: only when no explicit route exists.
- NAT terms: inside local (private host), inside global (its public address), outside local and outside global.
- Inside to outside: policy routing, routing, then NAT; outside to inside: NAT, then policy routing and routing. Input ACLs come first, output ACLs last.
- Static: `ip nat inside source static`; dynamic: ACL + `ip nat pool` + `source list ... pool`; PAT: `overload` (interface or pool).
- Pool exhausted without `overload`: packets dropped.
- Verify with `show ip nat translations`, `show ip nat statistics`, `debug ip nat`; reset with `clear ip nat translation *`.
