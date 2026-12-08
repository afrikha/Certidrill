DHCPv4 gives hosts their address, mask, default gateway and DNS servers. On the CCNA you configure and troubleshoot the three roles an IOS XE device can play: **server** (a router or switch hands out addresses), **relay** (it forwards client broadcasts to a server in another subnet) and **client** (its own interface gets an address by DHCP). Questions show a pool configuration, a `show ip dhcp` output or a client symptom and ask what is wrong.

<!-- section: dhcp-operation | objectives: 1.7.1 -->
## How DHCPv4 works

| Message | From → to | Purpose |
| --- | --- | --- |
| DHCPDISCOVER | Client → broadcast | "Any DHCP server?" Source 0.0.0.0, destination 255.255.255.255 |
| DHCPOFFER | Server → client | Proposes an address and options |
| DHCPREQUEST | Client → broadcast | Accepts one offer (and tells other servers it declined theirs) |
| DHCPACK | Server → client | Confirms the lease; the client configures the address |
| DHCPNAK | Server → client | Refuses a request (for example, the address is not valid on that subnet) |
| DHCPDECLINE | Client → server | The offered address is already in use (the client detected a conflict) |
| DHCPRELEASE | Client → server | Gives the address back |

- **Ports**: the server listens on UDP **67**, the client on UDP **68**.
- The exchange is called **DORA** (Discover, Offer, Request, Ack).
- **Lease renewal**: at T1 (50 % of the lease) the client unicasts a REQUEST to its server; if there is no answer, at T2 (87.5 %) it broadcasts to any server (rebinding); at expiry it must stop using the address.
- Because DISCOVER and REQUEST are **broadcasts**, they do not cross a router: a server in another subnet needs a **relay agent**.

<!-- section: dhcp-server | objectives: 1.7.1 -->
## Configuring an IOS XE DHCP server

The DHCP server and relay services are enabled by default (`service dhcp`). A pool needs at least a `network`; clients also need `default-router` and usually `dns-server`.

```text
R1(config)# ip dhcp excluded-address 10.1.10.1 10.1.10.20
R1(config)# ip dhcp pool USERS-VLAN10
R1(dhcp-config)# network 10.1.10.0 255.255.255.0
R1(dhcp-config)# default-router 10.1.10.1
R1(dhcp-config)# dns-server 10.1.1.53 10.1.2.53
R1(dhcp-config)# domain-name example.com
R1(dhcp-config)# lease 0 8
R1(dhcp-config)# exit
```

| Command | Detail |
| --- | --- |
| `ip dhcp excluded-address low [high]` | Global command. Addresses never offered (gateways, servers, printers). The router's own interface addresses are excluded automatically |
| `ip dhcp pool name` | Creates the pool and enters `(dhcp-config)` mode |
| `network number mask` or `/prefix` | Subnet of the pool; also how the server matches a request to a pool |
| `default-router address` | Default gateway given to clients (up to 8) |
| `dns-server address` | DNS servers given to clients (up to 8) |
| `lease {days [hours [minutes]] \| infinite}` | Default: **1 day**. `lease 0 8` = 8 hours |
| `host` + `client-identifier` or `hardware-address` | Manual binding (reservation) in its own pool |

A reservation is a separate pool with a `host` statement. Windows clients are usually matched by `client-identifier` (01 followed by the MAC address), other clients by `hardware-address`:

```text
R1(config)# ip dhcp pool PRINTER-1
R1(dhcp-config)# host 10.1.10.50 255.255.255.0
R1(dhcp-config)# client-identifier 0100.5079.6668.0a
R1(dhcp-config)# default-router 10.1.10.1
```

A client that presents another identifier (for example after a network card change) no longer matches the reservation and receives a dynamic address instead. `show ip dhcp binding` lists the reservation with type `Manual`.

**Conflict detection**: before offering an address, the server pings it (twice by default, 2-second timeout) and also learns of conflicts from gratuitous ARP. A conflicting address is removed from the pool and listed by `show ip dhcp conflict` until an administrator clears it.

Verification:

```text
R1# show ip dhcp binding
IP address          Client-ID/              Lease expiration        Type
                    Hardware address/
                    User name
10.1.10.21          0100.5079.6668.01       Dec 07 2026 06:12 PM    Automatic
10.1.10.22          0100.5079.6668.02       Dec 07 2026 06:15 PM    Automatic
R1# show ip dhcp conflict
IP address    Detection method     Detection time         VRF
10.1.10.23    Ping                 Dec 07 2026 10:02 AM
```

| Command | Shows |
| --- | --- |
| `show ip dhcp pool [name]` | Total and leased addresses per pool, current index |
| `show ip dhcp binding [address]` | Leases: address, client ID or MAC, expiration, type (Automatic or Manual) |
| `show ip dhcp conflict` | Addresses removed from the pool and how the conflict was detected |
| `show ip dhcp server statistics` | Counters of messages received and sent (DISCOVER, OFFER, REQUEST, ACK…) |
| `clear ip dhcp binding {address \| *}` | Releases leases |
| `clear ip dhcp conflict {address \| *}` | Returns conflicting addresses to the pool after the cause is fixed |
| `debug ip dhcp server events` / `packet` | Live trace of pool selection and exchanged messages |

> **Exam trap.** `ip dhcp excluded-address` is a **global** command, not a pool command, and it takes a range (low and high), not a mask. Forgetting it lets the server hand out the gateway's or a server's address; the ping check then logs conflicts and the pool slowly shrinks.

<!-- section: dhcp-relay | objectives: 1.7.1 -->
## DHCP relay with ip helper-address

When the server is in another subnet, configure the relay on the **router interface that receives the client broadcasts**: the clients' default gateway interface, SVI or subinterface.

```text
R1(config)# interface GigabitEthernet0/0/1.30
R1(config-subif)# encapsulation dot1Q 30
R1(config-subif)# ip address 10.1.30.1 255.255.255.0
R1(config-subif)# ip helper-address 10.1.1.67
```

What the relay does:

1. It receives the client's broadcast DISCOVER on Gi0/0/1.30.
2. It sends it as a **unicast** to 10.1.1.67, with the **giaddr** (gateway IP address) field set to the receiving interface's address, 10.1.30.1.
3. The server chooses the pool whose `network` contains the giaddr (10.1.30.0/24), and replies to the relay, which delivers the offer to the client.

Consequences for troubleshooting:

- The server must have a pool for **each relayed subnet**, and a route back to each giaddr.
- Several `ip helper-address` lines are allowed (redundant servers); the router forwards to all of them.
- `ip helper-address` also forwards a few other UDP broadcasts by default (TFTP, DNS, NetBIOS among them), not only DHCP.
- `no service dhcp` disables both the server and the relay.

> **Exam trap.** The helper goes on the **client-facing** interface (where the broadcast arrives), never on the interface toward the server. On a Layer 3 switch, that is the clients' SVI (`interface vlan 30`).

<!-- section: dhcp-client | objectives: 1.7.1 -->
## IOS XE as a DHCP client

A router interface facing an ISP or a lab network can obtain its address by DHCP:

```text
R2(config)# interface GigabitEthernet0/0/0
R2(config-if)# ip address dhcp
R2(config-if)# no shutdown
R2(config-if)# end
R2# show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0/0   198.51.100.27   YES DHCP   up                    up
```

The `Method` column shows `DHCP` (a manually configured address shows `manual` or `NVRAM`). If the interface stays unassigned, check the same chain as for any client: the link, the VLAN or provider service, and whether a server answers.

<!-- section: dhcp-troubleshooting | objectives: 1.7.1 -->
## Troubleshooting DHCP

| Symptom | Cause | Check / fix |
| --- | --- | --- |
| All clients in one VLAN get 169.254.x.x; other VLANs fine | No `ip helper-address` on that VLAN's SVI or subinterface, or helper on the wrong interface | `show running-config interface vlan 30`; add the helper on the client-facing interface |
| Relay correct, still no address | No pool for that subnet on the server, or no route from the server back to the giaddr | `show ip dhcp pool`; `ping` the giaddr from the server |
| Clients get an address in the wrong subnet | Access port in the wrong VLAN, or a pool `network` that does not match the interface | `show interfaces switchport`, compare pool and interface |
| Clients get an address but cannot leave the subnet | Wrong or missing `default-router` in the pool | `show running-config \| section dhcp` |
| Names do not resolve, IP works | Missing or wrong `dns-server` | Pool configuration |
| Some addresses are never leased, conflicts listed | Statically configured hosts inside the pool range | `show ip dhcp conflict`; exclude the static addresses, then `clear ip dhcp conflict *` |
| Last clients of the day get nothing | Pool exhausted (too small, or long leases) | `show ip dhcp pool`: leased equals total; shorter lease or larger subnet |
| Nothing works anywhere | `no service dhcp` | `show running-config \| include dhcp` |
| Clients on a trunk-connected AP or switch fail | VLAN not allowed on the trunk toward the relay | `show interfaces trunk` |

A systematic order: does the client send DISCOVER (client and access port)? Does the gateway receive it and relay it (`debug ip dhcp server packet` on a server, `show ip dhcp server statistics` counters)? Does the server have a matching pool with free addresses? Does the reply route back?

> **Exam tip.** If DHCP snooping is enabled on the access switch, a DHCP server or relay connected through an **untrusted** port has its OFFER and ACK dropped: the uplink toward the server must be trusted. Snooping itself is covered with Layer 2 security.

<!-- section: key-points -->
## Key points

- DORA: Discover and Request are broadcasts; server UDP 67, client UDP 68; renewal at T1 (50 %), rebinding at T2 (87.5 %).
- Server: `ip dhcp excluded-address` (global), `ip dhcp pool`, `network`, `default-router`, `dns-server`, `lease` (default 1 day).
- Verify with `show ip dhcp binding`, `show ip dhcp pool`, `show ip dhcp conflict`, `show ip dhcp server statistics`.
- Relay: `ip helper-address` on the client-facing interface; the relay sets giaddr, and the server picks the pool matching giaddr.
- Client: `ip address dhcp` on the interface; `show ip interface brief` shows Method `DHCP`.
- 169.254.x.x on clients = no DHCP reply: helper, pool, VLAN, trunk, or `no service dhcp`.
