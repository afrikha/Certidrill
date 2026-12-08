Addresses decide who can reach what: firewall rules, ACLs, logs and investigations all rely on them. The exam asks you to read IPv4, IPv6 and MAC addresses with a security eye, size a range in CIDR notation, explain why networks are segmented, what NAT hides and does not protect, and how public and private networks differ.

<!-- section: ip-addresses | objectives: 2.2.1 -->
## IPv4 and IPv6 addresses

An **IPv4** address has 32 bits, written in dotted decimal (`192.0.2.10`); an **IPv6** address has 128 bits, written in hexadecimal groups (`2001:db8:10::25`). Security controls (ACLs, firewall rules, allow lists) and logs identify hosts by these addresses, which has two consequences:

- A source address can be **spoofed**, so an address alone is weak proof of identity.
- Addresses given by DHCP change: to attribute an event to a device, match the log's **timestamp** with the DHCP lease or the NAT log.

| Range | Meaning | Security note |
| --- | --- | --- |
| `127.0.0.0/8`, `::1` | Loopback | Traffic never leaves the host |
| `169.254.0.0/16` | IPv4 link-local (APIPA) | The client found no DHCP server: check DHCP, or a starvation attack |
| `fe80::/10` | IPv6 link-local | On every IPv6 interface, even when nobody configured IPv6 |
| `fc00::/7` | IPv6 unique local addresses | Private use, not routed on the internet |
| `2000::/3` | IPv6 global unicast | Reachable from the internet unless a firewall blocks it |

IPv6 brings specific points:

- There is usually **no NAT** in IPv6: every device can have a globally routable address, so the **firewall** policy, not address translation, decides what is reachable.
- An interface ID derived from the MAC address lets a device be tracked across networks; current operating systems use **random or temporary** interface IDs instead.
- Hosts learn their gateway from **Router Advertisements**: a rogue router can advertise itself. Switches filter them with **RA Guard**.
- Operating systems enable IPv6 by default. On a **dual-stack** network, IPv6 traffic must be filtered and monitored as strictly as IPv4, or it becomes a path around the controls.

> **Exam trap.** A host with a `169.254.x.x` address did not receive a DHCP lease; it is not a public or attacker address. An `fe80::` address on a client is normal and does not mean IPv6 was deployed.

<!-- section: mac-addresses | objectives: 2.2.2 -->
## MAC addresses

A **MAC address** is the 48-bit hardware address of a network interface, written `00-1a-2b-3c-4d-5e` (Windows) or `00:1a:2b:3c:4d:5e`. In an address assigned by the manufacturer, the first 24 bits (the **OUI**) identify the manufacturer; a randomized address does not.

- It is used only on the **local segment**: routers rewrite the frame, so a server never sees the MAC address of a remote client.
- It is easy to **change in software**, so it is not proof of identity (MAC filtering, MAC-based access lists).
- Phones and laptops use **randomized (private) MAC addresses** on Wi-Fi, which protects users' privacy but breaks inventories and filters based on MAC addresses.
- **MAC flooding**: an attacker sends frames from thousands of fake MAC addresses to fill the switch's MAC address table, so the switch floods frames to every port of the VLAN and the attacker sees others' traffic. **Port security** limits the number of MAC addresses on an access port.

<!-- section: cidr | objectives: 2.2.4 -->
## CIDR notation

**CIDR** notation writes a network as an address followed by `/` and the **prefix length**: the number of bits that identify the network. The rest identifies hosts: a `/n` IPv4 block holds 2 to the power (32 − n) addresses; the first is the network address and the last the broadcast address.

| Prefix | Mask | Addresses | Usable hosts |
| --- | --- | --- | --- |
| `/8` | `255.0.0.0` | 16,777,216 | 16,777,214 |
| `/16` | `255.255.0.0` | 65,536 | 65,534 |
| `/24` | `255.255.255.0` | 256 | 254 |
| `/26` | `255.255.255.192` | 64 | 62 |
| `/28` | `255.255.255.240` | 16 | 14 |
| `/30` | `255.255.255.252` | 4 | 2 |
| `/32` | `255.255.255.255` | 1 | One host |

Example: `192.168.10.64/26` covers `192.168.10.64` to `192.168.10.127`; hosts use `.65` to `.126`. IPv6 LANs use `/64` subnets.

Why it matters for security: a rule is only as precise as its prefix. Allowing `203.0.113.0/24` opens a service to 256 addresses when one partner host (`203.0.113.25/32`) needed it, and `0.0.0.0/0` means **any** IPv4 address.

<!-- section: segmentation | objectives: 2.2.3 -->
## Network segmentation

**Segmentation** divides a network into smaller zones (subnets, usually one **VLAN** each) and controls the traffic between them with **ACLs or firewalls**. It applies least privilege to the network.

| Without segmentation | With segmentation |
| --- | --- |
| A compromised laptop reaches every server and device | The attacker must cross a filtering point to move laterally |
| Malware and broadcasts spread across the whole network | Incidents stay contained in one zone |
| Every system falls under the strictest compliance rules | Sensitive data (for example payment cards) sits in a small, audited zone |

Typical zones: users, servers, management, **guest Wi-Fi** (internet only), **IoT devices** (cameras, printers), voice, and a **DMZ** for public servers. **Microsegmentation** goes further and filters traffic between individual workloads. An **air gap** (no network connection at all) is the extreme form, for the most critical systems.

> **Exam tip.** VLANs separate traffic at layer 2, but segmentation only protects if the traffic **between** VLANs is filtered. A router that routes everything between VLANs gives little security.

<!-- section: nat | objectives: 2.2.5 -->
## NAT

**Network Address Translation** rewrites addresses at the network edge, usually so that hosts with private addresses can use the router's public address.

| Type | Translation | Typical use |
| --- | --- | --- |
| **Static NAT** | One private address to one public address, permanently | A server that must be reachable from the internet |
| **Dynamic NAT** | Private addresses to a pool of public addresses, first come first served | Rare today |
| **PAT** (NAT overload) | Many private addresses to one public address, told apart by port numbers | Every home and small-office router |
| **Port forwarding** | A public address and port to one inside host and port | Publishing one service from a SoHo router |

Cisco names the addresses **inside local** (the private address of the inside host), **inside global** (its public address after translation), **outside local** and **outside global** (the remote host):

```text
R1# show ip nat translations
Pro Inside global      Inside local       Outside local      Outside global
tcp 203.0.113.5:1024   192.168.1.10:49812 198.51.100.20:443  198.51.100.20:443
tcp 203.0.113.5:1025   192.168.1.11:50120 198.51.100.20:443  198.51.100.20:443
```

Security effects:

- NAT **hides the internal addressing** and, with PAT, unsolicited inbound connections find no translation, so they are dropped. This is a side effect, **not a firewall**: there is no inspection and no policy.
- **Port forwarding and static NAT expose** an inside host to the whole internet. Static NAT maps the whole address, so every port of the host is reachable unless a firewall filters it; port forwarding exposes only the forwarded port. The host must be patched and, ideally, placed in a DMZ.
- Many users share one public address: to identify who did something, you need the **NAT translation logs** with timestamps and ports.

> **Exam trap.** "We use NAT, so we don't need a firewall" is wrong. NAT does not inspect traffic, does not stop outbound malware connections and does not exist for most IPv6 traffic.

<!-- section: public-private | objectives: 2.2.6 -->
## Public and private networks

**Public and private addresses.** Public addresses are unique on the internet and routable there. Private addresses (RFC 1918) can be reused in every organization and are **not routed on the internet**; reaching the internet requires NAT.

| Private IPv4 block | Range |
| --- | --- |
| `10.0.0.0/8` | `10.0.0.0` to `10.255.255.255` |
| `172.16.0.0/12` | `172.16.0.0` to `172.31.255.255` |
| `192.168.0.0/16` | `192.168.0.0` to `192.168.255.255` |

`172.32.0.1` is a public address. A private source address arriving from the internet is spoofed: edge filters drop it.

**Trusted and untrusted networks.** A private network (home, office) is managed and trusted to some degree; a public network (hotel, airport, coffee-shop Wi-Fi) is not: other users can capture traffic or run a fake access point. On a public network, use a **VPN**, HTTPS only, and turn off file sharing. Windows applies this through **network profiles**: **Public** is the default for unidentified networks and the most restrictive, **Private** is for home networks, **Domain** applies automatically when a domain controller is reachable.

```powershell
Get-NetConnectionProfile
Set-NetConnectionProfile -InterfaceAlias "Wi-Fi" -NetworkCategory Public
```

<!-- section: key-points -->
## Key points

- IP addresses identify hosts in rules and logs but can be spoofed; match DHCP and NAT logs by timestamp.
- `169.254.0.0/16`: no DHCP lease. `fe80::/10`: IPv6 link-local. IPv6 has no NAT: the firewall decides reachability; watch rogue RAs and dual stack.
- MAC addresses stay on the local segment, are easy to change and are often randomized; port security limits MAC flooding.
- CIDR `/n`: 2 to the power (32 − n) addresses; `/32` is one host, `0.0.0.0/0` is any.
- Segmentation (VLANs plus filtering between them) limits lateral movement and compliance scope.
- NAT and PAT hide addresses but are not a firewall; port forwarding exposes a host.
- RFC 1918: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`. Public Wi-Fi: VPN and the Windows Public profile.
