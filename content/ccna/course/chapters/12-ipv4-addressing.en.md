IPv4 troubleshooting on the CCNA is arithmetic applied to symptoms: a host that cannot reach its gateway because the gateway is in another subnet, a mask that makes two hosts disagree about who is local, an address that is the network or broadcast address of its subnet, two devices with the same address, or a private address that cannot be reached from the internet. This chapter gives a fast subnetting method, the address ranges you must recognize, the IOS XE commands that assign and verify addresses, and a symptom table for the typical faults.

<!-- section: subnet-math | objectives: 1.3.1 -->
## Subnetting quickly

An IPv4 address is 32 bits; the prefix length (`/26`) or mask (`255.255.255.192`) says how many leading bits identify the subnet. The rest identify the host: with `h` host bits, a subnet holds `2^h` addresses and `2^h - 2` usable hosts (the first is the subnet address, the last the broadcast).

| Prefix | Mask | Block size | Usable hosts |
| --- | --- | --- | --- |
| /20 | 255.255.240.0 | 16 in the third octet | 4094 |
| /21 | 255.255.248.0 | 8 in the third octet | 2046 |
| /22 | 255.255.252.0 | 4 in the third octet | 1022 |
| /23 | 255.255.254.0 | 2 in the third octet | 510 |
| /24 | 255.255.255.0 | 1 in the third octet | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |
| /29 | 255.255.255.248 | 8 | 6 |
| /30 | 255.255.255.252 | 4 | 2 |
| /31 | 255.255.255.254 | 2 | 2, point-to-point links only (RFC 3021) |
| /32 | 255.255.255.255 | 1 | 1: a loopback or a host route |

The method: find the **interesting octet** (the one where the mask is neither 255 nor 0), compute the **block size** = 256 minus the mask value in that octet, and take the largest multiple of the block size that is not above the address.

- `192.168.10.77/27`: block 32 in the fourth octet; 77 falls in 64–95. Subnet `192.168.10.64`, broadcast `192.168.10.95`, hosts `.65` to `.94`.
- `172.16.35.123/20`: block 16 in the third octet; 35 falls in 32–47. Subnet `172.16.32.0`, broadcast `172.16.47.255`, hosts `172.16.32.1` to `172.16.47.254`.
- `10.4.7.255/22`: block 4 in the third octet; 7 falls in 4–7. Subnet `10.4.4.0`, broadcast `10.4.7.255`: this address is the broadcast, it cannot be given to a host.

> **Exam trap.** Addresses ending in `.0` or `.255` are not always invalid. `10.4.5.0/22` and `10.4.6.255/22` are ordinary host addresses, because the subnet `10.4.4.0/22` runs from `10.4.4.0` to `10.4.7.255`. Always compute the subnet before judging an address.

<!-- section: vlsm | objectives: 1.3.1 -->
## Sizing subnets with VLSM

To size a subnet for `n` hosts, take the smallest `h` with `2^h - 2` at least `n`: 50 hosts need 6 host bits (62 hosts, /26); 60 hosts still fit in a /26; 63 hosts need a /25. A router interface in the subnet takes one of the addresses.

Allocate the largest subnets first, each on a boundary of its own block size, so that nothing overlaps. Example: from `192.168.50.0/24`, LANs of 100, 50 and 20 hosts and two router-to-router links:

| Need | Prefix | Subnet | Usable range | Broadcast |
| --- | --- | --- | --- | --- |
| 100 hosts | /25 | 192.168.50.0 | .1 to .126 | .127 |
| 50 hosts | /26 | 192.168.50.128 | .129 to .190 | .191 |
| 20 hosts | /27 | 192.168.50.192 | .193 to .222 | .223 |
| Link 1 | /30 | 192.168.50.224 | .225 to .226 | .227 |
| Link 2 | /30 | 192.168.50.228 | .229 to .230 | .231 |

`192.168.50.232` to `192.168.50.255` stays free for later. A /31 on each link (RFC 3021) would save two addresses per link: both addresses of a /31 are usable because a point-to-point link needs no broadcast address.

> **Exam trap.** A subnet must start on a multiple of its block size. `192.168.50.96/26` is not a valid subnet (96 is not a multiple of 64): IOS reads it as the host `.96` in `192.168.50.64/26`. When a question asks which subnet "can be added without overlapping", check both the boundary and the existing ranges.

<!-- section: public-private | objectives: 1.3.1 -->
## Public, private and special addresses

| Range | Use | Routed on the internet |
| --- | --- | --- |
| 10.0.0.0/8 | Private (RFC 1918) | No: needs NAT to reach the internet |
| 172.16.0.0/12 (172.16.0.0 to 172.31.255.255) | Private (RFC 1918) | No |
| 192.168.0.0/16 | Private (RFC 1918) | No |
| 100.64.0.0/10 | Shared address space for carrier-grade NAT (RFC 6598) | No |
| 169.254.0.0/16 | Link-local: self-assigned by a host that got no DHCP answer (RFC 3927) | No, not even by your routers |
| 127.0.0.0/8 | Loopback inside the host | Never leaves the host |
| 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24 | Documentation (RFC 5737) | No |
| 224.0.0.0/4 | Multicast | Not as a host address |
| 240.0.0.0/4 | Reserved; 255.255.255.255 is the limited broadcast | No |
| Everything else | Public, assigned by a registry or a provider | Yes |

A private address is reused in thousands of organizations, so internet routers drop it: a server with only a private address is reachable from the internet only through NAT (chapter 42) on the edge router.

> **Exam trap.** The private block is 172.16.0.0/**12**, not /16: `172.20.1.1` and `172.31.0.1` are private, `172.32.0.1` and `172.15.255.1` are public. And a host with `169.254.x.x` has an addressing symptom, not an addressing plan: its DHCP request was not answered (chapter 16).

<!-- section: assignment-ios | objectives: 1.3.1 -->
## Assigning and verifying addresses on IOS XE

```text
R1(config)# interface GigabitEthernet0/0/0
R1(config-if)# ip address 192.168.50.1 255.255.255.128
R1(config-if)# no shutdown
R1(config-if)# interface GigabitEthernet0/0/1
R1(config-if)# ip address 192.168.50.225 255.255.255.252
R1(config-if)# no shutdown
R1(config-if)# interface GigabitEthernet0/0/2
R1(config-if)# ip address dhcp
R1(config-if)# no shutdown
```

IOS takes a dotted mask, never a prefix length, in `ip address`. A second `ip address` command replaces the first one; to add another subnet on the same interface, use `ip address 192.168.51.1 255.255.255.0 secondary`, and make sure the routing protocol advertises it. `ip address dhcp` makes the interface a DHCP client, typically toward an internet provider.

```text
R1# show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0/0   192.168.50.1    YES manual up                    up
GigabitEthernet0/0/1   192.168.50.225  YES manual up                    up
GigabitEthernet0/0/2   203.0.113.18    YES DHCP   up                    up
GigabitEthernet0/0/3   unassigned      YES unset  administratively down down
```

| Command | Shows |
| --- | --- |
| `show ip interface brief` | Address, how it was set (`manual`, `DHCP`, `NVRAM`, `unset`), status and protocol |
| `show ip interface GigabitEthernet0/0/0` | Address with prefix length, secondary addresses, helper address, ACLs, proxy ARP state |
| `show running-config interface GigabitEthernet0/0/0` | The configured commands, including the mask |
| `show ip route connected` | The connected subnet that each address creates: a wrong mask shows up here as a wrong subnet |

IOS checks some mistakes for you: it rejects an address that is the subnet or broadcast address of its own mask, and refuses an address whose subnet overlaps a subnet already on another interface (the message names the other interface). A duplicate address with another device is detected at run time and logged, for example `%IP-4-DUPADDR: Duplicate address 192.168.50.1 on GigabitEthernet0/0/0, sourced by 0050.56b2.4c1d`.

> **Exam tip.** The connected route is the fastest check of a mask: `ip address 192.168.50.1 255.255.255.0` on an interface meant to be `/25` makes `show ip route connected` show `192.168.50.0/24`, which overlaps the other subnets of the plan and is usually refused on the next interface you configure.

<!-- section: troubleshooting | objectives: 1.3.1 -->
## Troubleshooting addressing faults

A host decides whether a destination is local with **its own** address and mask: local destinations are reached directly with ARP, the others are sent to the default gateway, which must be in the host's own subnet.

| Symptom | Likely cause | Check |
| --- | --- | --- |
| Host reaches nothing outside its subnet; local hosts are fine | Default gateway missing, wrong, or outside the host's subnet | Host IP configuration against the router interface address |
| Host reaches some remote hosts but not others, or one part of the LAN only | Wrong mask on the host (too long or too short) | Compute the subnet with the host's mask and with the router's |
| Intermittent connectivity for two devices, ARP entry changing | Duplicate address | `%IP-4-DUPADDR` on the router, ARP table (`show ip arp`) |
| Host has 169.254.x.x | No DHCP answer: server, relay or VLAN problem | Chapter 16 |
| Everything local works, internet does not, from a private address | No NAT, or NAT does not cover this subnet | Chapter 42 |
| Router interface refuses the address | Address is a subnet or broadcast address, or overlaps another interface | Recompute with the mask |

Worked example: R1 `GigabitEthernet0/0/0` is `10.1.20.1/26`. PC1 is configured `10.1.20.70`, mask `255.255.255.192`, gateway `10.1.20.1`. With a /26, PC1 is in `10.1.20.64/26` (hosts `.65` to `.126`) and the gateway is in `10.1.20.0/26`: PC1 considers its gateway off-subnet and cannot use it. Either the host address must move into `.2` to `.62`, or the router needs an address in PC1's subnet (for example a second subnet on another VLAN interface).

Second example: PC2 is `192.168.1.10/24` with gateway `192.168.1.1`, but the LAN is really `192.168.1.0/25` and `192.168.1.128/25` sits behind R1. PC2 thinks `192.168.1.200` is local and ARPs for it instead of using the gateway. It fails, unless R1 answers with proxy ARP (enabled by default on IOS interfaces), which hides the mistake until proxy ARP is disabled.

> **Exam trap.** When two hosts on the same VLAN have different masks, the fault can be one-directional: the host whose mask puts the other one off-subnet sends to the gateway, while the other host ARPs directly. Check each host's subnet calculation separately, and the router's, before choosing an answer.

<!-- section: key-points -->
## Key points

- Block size = 256 minus the mask octet; the subnet is the largest multiple of the block not above the address; broadcast = next subnet minus 1.
- Usable hosts = `2^h - 2`; /30 gives 2 hosts, /31 gives 2 on point-to-point links (RFC 3021), /32 is one host.
- VLSM: largest subnets first, each on a multiple of its own block size.
- Private: 10/8, 172.16/12, 192.168/16; 100.64/10 is carrier-grade NAT space; 169.254/16 means DHCP failed.
- IOS: `ip address <address> <mask>` with a dotted mask, `secondary` to add a subnet, `ip address dhcp` for a DHCP client; verify with `show ip interface brief` and `show ip route connected`.
- The gateway must be in the host's subnet; wrong masks make hosts disagree on what is local; duplicates log `%IP-4-DUPADDR`.
