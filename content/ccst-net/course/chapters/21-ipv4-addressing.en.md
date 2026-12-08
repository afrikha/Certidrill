Every IPv4 setting a technician reads (address, subnet mask, default gateway) answers two questions: can this address be used on the internet, and which other hosts are on the same local network? The exam asks you to tell public from private addresses, to recognize the old address classes, to explain what NAT does, to convert between slash notation and subnet masks, to find the network, broadcast and host range of a subnet, and to say where a broadcast domain ends.

<!-- section: ipv4-structure | objectives: 2.2.1 -->
## IPv4 address structure

An IPv4 address has **32 bits**, written as four decimal **octets** from 0 to 255: `192.168.10.77`. It has two parts:

- the **network** part, shared by every host of the subnet;
- the **host** part, unique to each interface in that subnet.

The **subnet mask** says where the boundary is: its bits set to 1 cover the network part. It is written in dotted decimal (`255.255.255.0`) or in **slash notation** (also called CIDR or prefix notation): `/24` means the first 24 bits are the network part. `192.168.10.77/24` and `192.168.10.77` with mask `255.255.255.0` say the same thing.

Two addresses of every subnet are reserved:

- the **network address**: all host bits at 0 (the first address), which names the subnet;
- the **broadcast address**: all host bits at 1 (the last address), which reaches every host of the subnet.

So a subnet with **h** host bits has 2 to the power h addresses and **2 to the power h − 2 usable hosts**.

<!-- section: address-classes | objectives: 2.1.1 -->
## Address classes

Before 1993, IPv4 used **classful** addressing: the first octet fixed the class and the network size.

| Class | First octet | Default mask | Use |
| --- | --- | --- | --- |
| A | 1–126 | `/8` (`255.0.0.0`) | Very large networks |
| B | 128–191 | `/16` (`255.255.0.0`) | Medium networks |
| C | 192–223 | `/24` (`255.255.255.0`) | Small networks |
| D | 224–239 | None | Multicast |
| E | 240–255 | None | Reserved (experimental) |

`0` and `127` in the first octet are not class A networks for hosts: `127.0.0.0/8` is **loopback** (`127.0.0.1` is the host itself).

Today addressing is **classless** (CIDR): any prefix length can be used, and `10.20.30.0/24` is a valid subnet even though `10` is "class A". The exam still uses classes as vocabulary, for example "a class C private network" for `192.168.1.0/24`.

> **Exam trap.** The class does not give the mask of a real network: always read the mask or the prefix that is configured. `172.16.5.10/24` is a /24 subnet, whatever its class B first octet says.

<!-- section: public-private | objectives: 2.1.1 -->
## Public, private and special addresses

**Public addresses** are unique on the internet, assigned through the regional registries and service providers, and routed on the internet. **Private addresses** (RFC 1918) can be reused inside every organization and are **never routed on the internet**:

| Private block | Range | Class it falls in |
| --- | --- | --- |
| `10.0.0.0/8` | `10.0.0.0` to `10.255.255.255` | A |
| `172.16.0.0/12` | `172.16.0.0` to `172.31.255.255` | B |
| `192.168.0.0/16` | `192.168.0.0` to `192.168.255.255` | C |

Other ranges you will meet:

| Range | Meaning |
| --- | --- |
| `127.0.0.0/8` | Loopback: traffic stays inside the host |
| `169.254.0.0/16` | Link-local (**APIPA**): the client found no DHCP server and gave itself an address |
| `100.64.0.0/10` | Shared address space used by providers for carrier-grade NAT; not private, not public |
| `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` | Reserved for documentation and examples |

An APIPA address is a symptom, not a configuration (excerpt of the `ipconfig` output; the IPv6 lines are left out):

```text
C:\> ipconfig

Ethernet adapter Ethernet:

   Connection-specific DNS Suffix  . :
   Autoconfiguration IPv4 Address. . : 169.254.83.12
   Subnet Mask . . . . . . . . . . . : 255.255.0.0
   Default Gateway . . . . . . . . . :
```

This laptop can only talk to other APIPA hosts on its link: check the cable or Wi-Fi association, the VLAN of the port and the DHCP server.

> **Exam trap.** `172.32.0.1` and `192.169.1.1` are **public**: the private class B block stops at `172.31.255.255`, and the class C block is only `192.168.x.x`. `169.254.x.x` is not RFC 1918 either: it is APIPA.

<!-- section: nat | objectives: 2.1.1 -->
## NAT concepts

Private addresses cannot travel on the internet, so the edge router or firewall performs **Network Address Translation (NAT)**: it rewrites the private source address into a public one on the way out, keeps a translation table, and rewrites the replies back.

| Type | Translation | Typical use |
| --- | --- | --- |
| **Static NAT** | One private address to one public address, permanently | A server that must be reachable from the internet |
| **Dynamic NAT** | Private addresses to a pool of public addresses, first come, first served | Rare today |
| **PAT** (Port Address Translation, NAT overload) | Many private addresses to **one** public address, told apart by source port numbers | Every home router and most offices |
| **Port forwarding** | A public address and port to one inside host and port; the inside port may differ from the public one | Publishing one service behind a home router |

Cisco names the addresses from the point of view of the inside network: the **inside local** address is the address assigned to the inside host (usually private); the **inside global** address is the public address that represents it outside. **Outside local** and **outside global** describe the remote host; when the router translates no outside address, the usual case, the outside local address is the same as the outside global address.

Consequences for a technician:

- With PAT, connections **started from outside** find no entry in the table and fail, unless port forwarding or static NAT is configured.
- A device that shows a private address in `ipconfig` appears on the internet with the router's **public** address: "what is my IP" websites show the inside global address.
- Providers short of IPv4 addresses add another layer of NAT (carrier-grade NAT, `100.64.0.0/10`): the customer's router then has no public address at all, and port forwarding from the internet does not work.
- IPv6 has enough addresses that NAT is not needed to save addresses.

<!-- section: subnet-masks | objectives: 2.2.1 -->
## Subnet masks and slash notation

| Prefix | Mask | Addresses | Usable hosts |
| --- | --- | --- | --- |
| `/8` | `255.0.0.0` | 16,777,216 | 16,777,214 |
| `/16` | `255.255.0.0` | 65,536 | 65,534 |
| `/20` | `255.255.240.0` | 4,096 | 4,094 |
| `/23` | `255.255.254.0` | 512 | 510 |
| `/24` | `255.255.255.0` | 256 | 254 |
| `/25` | `255.255.255.128` | 128 | 126 |
| `/26` | `255.255.255.192` | 64 | 62 |
| `/27` | `255.255.255.224` | 32 | 30 |
| `/28` | `255.255.255.240` | 16 | 14 |
| `/29` | `255.255.255.248` | 8 | 6 |
| `/30` | `255.255.255.252` | 4 | 2 |

**Finding the subnet of an address.** In the octet where the mask is neither 255 nor 0, subtract the mask value from 256 to get the **block size**; subnets start at multiples of it.

- `192.168.10.77/26`: mask `255.255.255.192`, block 256 − 192 = 64. Subnets start at .0, .64, .128, .192, and 77 lies between 64 and 127. Network `192.168.10.64`, broadcast `192.168.10.127`, hosts `.65` to `.126` (62 hosts).
- `172.16.5.200/20`: mask `255.255.240.0`, block 16 in the third octet. 5 lies between 0 and 15. Network `172.16.0.0`, broadcast `172.16.15.255`, hosts `172.16.0.1` to `172.16.15.254` (4,094 hosts).
- `10.1.1.10/30`: block 4; 10 lies between 8 and 11. Network `10.1.1.8`, broadcast `10.1.1.11`, hosts `.9` and `.10`: the classic point-to-point link between two routers.

A **subnet calculator** (a website or app) does this arithmetic: enter the address and the mask or prefix, and it returns the network address, broadcast address, first and last usable hosts and the host count. Use it at work to check your result, but the exam expects you to do simple masks by hand.

**Same subnet or not?** Two hosts talk directly only if they are in the same subnet; otherwise they go through the **default gateway**. Hosts `192.168.1.100/25` and `192.168.1.130/25` are in **different** subnets (`.0` to `.127` and `.128` to `.255`), so they need a router even if they sit on the same switch.

An excerpt of `ipconfig` on a host of the `.64/26` subnet:

```text
C:\> ipconfig

Ethernet adapter Ethernet:

   Connection-specific DNS Suffix  . : example.com
   IPv4 Address. . . . . . . . . . . : 192.168.10.77
   Subnet Mask . . . . . . . . . . . : 255.255.255.192
   Default Gateway . . . . . . . . . : 192.168.10.65
```

The gateway `192.168.10.65` is in the host's subnet (`.64/26`), so the settings are consistent. A gateway of `192.168.10.1` with this mask would be outside the subnet: the setting is wrong, because a default gateway must be on the host's own subnet. Remote destinations then usually fail, although the exact symptom depends on the operating system, and a router that answers ARP for other addresses (proxy ARP) can hide the error.

> **Exam trap.** Usable hosts are 2 to the power h **minus 2**: a `/28` gives 14 hosts, not 16. The network and broadcast addresses can never be assigned to a host.

<!-- section: broadcast-domain | objectives: 2.2.1 -->
## Broadcast domains

A **broadcast** is a frame or packet for every host of the local network: the destination MAC address is `ff:ff:ff:ff:ff:ff`, and the IPv4 destination is `255.255.255.255` (limited broadcast) or the subnet's broadcast address. DHCP Discover and ARP requests are broadcasts.

A **broadcast domain** is the set of devices that receive each other's broadcasts.

| Device | Effect on broadcasts |
| --- | --- |
| Hub, access point, layer 2 switch (same VLAN) | Forwards them out every port: one broadcast domain |
| VLAN | Each VLAN is a separate broadcast domain, usually one subnet |
| Router, layer 3 switch routing between VLANs | Does **not** forward broadcasts: each interface is its own broadcast domain |

Smaller subnets mean smaller broadcast domains: less broadcast traffic for each host and a smaller area affected by a problem. It also explains why a DHCP server on another subnet needs a relay agent: the client's Discover broadcast stops at the router.

> **Exam tip.** Count broadcast domains by counting **router interfaces in use and VLANs**, not switches. Three switches in one VLAN behind one router interface form one broadcast domain.

<!-- section: key-points -->
## Key points

- IPv4: 32 bits; the mask or `/prefix` separates network and host bits; usable hosts = 2 to the power h − 2.
- Classes A (1–126, /8), B (128–191, /16), C (192–223, /24), D multicast, E reserved; real networks are classless, so read the configured mask.
- RFC 1918: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`; loopback `127.0.0.0/8`; APIPA `169.254.0.0/16` means no DHCP lease.
- NAT maps private to public addresses; PAT shares one public address using ports; port forwarding or static NAT is needed for inbound access.
- Block size = 256 − mask octet; find network, broadcast and host range; a subnet calculator checks the result.
- Switches and VLANs bound broadcast domains at layer 2; routers stop broadcasts.
