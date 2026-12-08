IPv6 replaces the 32-bit IPv4 address with a 128-bit one, and every current operating system runs it by default, so a technician sees IPv6 addresses in every `ipconfig` output. The exam asks you to read and shorten an IPv6 address, to understand what a prefix and a prefix length are, and to recognize the address types: global unicast, link-local, unique local, multicast, anycast, loopback and unspecified.

<!-- section: ipv6-format | objectives: 2.3.1 -->
## IPv6 address format

An IPv6 address has **128 bits**, written as **eight groups of four hexadecimal digits** (0–9, a–f) separated by colons. Each group (sometimes called a hextet) is 16 bits.

`2001:0db8:0000:0000:0000:ff00:0042:8329`

Two rules shorten it:

1. **Leading zeros** in a group can be dropped: `0db8` becomes `db8`, `0042` becomes `42`, `0000` becomes `0`.
2. **One** run of consecutive all-zero groups can be replaced by `::`. It can be used **only once** in an address, otherwise the length of each run could not be worked out.

| Full address | Shortened |
| --- | --- |
| `2001:0db8:0000:0000:0000:ff00:0042:8329` | `2001:db8::ff00:42:8329` |
| `2001:0db8:0a0b:0000:0000:0000:0000:0001` | `2001:db8:a0b::1` |
| `fe80:0000:0000:0000:0000:0000:0000:0001` | `fe80::1` |
| `0000:0000:0000:0000:0000:0000:0000:0001` | `::1` |

Current practice writes letters in lowercase and uses `::` on the longest run of zero groups.

> **Exam trap.** Only **leading** zeros can be dropped. `2001:db8:a0b0::1` and `2001:db8:a0b::1` are different addresses. An address with two `::`, such as `2001:db8::1::5`, is invalid.

<!-- section: prefixes | objectives: 2.3.1 -->
## Prefixes and prefix length

IPv6 has no dotted subnet mask: the network part is always given as a **prefix length**, in slash notation, as in IPv4 CIDR. `2001:db8:acad:10::25/64` means that the first 64 bits (`2001:db8:acad:10`) are the prefix and the last 64 bits (`::25`) identify the interface. The subnet itself is written `2001:db8:acad:10::/64`.

A global unicast address usually has three parts:

| Part | Typical size | Who sets it |
| --- | --- | --- |
| Global routing prefix | 48 bits (a `/48` for a site) | The provider or registry |
| Subnet ID | 16 bits | The organization, one value per subnet (VLAN) |
| Interface ID | 64 bits | The host (automatically) or the administrator |

Key sizes:

- A **`/64`** is the standard size of one LAN subnet (one VLAN): automatic address configuration (SLAAC) needs a 64-bit interface ID. It holds 2 to the power 64 addresses; nobody counts "usable hosts" in IPv6.
- A site that receives a **`/48`** can create 2 to the power 16 = **65,536** `/64` subnets. A home that receives a `/56` can create **256** of them. RFC 6177 no longer recommends a `/48` as the single default for every site and suggests smaller blocks, such as a `/56`, for homes.
- Every bit you move to the right halves the size: a `/63` holds two `/64` subnets.

**How hosts get an address.** Every IPv6 interface creates a **link-local** address on its own. A router on the link sends **Router Advertisements** with the subnet prefix; hosts then build a global address themselves (**SLAAC**: Stateless Address Autoconfiguration), get one from a **DHCPv6** server, or receive a manual one. The interface ID is either derived from the MAC address (EUI-64) or random; current operating systems use random and temporary IDs for privacy.

<!-- section: address-types | objectives: 2.3.1 -->
## Address types

IPv6 has three kinds of addresses: **unicast** (one interface), **multicast** (a group of interfaces) and **anycast** (the nearest of several interfaces). There is **no broadcast** in IPv6: multicast does that job.

| Type | Prefix | Recognize it by | Use |
| --- | --- | --- | --- |
| **Global unicast** | `2000::/3` | Starts with `2` or `3` (except the documentation blocks below) | Routable on the internet, like a public IPv4 address |
| **Link-local** | `fe80::/10` | Starts with `fe80` | Automatic on every IPv6 interface; valid only on the local link, never routed; used by neighbor discovery and as the default gateway address |
| **Unique local** (ULA) | `fc00::/7` | Starts with `fd` in practice | Internal use, not routed on the internet, like RFC 1918 in IPv4 |
| **Multicast** | `ff00::/8` | Starts with `ff` | One-to-many: `ff02::1` all nodes on the link, `ff02::2` all routers on the link |
| **Anycast** | From the unicast space | Looks like unicast | The same address on several devices; traffic goes to the nearest one |
| **Loopback** | `::1/128` | `::1` | The host itself, like `127.0.0.1` |
| **Unspecified** | `::/128` | `::` | "No address yet", used as a source before an address is assigned |

`2001:db8::/32` is reserved for **documentation**: it appears in examples, never on a real network. Since 2024, RFC 9637 also reserves `3fff::/20` for documentation; both blocks sit in the `2000::/3` range but are never routed on the internet.

> **Exam trap.** A client with only an `fe80::` address has IPv6 running but **no global connectivity**: link-local addresses are created automatically and never cross a router. Having **only** link-local is like having only an APIPA address in IPv4, but having one **as well as** a global address is normal.

<!-- section: reading-ipv6 | objectives: 2.3.1 -->
## Reading IPv6 on a client

An excerpt of `ipconfig` on a dual-stack laptop (the line with the IPv4 default gateway is left out):

```text
C:\> ipconfig

Ethernet adapter Ethernet:

   Connection-specific DNS Suffix  . : example.com
   IPv6 Address. . . . . . . . . . . : 2001:db8:acad:10::25
   Temporary IPv6 Address. . . . . . : 2001:db8:acad:10:5d1c:9a2e:71b0:4f3c
   Link-local IPv6 Address . . . . . : fe80::5d1c:9a2e:71b0:4f3c%12
   IPv4 Address. . . . . . . . . . . : 192.168.10.77
   Subnet Mask . . . . . . . . . . . : 255.255.255.192
   Default Gateway . . . . . . . . . : fe80::1%12
```

How to read it:

- The host is **dual stack**: it has IPv4 and IPv6 settings at the same time.
- `2001:db8:acad:10::25` is a global unicast address in subnet `2001:db8:acad:10::/64`; the **temporary** address in the same prefix changes regularly, for privacy, and the host can prefer it for the connections it starts (RFC 8981).
- The link-local address ends with `%12`: the **zone index**, the number of the interface, needed because every interface has an `fe80::` address.
- The IPv6 default gateway is the router's **link-local** address (`fe80::1`), which is normal: hosts learn it from Router Advertisements.

| IPv4 | IPv6 equivalent |
| --- | --- |
| 32 bits, dotted decimal | 128 bits, hexadecimal groups |
| Mask or `/prefix` | `/prefix` only, `/64` for a LAN |
| Public address | Global unicast (`2000::/3`) |
| Private (RFC 1918) | Unique local (`fc00::/7`) |
| APIPA `169.254.0.0/16` | Link-local `fe80::/10` (always present) |
| Loopback `127.0.0.1` | `::1` |
| Broadcast | Multicast (`ff02::1`) |
| ARP | Neighbor Discovery (ICMPv6) |
| NAT to save addresses | Not needed: enough global addresses |

> **Exam tip.** To classify an IPv6 address quickly, read its first digits: `2` or `3` global unicast (unless it is in a documentation block, `2001:db8::/32` or `3fff::/20`), `fe80` link-local, `fd` unique local, `ff` multicast, `::1` loopback.

<!-- section: key-points -->
## Key points

- 128 bits, eight groups of four hex digits; drop leading zeros; `::` replaces one run of zero groups, once.
- The prefix length is always in slash notation; a LAN subnet is a `/64` (64-bit interface ID); a `/48` gives 65,536 `/64` subnets.
- Global unicast `2000::/3`, link-local `fe80::/10` (automatic, not routed), unique local `fc00::/7` (`fd` in practice), multicast `ff00::/8`, loopback `::1`, unspecified `::`, documentation `2001:db8::/32` and `3fff::/20`.
- No broadcast in IPv6; anycast delivers to the nearest of several interfaces.
- Hosts get addresses by SLAAC, DHCPv6 or manually; Windows shows temporary addresses and a `%` zone index on link-local addresses.
