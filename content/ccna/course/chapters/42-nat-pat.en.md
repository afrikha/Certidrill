Network Address Translation (NAT) rewrites IP addresses as packets cross a router, so that hosts with private RFC 1918 addresses can reach the internet and servers can be published on a public address. Port Address Translation (PAT, the `overload` keyword) adds the transport port to the mapping, so that hundreds of inside hosts share one public address. CCNA items show a topology and a configuration, then ask which command is missing, which address is the inside global, or why translations do not appear.

<!-- section: nat-terms | objectives: 4.3.1 -->
## Inside, outside, local and global

NAT names every address from two points of view: **inside or outside** says which host it belongs to, **local or global** says on which side of the router it is seen.

| Term | Meaning | Example (exhibit below) |
| --- | --- | --- |
| Inside local | Address assigned to an inside host, as seen on the inside network | `192.168.10.11` (PC1) |
| Inside global | Address that represents the inside host on the outside network | `203.0.113.2` (R1's outside address with PAT) |
| Outside local | Address of an outside host as it appears to the inside network | `198.51.100.80` |
| Outside global | Address assigned to the outside host by its owner | `198.51.100.80` |

Without outside NAT (`ip nat outside source`, rare), outside local equals outside global. The CCNA questions translate inside sources only.

```text
            inside                                   outside
PC1 192.168.10.11 --- G0/0/1 [R1] G0/0/0 --- ISP --- Web server
Server 192.168.10.10  192.168.10.1/24  203.0.113.2/29     198.51.100.80
```

Packet from PC1 to the web server, before and after R1:

| Point | Source | Destination |
| --- | --- | --- |
| On the inside, before NAT | `192.168.10.11` (inside local) | `198.51.100.80` (outside local) |
| On the outside, after NAT | `203.0.113.2` (inside global) | `198.51.100.80` (outside global) |

The reply arrives with destination `203.0.113.2`; R1 finds the translation entry and rewrites it back to `192.168.10.11`.

> **Exam trap.** Inside or outside says **whose** address it is; local or global says **where** it is seen. Cisco defines the inside global address as a legitimate address assigned by the NIC or service provider that represents inside local addresses to the outside world: in a translation table, the inside global is the public address and the inside local the private one. Don't confuse the inside global (the inside host as the internet sees it) with the outside global (the remote server's own address).

<!-- section: nat-interfaces-order | objectives: 4.3.1 -->
## Interface roles and order of operations

NAT only acts on traffic that enters an interface marked with one role and leaves an interface marked with the other.

```text
R1(config)# interface GigabitEthernet0/0/1
R1(config-if)# ip nat inside
R1(config-if)# exit
R1(config)# interface GigabitEthernet0/0/0
R1(config-if)# ip nat outside
```

Cisco's NAT order of operation (tech note "Understand the NAT Order of Operation"):

| Direction | Sequence |
| --- | --- |
| Inside to outside | Input ACL, then routing, then **NAT** (local to global), then output ACL |
| Outside to inside | Input ACL, then **NAT** (global to local), then routing, then output ACL |

Consequences that the exam tests:

- An inbound ACL on the outside interface sees the **inside global** destination (NAT has not run yet), so it must permit `203.0.113.x`, not `192.168.10.x`.
- An outbound ACL on the outside interface sees the **translated** source (inside global).
- An inbound ACL on the inside interface sees the **inside local** source.
- Inside to outside, the route lookup happens before translation: the router needs a route to the destination (usually a default route to the ISP). Outside to inside, NAT rewrites the destination first, then the router routes to the inside local address.

IOS XE uses the classic `ip nat inside` / `ip nat outside` model only: the NAT Virtual Interface (`ip nat enable`, NVI) of classic IOS is not supported in Cisco IOS XE software.

> **Exam trap.** A NAT configuration with a correct `ip nat inside source` statement but a missing `ip nat inside` or `ip nat outside` on one interface translates nothing: `show ip nat translations` stays empty and `show ip nat statistics` lists the interfaces that do have a role.

<!-- section: static-nat | objectives: 4.3.1 -->
## Static NAT and static PAT

Static NAT is a permanent one-to-one mapping, created as soon as the command is entered. It is used for servers that outside hosts must reach, because the mapping exists before any inside traffic.

```text
R1(config)# ip nat inside source static 192.168.10.10 203.0.113.3
```

Every port of `203.0.113.3` now reaches `192.168.10.10`, in both directions. To publish only one service, or to publish several servers behind one public address, use **static PAT** (port forwarding) with the protocol and ports:

```text
R1(config)# ip nat inside source static tcp 192.168.10.10 443 203.0.113.4 443
R1(config)# ip nat inside source static tcp 192.168.10.20 22 203.0.113.4 2222
```

Syntax order: `ip nat inside source static [tcp | udp] <local-ip> [<local-port>] <global-ip> [<global-port>]`, always **local first, global second**. Outside users reach the SSH service at `203.0.113.4` port 2222.

> **Exam trap.** Static NAT needs no ACL and no pool. An ACL in a static NAT question is a distractor, unless it is applied to an interface and blocks the traffic.

<!-- section: dynamic-nat | objectives: 4.3.1 -->
## Dynamic NAT with a pool

Dynamic NAT maps inside local addresses to addresses taken from a pool, one-to-one, for as long as the entry lives. Three parts:

1. A pool of inside global addresses: `ip nat pool <name> <start-ip> <end-ip> {netmask <mask> | prefix-length <length>}`.
2. An access list that **permits the inside local addresses to translate** (the ACL selects, it does not filter traffic).
3. The binding: `ip nat inside source list <acl> pool <name>`.

```text
R1(config)# ip nat pool PUBLIC 203.0.113.5 203.0.113.6 netmask 255.255.255.248
R1(config)# access-list 1 permit 192.168.10.0 0.0.0.255
R1(config)# ip nat inside source list 1 pool PUBLIC
```

With two addresses in the pool, only two inside hosts can have a translation at a time. The third host's packets are not translated and fail; `show ip nat statistics` counts the misses. A simple translation entry (without overload) times out after 24 hours by default, so a pool can stay exhausted long after the first hosts stop sending.

Cisco requirements for the access list: it must permit only the addresses to be translated, and NAT does not support `permit ip any any` in an ACL referenced by a NAT command. A standard ACL that matches the inside subnets is the usual choice.

The pool addresses do not have to be on the outside interface's subnet, but the upstream router must route them to R1. In the example they belong to `203.0.113.0/29`, the subnet of G0/0/0.

<!-- section: pat-overload | objectives: 4.3.1 -->
## PAT: the overload keyword

PAT (NAT overload) maps many inside local addresses to one inside global address, keeping the sessions apart by the source port. Each entry records protocol, inside local address and port, inside global address and port. The inside global port can differ from the original port: two inside hosts that use the same source port cannot share it on the same global address.

PAT on the outside interface address, the most common branch and SOHO configuration (the address can even be learned through DHCP):

```text
R1(config)# access-list 1 permit 192.168.10.0 0.0.0.255
R1(config)# ip nat inside source list 1 interface GigabitEthernet0/0/0 overload
```

PAT on a pool, when the ISP assigned a block of addresses:

```text
R1(config)# ip nat pool PUBLIC 203.0.113.5 203.0.113.6 netmask 255.255.255.248
R1(config)# ip nat inside source list 1 pool PUBLIC overload
```

| Requirement | Configuration |
| --- | --- |
| A server must be reachable from the internet on a fixed public address | `ip nat inside source static <local> <global>` |
| Publish only HTTPS of one server, or several servers on one address | Static PAT: `ip nat inside source static tcp <local> <port> <global> <port>` |
| Each inside host gets its own public address, taken from a pool | `ip nat inside source list <acl> pool <pool>` |
| All users share the single address of the outside interface | `ip nat inside source list <acl> interface <if> overload` |
| Users share a few public addresses | `ip nat inside source list <acl> pool <pool> overload` |

Cisco notes that PAT only supports protocols whose port numbers are known, such as TCP and UDP; applications that carry addresses inside their payload need an application-level gateway.

> **Exam trap.** A pool of one address without `overload` lets **one** host out at a time. "Users can reach the internet only one at a time" or "only the first two hosts work" means the `overload` keyword is missing.

> **Exam tip.** Static NAT, dynamic NAT and PAT can coexist on the same router: the server keeps its static mapping, the users go through PAT. Make sure the static global address isn't also inside the dynamic pool.

<!-- section: nat-verify | objectives: 4.3.1 -->
## Verifying and troubleshooting NAT

```text
R1# show ip nat translations
Pro  Inside global         Inside local          Outside local         Outside global
tcp  203.0.113.2:51000     192.168.10.11:51000   198.51.100.80:443     198.51.100.80:443
tcp  203.0.113.2:51012     192.168.10.12:51012   198.51.100.80:443     198.51.100.80:443
---  203.0.113.3           192.168.10.10         ---                   ---
```

Reading this output:

- The PAT lines carry a protocol and ports; both users share `203.0.113.2` (the outside interface address).
- The `---` line without ports and without outside addresses is a **static** entry: it is always listed, even with no traffic.
- Columns are read inside global, inside local, outside local, outside global: the inside local column is the private address.

| Command | Use |
| --- | --- |
| `show ip nat translations [verbose]` | Current entries; `verbose` adds the age and timers of each entry |
| `show ip nat statistics` | Active translations, inside and outside interfaces, hits and misses, pool usage |
| `clear ip nat translation *` | Removes the dynamic entries (static ones stay); needed after changing a pool or an ACL in use |
| `debug ip nat` | Shows each translation as packets are rewritten (use with care on a busy router) |

Symptom → cause:

| Symptom | Likely cause |
| --- | --- |
| No translations, statistics list no inside interface | `ip nat inside` missing on the LAN interface |
| Translations created, replies never come back | Upstream router has no route to the inside global addresses, or an inbound ACL on the outside interface blocks the inside global address |
| Some subnets are translated, others are not | The NAT ACL doesn't match them (wrong wildcard mask, missing line) |
| The first hosts work, later hosts fail; misses increase | Dynamic pool exhausted: add `overload` or addresses |
| Outside users can't reach the internal web server | No static NAT or static PAT entry, or wrong local/global order in the command |
| Changing the pool is refused because it is in use | Remove the `ip nat inside source` binding or clear the dynamic translations first |

> **Exam trap.** Read the direction of the ACL in NAT questions: the NAT ACL matches **inside local** source addresses (`192.168.10.0 0.0.0.255`), never the public addresses.

<!-- section: key-points -->
## Key points

- Inside local = the private address of the inside host; inside global = how the outside sees it; outside local/global are the same unless outside NAT is configured.
- Mark interfaces with `ip nat inside` and `ip nat outside`; without both, nothing translates. IOS XE doesn't support NVI (`ip nat enable`).
- Inside to outside: routing, then NAT. Outside to inside: NAT, then routing. An inbound ACL on the outside interface sees inside global addresses.
- Static: `ip nat inside source static <local> <global>`, local first. Static PAT adds `tcp`/`udp` and ports.
- Dynamic: pool + ACL that permits the inside local addresses + `ip nat inside source list <acl> pool <name>`; one host per pool address.
- PAT: `overload`, on the interface (`interface <if> overload`) or on a pool; sessions are kept apart by ports.
- Verify with `show ip nat translations`, `show ip nat statistics`; reset dynamic entries with `clear ip nat translation *`.
