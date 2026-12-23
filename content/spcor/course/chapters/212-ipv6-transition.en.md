A regional provider sells Internet access to 60,000 homes. It has only 4,096 public IPv4 addresses left, its access network is moving to IPv6, and many of the sites and devices that its customers use still speak only IPv4. This chapter describes five tools: NAT44, CGNAT, NAT64, DS-Lite and MAP-T. For each one, ask who holds the state, what crosses the provider's network, and which addresses are shared.

<!-- section: two-problems | objectives: 2.7.1, 2.7.2, 2.7.3 -->
## Two problems, three families of answers

The ideal is **dual stack**: each device has an IPv4 and an IPv6 address, and nothing is translated. But there aren't enough IPv4 addresses for everybody. Two problems appear:

- **Too few IPv4 addresses.** Several customers must share one.
- **Two protocols that don't understand each other.** An IPv6 host can't send a packet to an IPv4 server. And an IPv4 packet can't cross a network that routes only IPv6 without help.

| Family | What it does | Tools |
| --- | --- | --- |
| Translate IPv4 into IPv4 | Shares public addresses | NAT44, CGNAT |
| Translate between IPv6 and IPv4 | Makes the two protocols talk, or crosses an IPv6 network | NAT64, MAP-T |
| Tunnel IPv4 inside IPv6 | Crosses an IPv6 network without changing the packet | DS-Lite |

None of them replaces IPv6. A connection that uses native IPv6 needs no translation, so the more IPv6 the customers use, the smaller the translators can be.

<!-- section: nat44-cgnat | objectives: 2.7.1 -->
## NAT44, then CGNAT

**NAT44** translates an IPv4 address into another IPv4 address. The home router does it every day: all the devices of the house share its public address, and the ports separate the connections. This many-to-one form is also called PAT. It needs one public address **per customer**.

**CGNAT**, carrier-grade NAT, also called CGN or large-scale NAT, is a NAT44 inside the provider's network. It shares one public address **between customers**. The term describes its place, not its quality (RFC 6888).

Often both follow each other. This is **NAT444**: three IPv4 zones, two translations.

```text
 home                  provider access          Internet
 192.168.1.10 --[home router: NAT44]-- 100.64.7.20 --[CGNAT]-- 203.0.113.5
 private address       shared address space            public address
```

**Why 100.64.0.0/10?** The link between the home router and the CGNAT needs addresses. A private range such as 10.0.0.0/8 could already be in use inside the house, and the home router would then have the same network on both sides. RFC 6598 reserves 100.64.0.0/10, the **shared address space**, for this link. These addresses must not cross the provider's border or appear in public DNS zones.

| | NAT44 at home | CGNAT |
| --- | --- | --- |
| Operated by | The customer | The provider |
| One public address serves | One home | Many homes |
| Opening a port toward a server at home | The customer configures it | Needs the provider, or a protocol such as PCP (Port Control Protocol) |
| A complaint names a public address | It identifies the customer | The address alone identifies **nobody** |

> **Exam trap.** A customer behind CGNAT opens a port on the home router, and the game server stays unreachable from the Internet. The home router isn't at fault: the second translation knows nothing of this port.

<!-- section: ports-logs | objectives: 2.7.1 -->
## Ports and logs: the price of sharing

**Ports.** One public address has 65,536 TCP ports and as many UDP ports. The provider divides them. Suppose that it uses the 64,512 ports from 1024 upward, and gives 1,008 to each home:

- 64,512 / 1,008 = 64 homes per public address;
- 60,000 homes / 64 = 937.5, so 938 public addresses. The 4,096 addresses are enough.

All the sessions of one subscriber use the **same public address** by default ("paired" pooling, RFC 6888). Otherwise, a website that sees two addresses for one user can close the login.

A **limit per subscriber** protects the others: without it, one infected computer could take all the ports of the address. When a home reaches its limit, its new connections fail and the existing ones continue.

**Logs.** To answer a legal request, the provider must find which subscriber used an address **and a port** at a given time. Three methods:

| Method | What is written | Cost |
| --- | --- | --- |
| Log each translation | One record per connection created | A very large volume |
| Bulk port allocation | One record when a block of ports is given to a subscriber, one when it is released | Much less; a few ports of each block stay unused |
| Predefined or deterministic mapping | The mapping is calculated from the inside address: only the configuration is kept | Almost no log; less flexible use of the ports |

So a useful complaint contains the public address, the source port and an exact time. RFC 6302 asks the servers on the Internet to record the source port and a time accurate to the second. RFC 6888 also recommends not to log the destinations, for privacy, unless an administrative reason requires it.

**Applications.** Problems come from applications that need an incoming connection, or that write an IP address in their data. An application-level gateway (ALG) in the translator corrects some protocols, such as active FTP. A CGNAT that keeps the same outside port for all the destinations of one inside port (**endpoint-independent mapping**) helps games and calls between users.

The CGNAT also holds state: if it fails without a synchronized partner, the connections that cross it are lost.

<!-- section: nat64 | objectives: 2.7.2 -->
## NAT64: IPv6 clients, IPv4 servers

Some mobile customers now get an IPv6 address only. They must still reach 198.51.100.25, a site without IPv6. **NAT64** translates the packets, and **DNS64** makes the client send them there.

1. The phone asks the DNS server for an IPv6 address (AAAA record) of the site.
2. The site has only an IPv4 address (A record). DNS64 builds a AAAA record: a prefix of the provider, plus the 32 bits of the IPv4 address. With the well-known prefix, the answer is 64:ff9b::198.51.100.25, that is 64:ff9b::c633:6419.
3. The phone sends an IPv6 packet to this address. The IPv6 routing leads every address of the prefix to the NAT64.
4. The NAT64 reads the IPv4 address in the last 32 bits. It takes an IPv4 address and a port from its pool as the source, keeps this pair in a table, and sends an IPv4 packet.
5. The answer follows the table in the other direction.

This is **stateful** NAT64 (RFC 6146). Another form exists:

| | Stateful NAT64 | Stateless NAT64 |
| --- | --- | --- |
| Table of connections | Yes | No: the address is calculated |
| IPv4 addresses | Shared by many clients, with ports | One for each IPv6 host |
| Address of the IPv6 host | Any | Must contain its IPv4 address |
| Who can start | The IPv6 side, unless a static entry exists | Both sides |

Limits that decide a question:

- DNS64 and NAT64 must use the **same prefix**. Otherwise the client sends its packets to an address that nobody translates.
- An application that uses a written IPv4 address, without a DNS name, never asks DNS64. It fails.
- By default, DNS64 builds nothing for a name that has a real AAAA record.
- RFC 6146 defines the stateful translation for TCP, UDP and ICMP only. IPsec ESP directly in IP doesn't cross it.
- The well-known prefix must not represent private IPv4 addresses. For internal servers, use a prefix of your own.

> **Exam trap.** NAT64 shares IPv4 addresses only in its stateful form. "Without state" and "few public addresses for many IPv6-only hosts" don't go together.

<!-- section: ds-lite | objectives: 2.7.3 -->
## DS-Lite: IPv4 in a tunnel, NAT in the provider

In the fixed network, the homes keep IPv4 devices, such as a television or a printer. But the access network routes only IPv6. **DS-Lite**, dual-stack lite (RFC 6333), combines two known tools: a tunnel and a CGNAT.

```text
 IPv4 device --- home router (B4) ===== IPv6 network ===== AFTR --- IPv4 Internet
 192.168.1.10    no NAT           IPv4 inside IPv6         NAT44    203.0.113.5
```

- The **B4** (basic bridging broadband element) is in the home router. It puts each IPv4 packet, unchanged, into an IPv6 packet addressed to the AFTR. It shouldn't translate anything.
- The **AFTR** (address family transition router) is in the provider's network. It removes the IPv6 header, then applies NAT44 toward the Internet.
- IPv6 traffic uses neither: it is routed directly.

All homes can use the same private addresses. To separate them, the table of the AFTR also contains the **IPv6 address of the B4**. For the same reason, its log names the B4 address.

There is **one** translation, against two in NAT444. But the AFTR holds the state of all the customers, with the limits of any CGNAT.

The tunnel adds an IPv6 header of 40 bytes. An IPv4 packet of 1,500 bytes becomes 1,540. The provider raises the MTU of the links between B4 and AFTR by at least 40 bytes; otherwise a tunnel end fragments the IPv6 packet after the encapsulation, never the IPv4 packet inside, and the other end reassembles it.

> **Exam trap.** DS-Lite doesn't translate between protocols. An IPv6-only phone that must reach an IPv4 site needs NAT64, not DS-Lite.

<!-- section: map-t | objectives: 2.7.3 -->
## MAP-T: the state goes back to the home

**MAP-T** (mapping of address and port using translation, RFC 7599) serves the same need as DS-Lite, with the opposite design. The state stays in each home, and the provider's router only calculates.

1. The home router, here named **CE** (customer edge), does an ordinary NAT44. But it may only use **its own set of ports** of a shared public address.
2. It then translates the IPv4 packet into an IPv6 packet, without a table. The IPv4 addresses are placed inside the IPv6 addresses by a rule.
3. The **border relay** (BR) of the provider applies the same rules in the other direction, and sends an IPv4 packet to the Internet.

The rules give each CE its public address and its **PSID** (port set identifier), the number of its port set. Both are derived from the IPv6 prefix of the home. With 6 bits of PSID, 2^6 = 64 homes share an address. All the CEs and the BR of a domain need the same rules: with different ones, they calculate different ports, and valid packets are dropped.

Three consequences:

- **Any BR can treat any packet.** Two BRs share the load without exchanging a table, and a failure loses no translation.
- **Little to log.** The address and the port give the home by calculation, as long as the assignment of the prefixes is known.
- **A fixed number of ports.** A home can't borrow the free ports of another.

The core sees ordinary IPv6 packets, not a tunnel, so access lists and QoS can read the TCP and UDP ports.

<!-- section: comparison | objectives: 2.7.1, 2.7.2, 2.7.3 -->
## Choose from the requirement

| | CGNAT (NAT444) | Stateful NAT64 | DS-Lite | MAP-T |
| --- | --- | --- | --- | --- |
| The client speaks | IPv4 | IPv6 | IPv4 | IPv4 |
| The server speaks | IPv4 | IPv4 | IPv4 | IPv4 |
| Access network | IPv4 | IPv6 | IPv6 | IPv6 |
| Across the access network | IPv4 packet | IPv6 packet | IPv4 **inside** IPv6 | IPv4 **translated** into IPv6 |
| Connection table | Home and provider | Provider | Provider (AFTR) | Home (CE) |
| Needed besides the translator | Nothing new at home | DNS64 | B4 in the home router | MAP-T in the home router |

| Requirement in the stem | Answer |
| --- | --- |
| Save public addresses today, keep the IPv4 access network and the home routers | CGNAT |
| IPv6-only phones must open IPv4 websites | Stateful NAT64 with DNS64 |
| IPv6-only access, IPv4 devices at home, one central NAT | DS-Lite |
| IPv6-only access, IPv4 devices at home, no connection table in the provider's network | MAP-T |

> **Exam tip.** Find the word that separates DS-Lite from MAP-T: "tunnel" or "encapsulated" means DS-Lite, "translated twice" or "stateless in the provider" means MAP-T.

<!-- section: key-points -->
## Key points

- NAT44 shares an address inside a home; CGNAT shares it between homes, in the provider's network.
- 100.64.0.0/10 numbers the link between home routers and the CGNAT, and never leaves the provider.
- Behind shared addresses, a log needs the address, the port and the time; port blocks and calculated mappings reduce the volume.
- NAT64 lets IPv6 clients reach IPv4 servers; DNS64 supplies the address, with the same prefix.
- DS-Lite: B4 encapsulates, AFTR decapsulates and translates. One NAT, state in the provider, 40 bytes more.
- MAP-T: NAT and state in the CE, calculated translation in the CE and the BR.
- An address written without a DNS name fails for a NAT64 client; it works with DS-Lite and MAP-T.
