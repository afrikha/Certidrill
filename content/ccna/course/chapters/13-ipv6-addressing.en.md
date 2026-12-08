IPv6 questions on the CCNA give you an address, a prefix, a MAC address or a `show ipv6 interface` output and ask what is wrong or what the address will be. You need to read and shorten 128-bit addresses without mistakes, recognize the unicast types by their prefix, size prefixes (/48, /56, /64, /127, /128), derive a modified EUI-64 interface ID from a MAC address, and know how an interface gets its addresses: static, EUI-64, SLAAC or DHCPv6. This chapter covers each, with the IOS XE commands and the faults they explain.

<!-- section: address-notation | objectives: 1.4.1 -->
## Writing and shortening IPv6 addresses

An IPv6 address is 128 bits written as eight 16-bit groups (hextets) in hexadecimal. Two rules shorten it:

1. Leading zeros of each group can be dropped: `0db8` becomes `db8`, `0000` becomes `0`.
2. One run of consecutive all-zero groups can be replaced by `::`, **once** per address.

RFC 5952 adds the canonical form: lowercase, `::` on the longest run of zero groups (the leftmost one if two runs are equal), and never `::` for a single zero group. IOS displays addresses in uppercase; both cases are the same address.

| Full address | Shortest form |
| --- | --- |
| `2001:0db8:0000:0000:0000:ff00:0042:8329` | `2001:db8::ff00:42:8329` |
| `2001:0db8:0000:0001:0000:0000:0000:0001` | `2001:db8:0:1::1` |
| `2001:0db8:0000:0000:0001:0000:0000:0001` | `2001:db8::1:0:0:1` |
| `fe80:0000:0000:0000:0204:61ff:fe9d:f156` | `fe80::204:61ff:fe9d:f156` |

> **Exam trap.** `2001:db8::1::1` is invalid: with two `::`, nobody can tell how many zero groups each one hides. And trailing zeros are never dropped: `2001:db8:acad:10::1` and `2001:db8:acad:1::1` are different addresses.

<!-- section: unicast-types | objectives: 1.4.1 -->
## Unicast address types

| Type | Prefix | Scope and use |
| --- | --- | --- |
| Global unicast | `2000::/3` (addresses starting with 2 or 3) | Routed on the internet; assigned by a registry or a provider |
| Unique local | `fc00::/7`, in practice `fd00::/8` with a random 40-bit global ID (RFC 4193) | Private: routed inside the organization, not on the internet |
| Link-local | `fe80::/10` (interfaces use `fe80::/64`) | Only on the link: neighbor discovery, routing protocol next hops, the default gateway learned by hosts; never forwarded by a router |
| Loopback | `::1/128` | The host itself |
| Unspecified | `::/128` | "No address yet", for example the source of a duplicate address detection probe |

Multicast (`ff00::/8`) replaces broadcast: you will see `FF02::1` (all nodes), `FF02::2` (all routers, joined when the device routes) and the solicited-node group `FF02::1:FFxx:xxxx` built from the last 24 bits of each unicast address.

A global unicast address has three parts: a **global routing prefix** received from the provider, a **subnet ID** chosen by the organization, and a 64-bit **interface ID**. Every interface with IPv6 enabled has a link-local address, plus any number of global or unique local addresses.

> **Exam trap.** A link-local address is not a fallback that signals a failure, as `169.254.x.x` is in IPv4: it is always present. A host with **only** a link-local address has not received a router advertisement (or a DHCPv6 answer) for its link.

<!-- section: prefix-sizing | objectives: 1.4.1 -->
## Prefix sizing

| Prefix | Typical use | Contains |
| --- | --- | --- |
| /48 | One site | 16 bits of subnet ID: 65,536 /64 subnets |
| /56 | Small site or branch delegated by a provider | 8 bits of subnet ID: 256 /64 subnets |
| /64 | Every LAN or VLAN; required by SLAAC | 2^64 interface IDs |
| /127 | Router-to-router point-to-point link (RFC 6164) | 2 addresses |
| /128 | Loopback, host route | 1 address |

Prefix arithmetic is easiest on nibble boundaries (multiples of 4 bits), where each hex digit is 4 bits:

- `2001:db8:acad::/48`: the fourth group is the subnet ID, from `2001:db8:acad:0::/64` to `2001:db8:acad:ffff::/64`.
- `2001:db8:acad:4500::/56`: the first two hex digits of the fourth group are fixed (`45`). Its /64 subnets run from `2001:db8:acad:4500::/64` to `2001:db8:acad:45ff::/64`; `2001:db8:acad:4600::/64` is outside it.
- `2001:db8:acad:1000::/52`: only the first digit of the fourth group is fixed: 4,096 /64 subnets, `1000` to `1fff`.
- Dividing that /56 into /60s gives 16 blocks: `2001:db8:acad:4500::/60`, `4510`, `4520`... up to `45f0`.

> **Exam trap.** Do not size IPv6 LANs by host count as in IPv4: a LAN gets a /64 whether it has 5 or 5,000 hosts. A /112 or /120 on a LAN "to save addresses" breaks SLAAC. Prefixes longer than /64 belong on point-to-point links (/127) and loopbacks (/128).

<!-- section: eui-64 | objectives: 1.4.1 -->
## Modified EUI-64 interface IDs

Modified EUI-64 builds a 64-bit interface ID from a 48-bit MAC address (RFC 4291, appendix A):

1. Split the MAC in two halves of 24 bits.
2. Insert `FFFE` in the middle.
3. Invert the seventh bit of the first byte (the universal/local bit): the second hex digit gains 2 if that bit was 0 (`0` to `2`, `4` to `6`, `8` to `a`, `c` to `e`) and loses 2 if it was 1.

| Step | Example 1 | Example 2 |
| --- | --- | --- |
| MAC address | `0060.3e47.1530` | `64a0.e7c1.2b01` |
| Split and insert FFFE | `0060:3eff:fe47:1530` | `64a0:e7ff:fec1:2b01` |
| First byte in binary | `00` = 0000 0000 | `64` = 0110 0100 |
| Seventh bit inverted | `02` = 0000 0010 | `66` = 0110 0110 |
| Interface ID | `260:3eff:fe47:1530` | `66a0:e7ff:fec1:2b01` |

With the prefix `2001:db8:acad:20::/64`, example 2 gives `2001:db8:acad:20:66a0:e7ff:fec1:2b01`, and the automatic link-local address is `fe80::66a0:e7ff:fec1:2b01`.

```text
R1(config)# interface GigabitEthernet0/0/1
R1(config-if)# ipv6 address 2001:db8:acad:20::/64 eui-64
```

> **Exam trap.** The bit is **inverted**, not always set: a MAC that starts with `02` gives an interface ID that starts with `00`. And modern Windows, macOS and Linux clients usually build their SLAAC addresses from random interface IDs (RFC 7217, RFC 8981), not from EUI-64: you can't always predict a host's address from its MAC, but you can predict a Cisco router's EUI-64 address.

<!-- section: ios-configuration | objectives: 1.4.1 -->
## Configuring and verifying IPv6 on IOS XE

```text
R1(config)# ipv6 unicast-routing
R1(config)# interface GigabitEthernet0/0/0
R1(config-if)# ipv6 address 2001:db8:acad:10::1/64
R1(config-if)# ipv6 address fe80::1 link-local
R1(config-if)# no shutdown
R1(config-if)# interface GigabitEthernet0/0/2
R1(config-if)# ipv6 address 2001:db8:acad:ff::2/127
R1(config-if)# no shutdown
```

| Command (interface mode) | Result |
| --- | --- |
| `ipv6 address 2001:db8:acad:10::1/64` | Static global address; IPv6 is enabled and a link-local address is generated |
| `ipv6 address 2001:db8:acad:20::/64 eui-64` | Global address with a modified EUI-64 interface ID |
| `ipv6 address fe80::1 link-local` | Replaces the automatic link-local address (one link-local per interface) |
| `ipv6 enable` | IPv6 with a link-local address only |
| `ipv6 address autoconfig` | The interface takes an address by SLAAC from a neighbor router's advertisements (`default` also installs a default route) |
| `ipv6 address dhcp` | The interface is a DHCPv6 client |

Unlike IPv4, an interface holds several global addresses at once: a second `ipv6 address` command adds an address instead of replacing the first.

`ipv6 unicast-routing` (global mode) makes the device a router: it forwards IPv6 packets, joins `FF02::2` and sends router advertisements (RAs) on its IPv6 interfaces. Without it, IOS XE behaves as an IPv6 host: no forwarding, no RAs.

```text
R1# show ipv6 interface brief
GigabitEthernet0/0/0   [up/up]
    FE80::1
    2001:DB8:ACAD:10::1
GigabitEthernet0/0/1   [up/up]
    FE80::66A0:E7FF:FEC1:2B01
    2001:DB8:ACAD:20:66A0:E7FF:FEC1:2B01
GigabitEthernet0/0/2   [up/up]
    FE80::66A0:E7FF:FEC1:2B02
    2001:DB8:ACAD:FF::2
```

```text
R1# show ipv6 interface GigabitEthernet0/0/0
GigabitEthernet0/0/0 is up, line protocol is up
  IPv6 is enabled, link-local address is FE80::1
  Global unicast address(es):
    2001:DB8:ACAD:10::1, subnet is 2001:DB8:ACAD:10::/64
  Joined group address(es):
    FF02::1
    FF02::2
    FF02::1:FF00:1
  MTU is 1500 bytes
  ND router advertisements are sent every 200 seconds
  ND router advertisements live for 1800 seconds
  Hosts use stateless autoconfig for addresses.
```

<!-- section: address-assignment | objectives: 1.4.1 -->
## How hosts get their addresses

| Method | Flags in the RA | The host gets |
| --- | --- | --- |
| SLAAC | A flag set in the prefix information, M = 0, O = 0 (IOS default) | Address built from the advertised /64 prefix; default gateway = the router's link-local address |
| SLAAC + stateless DHCPv6 | O = 1 (`ipv6 nd other-config-flag`) | Address by SLAAC; DNS servers and domain from a DHCPv6 server |
| Stateful DHCPv6 | M = 1 (`ipv6 nd managed-config-flag`) | Address from a DHCPv6 server; the default gateway still comes from the RA |
| Static | Not used | Address, prefix length and gateway typed by hand |

The last line of `show ipv6 interface` reflects the flags: "Hosts use stateless autoconfig for addresses." is the default (M = 0); it changes when `ipv6 nd managed-config-flag` sets M.

Before using a new unicast address, every node runs **duplicate address detection** (DAD): the address stays tentative while the node sends a neighbor solicitation for it from `::`. If another node answers, the address is a duplicate: it is not used and a duplicate address message is logged. A duplicate link-local address is the worst case: RFC 4862 says IP operation on the interface should be disabled when the duplicate is a hardware-derived link-local address, and Cisco devices stop processing IPv6 on an interface whose link-local address is a duplicate.

> **Exam trap.** DHCPv6 does not give a default gateway: hosts always learn it from router advertisements. A host with a DHCPv6 address but no route off the link points to RAs being suppressed or not sent, not to the DHCPv6 server.

<!-- section: troubleshooting | objectives: 1.4.1 -->
## Troubleshooting IPv6 addressing

| Symptom | Likely cause | Check or fix |
| --- | --- | --- |
| Hosts on a LAN have only `fe80::` addresses | Router sends no RA: `ipv6 unicast-routing` missing, or no global prefix on the router interface | `show running-config` on the router; add `ipv6 unicast-routing` |
| SLAAC fails although RAs arrive | Advertised prefix is not a /64 | Configure the LAN prefix as /64 |
| Two routers ping each other's link-local but not global addresses | Different prefixes typed on the two ends (`2001:db8:acad:100::1/64` and `2001:db8:acad:101::2/64`) | `show ipv6 interface brief` on both ends |
| Hosts configured with gateway `2001:db8:acad:20::1` fail | Router interface uses `eui-64`, so its address is not `::1` | Use the router's real address, or better its link-local address learned from RAs |
| Interface address unusable, duplicate message logged | DAD found the address on another node | Find the other device in the neighbor table (`show ipv6 neighbors`) |
| Traffic not forwarded between two IPv6 interfaces of a router | `ipv6 unicast-routing` missing | Enable it globally |

> **Exam tip.** In troubleshooting exhibits, read the prefix length first, then the fourth group: most IPv6 faults are one wrong hex digit in the subnet ID or a prefix length that is not /64 on a LAN.

<!-- section: key-points -->
## Key points

- Shorten with leading-zero removal and a single `::`; RFC 5952 canonical form is lowercase, longest zero run.
- Global unicast `2000::/3`, unique local `fd00::/8`, link-local `fe80::/10` (always present, never routed).
- Sizes: /48 site (65,536 /64s), /56 (256 /64s), /64 every LAN and SLAAC, /127 point-to-point, /128 loopback.
- EUI-64: split the MAC, insert `FFFE`, invert the seventh bit (`00` becomes `02`, `64` becomes `66`).
- IOS: `ipv6 unicast-routing` to route and send RAs; `ipv6 address ... /64`, `eui-64`, `link-local`, `autoconfig`, `dhcp`; verify with `show ipv6 interface brief`.
- SLAAC by default (A flag); O flag adds stateless DHCPv6, M flag means stateful DHCPv6; the default gateway always comes from the RA.
