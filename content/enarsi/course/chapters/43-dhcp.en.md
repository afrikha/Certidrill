"The users on the new floor get 169.254 addresses" and "the IPv6 hosts have an address but cannot leave the subnet" are two classic tickets, and both are usually configuration faults that a few show commands reveal. ENARSI expects you to troubleshoot the IOS DHCP server, the relay agent, the router as a DHCP client, the options that carry extra parameters, and the IPv6 side: SLAAC, stateless and stateful DHCPv6, the RA flags that steer hosts between them, and the DHCPv6 relay. The examples use R1 as the access router (GigabitEthernet0/0/1, 10.1.10.1/24, users), R2 as a central server (10.1.99.2), and documentation prefixes in 2001:db8::/32.

<!-- section: dhcpv4-operation | objectives: 4.4.1 -->
## How DHCPv4 works

A client with no address broadcasts a **Discover**, the server answers with an **Offer**, the client broadcasts a **Request** for the offered address, and the server confirms with an **Ack** (DORA). Clients use UDP 68 and servers UDP 67. Because the Discover is a broadcast to 255.255.255.255, it never leaves the local subnet on its own: either the server sits on that subnet, or a router on that subnet relays the message. Until it has an address, the client broadcasts from source address 0.0.0.0 (RFC 2131), so an inbound ACL on the client-facing interface that permits only the subnet's own addresses drops the Discover before the router can serve or relay it, while bound clients that renew by unicast keep working.

The server keeps a **binding** for each lease, and the client must renew it before it expires. RFC 3927 lets a host that has no routable address configure an IPv4 link-local address in 169.254.0.0/16, so a 169.254 address on a DHCP client means it holds no lease: the first clue that DORA never completed.

| Symptom | Where to look first |
| --- | --- |
| Client has a 169.254 address | No Offer received: relay, ACL, server service or pool selection |
| Client gets an address from the wrong subnet | Pool selection (giaddr or receiving interface) |
| Client has an address but no default gateway or DNS | Pool options (`default-router`, `dns-server`) |
| Some clients fail, others work | Pool exhausted, conflicts, excluded range too wide |

<!-- section: ios-dhcp-server | objectives: 4.4.1 -->
## The IOS DHCP server

On IOS XE the DHCP server and relay agent are **enabled by default**; `no service dhcp` disables both, and UDP port 67 is open only while the service runs. A typical pool on R1 for its own LAN:

```text
R1(config)# ip dhcp excluded-address 10.1.10.1 10.1.10.20
R1(config)# ip dhcp pool USERS
R1(dhcp-config)# network 10.1.10.0 255.255.255.0
R1(dhcp-config)# default-router 10.1.10.1
R1(dhcp-config)# dns-server 10.1.99.53
R1(dhcp-config)# domain-name example.com
R1(dhcp-config)# lease 0 8
```

Points the exam likes:

- **Excluded addresses.** `ip dhcp excluded-address low [high]` keeps static addresses (gateways, servers, printers) out of the pool. The address of the server interface is excluded automatically; any other static address that is not excluded will eventually be offered.
- **Lease.** The default lease is **one day**. `lease {days [hours [minutes]] | infinite}` changes it; `lease 0 8` is eight hours.
- **Default router.** A pool without `default-router` hands out addresses that work only on the local subnet.
- **Pool selection.** If the request arrives with **giaddr zero** (client directly connected), the server uses the pool whose subnet matches the receiving interface, including secondary subnets. If **giaddr is non-zero** (relayed), it uses the pool whose subnet contains giaddr. No matching pool means no Offer at all.
- **Manual bindings.** A pool can reserve an address with `host` plus `client-identifier` (option 61) or `hardware-address`.

**Conflict detection.** Before offering an address the server pings it, by default with **two** packets (`ip dhcp ping packets 0` disables the check). If something answers, the address is a **conflict**: it is removed from the pool until an administrator clears it. A pool that shrinks for no visible reason often has many entries in `show ip dhcp conflict`; after fixing the cause, `clear ip dhcp conflict *` returns them. Conflict logging is on by default; without a database agent (`ip dhcp database url`) Cisco recommends `no ip dhcp conflict logging`.

| Command | Purpose |
| --- | --- |
| `show ip dhcp binding [address]` | Leases granted: address, client identifier or hardware address, expiry |
| `show ip dhcp conflict [address]` | Addresses removed from the pool because they answered the ping |
| `show ip dhcp pool [name]` | Pool sizes and leased counts |
| `show ip dhcp server statistics` | Message counters (Discover, Offer, Request, Ack, Nak) |
| `clear ip dhcp binding {address or *}` | Delete leases |
| `clear ip dhcp server statistics` | Reset the counters |
| `debug ip dhcp server packet` / `events` | Decode each message, follow pool and binding events |

> **Exam trap.** A pool is not tied to an interface by name. The server picks it from the receiving interface or from giaddr, so a pool whose `network` statement does not match the client subnet is simply never used, and the client never receives an Offer.

<!-- section: dhcp-relay | objectives: 4.4.1 -->
## DHCP relay agent

When the server is on another subnet, the router facing the clients must relay. The relay is enabled on an interface only by `ip helper-address`, configured on the **interface that receives the client broadcasts**:

```text
R1(config)# interface GigabitEthernet0/0/1
R1(config-if)# ip address 10.1.10.1 255.255.255.0
R1(config-if)# ip helper-address 10.1.99.2
```

R1 rewrites the destination 255.255.255.255 to 10.1.99.2, writes the receiving interface address (10.1.10.1) into **giaddr**, and forwards the message as unicast. R2 selects the pool that contains 10.1.10.1 and replies to the relay, which delivers the Offer to the client. A helper address forwards more than DHCP: by default it also relays the UDP ports for Time (37), IEN-116 name service (42), TACACS (49), DNS (53), BOOTP/DHCP (67, 68), TFTP (69) and NetBIOS (137, 138).

Troubleshooting checklist for relayed clients:

1. `ip helper-address` is on the client-facing interface (not on the uplink) and points to the right server.
2. `service dhcp` has not been disabled on the relay.
3. The server has a pool whose subnet contains giaddr, and a route back to that giaddr.
4. No ACL on the path drops UDP 67 between relay and server.

**Option 82 (relay agent information).** A relay can insert option 82, which carries port-specific information (circuit ID, remote ID) the server can use to choose addresses; on a Cisco relay it is not inserted by default (`ip dhcp relay information option` enables it). The trap is the reverse case: a Layer 2 switch between the clients and the relay inserts option 82 but leaves **giaddr at zero**. By default the IOS relay agent **discards** a packet whose giaddr is zero and that already contains option 82. The fix is `ip dhcp relay information trusted` on the receiving interface or `ip dhcp relay information trust-all` globally, which Cisco recommends when a switch between the client and the relay agent may insert option 82.

> **Exam tip.** If relayed clients stop getting addresses after an access switch starts inserting option 82 without setting giaddr, suspect the relay discarding the untrusted option 82, not the pool.

<!-- section: dhcp-client | objectives: 4.4.1 -->
## The router as a DHCP client

An interface obtains its address with `ip address dhcp`, which is common on Internet-facing links:

```text
R1(config)# interface GigabitEthernet0/0/0
R1(config-if)# ip address dhcp
R1(config-if)# ip dhcp client client-id GigabitEthernet0/0/0
```

The client sends option 61 (client identifier), can request a lease time with option 51 (`ip dhcp client lease`), and uses option 55 (parameter request list) to ask for options; `no ip dhcp client request option-name` removes an option from that list. When a provider expects specific values, `ip dhcp client client-id`, `ip dhcp client class-id` and `ip dhcp client hostname` set what the client sends.

When the server returns a **router option (option 3)**, IOS XE installs a default route through that gateway with an administrative distance of **254**, so any static or dynamic default route with a lower distance wins. `ip dhcp client default-router distance value` (interface mode) changes it, and the new distance applies only after a new DORA: bounce the interface, or run `release dhcp` and then `renew dhcp` followed by the interface name. RFC 3442 says that a client that receives both classless static routes (option 121) and a router option must ignore the router option; note that the IOS XE client does not request option 121 by default (its default request list omits `classless-static-route`).

<!-- section: dhcp-options | objectives: 4.4.1 -->
## DHCP options

Besides the dedicated pool commands, any option can be sent with `option code [instance number] {ascii string | hex string | ip address}`. The best-known example is **option 150**, the Cisco TFTP server list used by IP phones:

```text
R1(config)# ip dhcp pool PHONES
R1(dhcp-config)# network 10.1.20.0 255.255.255.0
R1(dhcp-config)# default-router 10.1.20.1
R1(dhcp-config)# option 150 ip 10.1.99.150
```

| Option | Content | Configured by |
| --- | --- | --- |
| 3 | Default router | `default-router` (server) |
| 12 | Client host name | `ip dhcp client hostname` (client) |
| 51 | Lease time | `lease` (server), `ip dhcp client lease` (client request) |
| 55 | Parameter request list | Client; `ip dhcp client request` |
| 61 | Client identifier | `client-identifier` (manual binding), `ip dhcp client client-id` |
| 82 | Relay agent information | Relay agent, or a Layer 2 switch between the clients and the relay |
| 121 | Classless static routes | Server option; per RFC 3442, a client that receives it ignores option 3 (not requested by default by the IOS XE client) |
| 150 | TFTP servers (Cisco) | `option 150 ip address` |

<!-- section: dhcpv6 | objectives: 4.4.1 -->
## IPv6 address assignment and DHCPv6

IPv6 hosts learn their **default gateway only from Router Advertisements**: DHCPv6 carries no default gateway option. The RA also tells the host how to obtain its address through three flags.

| Method | RA flags (router side) | Address from | DNS from |
| --- | --- | --- | --- |
| SLAAC | A bit set in the prefix (default) | Host builds it from the RA prefix | Not from DHCPv6 |
| Stateless DHCPv6 | A set, **O** set: `ipv6 nd other-config-flag` | SLAAC | DHCPv6 Information-request and Reply |
| Stateful DHCPv6 | **M** set: `ipv6 nd managed-config-flag`; usually A cleared with `ipv6 nd prefix prefix valid-lifetime preferred-lifetime no-autoconfig` | DHCPv6 server | DHCPv6 server |

Neither M nor O is set by default. With M set, the host may also obtain other parameters, whatever O says. The prefix advertised by default has the L and A bits set, a valid lifetime of 2,592,000 seconds and a preferred lifetime of 604,800 seconds. In the `ipv6 nd prefix` syntax, `no-autoconfig` comes after the two lifetimes, which is why the example below writes the default values explicitly.

DHCPv6 clients use UDP **546**, servers and relays UDP **547**. A client sends Solicit to the link-scoped multicast **ff02::1:2** (All_DHCP_Relay_Agents_and_Servers); the full exchange is Solicit, Advertise, Request, Reply, or just Solicit and Reply with **Rapid Commit** when both sides allow it. A stateful server on R1:

```text
R1(config)# ipv6 dhcp pool V6-USERS
R1(config-dhcpv6)# address prefix 2001:db8:10::/64
R1(config-dhcpv6)# dns-server 2001:db8:99::53
R1(config-dhcpv6)# domain-name example.com
R1(config-dhcpv6)# exit
R1(config)# interface GigabitEthernet0/0/1
R1(config-if)# ipv6 address 2001:db8:10::1/64
R1(config-if)# ipv6 dhcp server V6-USERS
R1(config-if)# ipv6 nd managed-config-flag
R1(config-if)# ipv6 nd prefix 2001:db8:10::/64 2592000 604800 no-autoconfig
```

For stateless DHCPv6, the pool holds only `dns-server` and `domain-name`, and the interface sets `ipv6 nd other-config-flag` instead. A stateless server keeps no bindings, so an empty `show ipv6 dhcp binding` is normal there.

On the client side, `ipv6 address autoconfig` uses SLAAC, `ipv6 address dhcp [rapid-commit]` requests a stateful address, and `ipv6 dhcp client pd {prefix-name | hint prefix}` requests a delegated prefix from an upstream router.

<!-- section: dhcpv6-relay | objectives: 4.4.1 -->
## DHCPv6 relay

`ipv6 dhcp relay destination ipv6-address [interface]` on the client-facing interface enables the relay and sets where Relay-forward messages go; the relay is disabled by default. A global unicast destination is routed normally; a **link-local or link-scoped multicast** destination requires the output interface. The relay records an address of the receiving link in the **link-address** field, which the server may use to identify the client's link (RFC 8415), much like giaddr in IPv4.

```text
R1(config)# interface GigabitEthernet0/0/1
R1(config-if)# ipv6 dhcp relay destination 2001:db8:99::2
```

Client, server and relay functions are **mutually exclusive** on an interface. Trying to add a second role is refused with "Interface is in DHCP client mode", "server mode" or "relay mode". `show ipv6 dhcp interface` shows the role, here on a router whose interface relays to a link-local server address:

```text
Router# show ipv6 dhcp interface FastEthernet 0/0
FastEthernet0/0 is in relay mode
  Relay destinations:
    FE80::250:A2FF:FEBF:A056 via FastEthernet0/1
```

On a server, the same command shows the pool in use, the preference and the Rapid Commit setting:

```text
Router1# show ipv6 dhcp interface
Ethernet2/1 is in server mode
  Using pool: svr-p1
  Preference value: 20
  Rapid-Commit is disabled
```

> **Exam trap.** The relay still does nothing useful if the RA does not send hosts to DHCPv6. Without the M or O flag on that interface, hosts generally do not start DHCPv6, so check `ipv6 nd managed-config-flag` or `ipv6 nd other-config-flag` before the relay.

<!-- section: dhcp-troubleshooting | objectives: 4.4.1 -->
## Troubleshooting method

For IPv4, follow the DORA path from the client towards the server:

1. **Client side.** A 169.254 address means no lease (usually no Offer). Check the VLAN, the port and any client-side filter.
2. **First-hop router.** Is it the server (`service dhcp`, a pool matching the interface subnet) or a relay (`ip helper-address` on that interface)? If a Layer 2 switch upstream inserts option 82, is it arriving with giaddr zero?
3. **Server.** `debug ip dhcp server packet` shows whether Discovers arrive and Offers leave. No Discover means a relay or path problem; a Discover without Offer means pool selection, exhaustion or conflicts (`show ip dhcp pool`, `show ip dhcp conflict`).
4. **Options.** An address without gateway or DNS points to the pool options; a router client whose DHCP default route is missing is often losing to a better default route (distance 254).

For IPv6, start with the RA flags, then the DHCPv6 role of each interface (`show ipv6 dhcp interface`), then the pool (`show ipv6 dhcp pool`) and leases (`show ipv6 dhcp binding`), and use `debug ipv6 dhcp` to watch Solicit and Reply.

<!-- section: key-points -->
## Key points

- IOS XE runs the DHCP server and relay by default; `no service dhcp` stops both.
- Pool selection uses the receiving interface subnet (giaddr zero) or giaddr (relayed); no matching pool, no Offer.
- Exclude static addresses; the default lease is one day; conflicts leave the pool until cleared with `clear ip dhcp conflict`.
- `ip helper-address` goes on the client-facing interface and also forwards TFTP, DNS, TACACS, Time, NetBIOS and IEN-116 by default.
- The relay drops option 82 with giaddr zero unless `ip dhcp relay information trusted` or `trust-all` is configured.
- A DHCP-learned default route has administrative distance 254; per RFC 3442 a client that receives option 121 ignores option 3.
- `option 150 ip address` sends the Cisco TFTP server list to phones.
- IPv6 hosts get their gateway only from RAs; M flag means stateful DHCPv6, O flag means stateless.
- DHCPv6 uses UDP 546/547 and ff02::1:2; client, server and relay roles are mutually exclusive on an interface.
- A link-local relay destination needs an output interface; `show ipv6 dhcp interface` shows each interface role.
