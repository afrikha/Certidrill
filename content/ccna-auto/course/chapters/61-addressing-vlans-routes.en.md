An automation engineer does not configure routing protocols on this exam, but must understand why a script on one host can or cannot reach an API on another: which MAC address a frame carries, which VLAN separates two groups of devices, whether two addresses are in the same subnet, and which gateway or route a packet takes. Items ask for the purpose of MAC addresses and VLANs, the subnet, mask and usable range of an address, the gateway a host must use, and which route a router or a Linux host selects. Ports and IP services are in chapter 63, application connectivity troubleshooting in chapter 64.

<!-- section: mac-addresses | objectives: 6.1.1 -->
## MAC addresses

A **MAC address** is the 48-bit Layer 2 address of an Ethernet or Wi-Fi interface. It identifies the interface on its local network segment: switches forward frames by MAC address, and a frame's MAC addresses never cross a router (each router builds a new frame for the next link).

| Element | Detail |
| --- | --- |
| Size | 48 bits = 6 bytes = 12 hexadecimal digits |
| Notations | `00:1a:2b:3c:4d:5e` (Linux, macOS), `00-1A-2B-3C-4D-5E` (Windows), `001a.2b3c.4d5e` (Cisco IOS XE) |
| First 3 bytes | **OUI** (Organizationally Unique Identifier) assigned by the IEEE to the manufacturer |
| Last 3 bytes | Assigned by the manufacturer to each interface |
| Least significant bit of the first byte | **I/G** bit: 0 = unicast (individual), 1 = multicast (group) |
| Next bit | **U/L** bit: 0 = universally administered (burned in), 1 = locally administered (set by software, common for virtual machines and containers) |
| `ffff.ffff.ffff` | Broadcast: every device of the segment (the VLAN) receives the frame |

A host that wants to send an IPv4 packet to a device of its own subnet needs that device's MAC address: it asks with **ARP** (a broadcast "who has 192.168.10.20?") and caches the answer. For a destination in another subnet, it uses ARP to find the MAC address of its **default gateway**, not of the final destination. IPv6 does the same job with Neighbor Discovery.

> **Exam trap.** A MAC address is local in scope. When a packet crosses two routers, its source and destination **IP** addresses stay the same (without NAT), while its source and destination **MAC** addresses change on every link. A server log never sees the MAC address of a client in another subnet, only that of the last router.

<!-- section: switching | objectives: 6.1.1 -->
## How a switch uses MAC addresses

A switch builds a **MAC address table** (CAM table) that maps each MAC address to a port and a VLAN:

1. **Learn**: for each frame received, it records the **source** MAC address with the incoming port and VLAN.
2. **Forward**: it looks up the **destination** MAC address; if known, it sends the frame only out of that port.
3. **Flood**: broadcasts, unknown unicast destinations and (without snooping) multicast frames go out of every port of the same VLAN except the one they came in on.
4. **Filter**: if the destination is on the incoming port, the frame is dropped.
5. **Age**: dynamic entries are removed after an idle time (300 seconds by default on Catalyst switches).

```text
SW1# show mac address-table dynamic vlan 10
          Mac Address Table
-------------------------------------------
Vlan    Mac Address       Type        Ports
----    -----------       --------    -----
  10    0050.56aa.0101    DYNAMIC     Gi1/0/5
  10    0050.56aa.0102    DYNAMIC     Gi1/0/6
  10    00a3.d1f4.2c40    DYNAMIC     Gi1/0/48
Total Mac Addresses for this criterion: 3
```

Several MAC addresses learned on one port (here Gi1/0/48) mean that port leads to another switch or a router, not to a single host.

<!-- section: vlans | objectives: 6.1.1 -->
## VLANs

A **VLAN** (virtual LAN) splits one physical switch infrastructure into separate Layer 2 networks. Each VLAN is its own **broadcast domain** and normally carries **one IP subnet**.

| Purpose | Example |
| --- | --- |
| Segmentation and security | Cameras, phones, users and servers are isolated; traffic between them must cross a router or firewall where it can be filtered |
| Smaller broadcast domains | An ARP broadcast in VLAN 10 never reaches VLAN 20 |
| Flexibility | Users of a team can be in one VLAN on several floors; a move is a port change, not a recabling |
| Separate management | Device management interfaces in a dedicated VLAN reachable only by the automation and monitoring servers |

| Concept | Detail |
| --- | --- |
| Access port | Belongs to one VLAN; frames are untagged; used for hosts (`switchport mode access`, `switchport access vlan 10`) |
| Trunk port | Carries several VLANs between switches, or to a router or hypervisor (`switchport mode trunk`) |
| 802.1Q tag | 4 bytes inserted in the Ethernet frame on a trunk; holds a 12-bit VLAN ID, so VLANs 1 to 4094 (0 and 4095 are reserved) |
| Native VLAN | The VLAN whose frames cross an 802.1Q trunk **untagged**; VLAN 1 by default, must match on both ends |
| Default VLAN | VLAN 1: every port is in it until configured otherwise |
| Inter-VLAN routing | Needs a Layer 3 device: a router with one subinterface per VLAN, or a multilayer switch with one SVI (`interface Vlan10`) per VLAN as the gateway |

```text
SW1# show vlan brief
VLAN Name                             Status    Ports
---- -------------------------------- --------- -------------------------------
1    default                          active    Gi1/0/1, Gi1/0/2, Gi1/0/3
10   USERS                            active    Gi1/0/5, Gi1/0/6
20   VOICE                            active    Gi1/0/7
30   CAMERAS                          active    Gi1/0/8
1002 fddi-default                     act/unsup
1003 token-ring-default               act/unsup
1004 fddinet-default                  act/unsup
1005 trnet-default                    act/unsup
```

`show interfaces trunk` lists the trunk ports with their allowed and native VLANs. APIs expose the same data: a VLAN list in a YANG model or in a controller response, with an ID and a name per entry.

> **Exam trap.** Two hosts in different VLANs cannot talk directly even if they are on the same switch and you give them addresses of the same subnet: a VLAN is a separate Layer 2 network, and only a Layer 3 device joins them. Conversely, a VLAN does not encrypt anything: it separates traffic, it does not protect it on the wire.

<!-- section: ip-addressing | objectives: 6.2.1 -->
## IP addresses, masks and prefixes

An **IP address** identifies an interface across networks; the **subnet mask** or **prefix length** says which leading bits identify the network. Hosts with the same network part are on the same subnet and talk directly; others go through a router.

| Prefix | Mask | Addresses | Usable hosts |
| --- | --- | --- | --- |
| /8 | 255.0.0.0 | 16,777,216 | 16,777,214 |
| /16 | 255.255.0.0 | 65,536 | 65,534 |
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |
| /29 | 255.255.255.248 | 8 | 6 |
| /30 | 255.255.255.252 | 4 | 2 |
| /32 | 255.255.255.255 | 1 | A single host (loopback or host route) |

With `h` host bits, a subnet has `2^h` addresses; the first is the **network address**, the last the **broadcast address**, the others are usable. Example: `192.168.10.77/27` has a block size of 32 (256 - 224); 77 is in 64–95, so the subnet is `192.168.10.64`, the broadcast `192.168.10.95`, the hosts `.65` to `.94`.

| Range | Use |
| --- | --- |
| 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 | Private (RFC 1918): not routed on the internet, needs NAT to reach it |
| 127.0.0.0/8 | Loopback inside the host (`127.0.0.1`, `localhost`) |
| 169.254.0.0/16 | Link-local: self-assigned when DHCP did not answer |
| 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24 | Documentation examples |
| Other unicast addresses | Public |

**IPv6** addresses have 128 bits, written as eight groups of four hexadecimal digits (`2001:db8:10:1::25/64`). Two shortening rules (RFC 4291): the **leading** zeros of a group may be dropped (`0db8` becomes `db8`, but trailing zeros stay: `2001:db8:0:cd30::` is not `2001:db8:0:cd3::`), and `::` replaces one run of consecutive all-zero groups, **once** per address. A LAN subnet is a /64. Every IPv6 interface also has a link-local address in `fe80::/10`, valid on its link only.

Python's `ipaddress` module does this arithmetic in scripts that validate inventories or generate configurations:

```python
import ipaddress

net = ipaddress.ip_network("192.168.10.64/27")
print(net.netmask, net.prefixlen, net.broadcast_address, net.num_addresses)
# 255.255.255.224 27 192.168.10.95 32

iface = ipaddress.ip_interface("192.168.10.77/27")
print(iface.ip, iface.network)
# 192.168.10.77 192.168.10.64/27

print(ipaddress.ip_address("192.168.10.100") in net)
# False

ipaddress.ip_network("192.168.10.77/27")
# raises ValueError: 192.168.10.77/27 has host bits set (strict=True by default)
```

> **Exam trap.** `ip_network()` expects a network address: with host bits set it raises `ValueError` unless you pass `strict=False`. Use `ip_interface()` for "address plus prefix" values read from a device. And `hosts()` excludes the network and broadcast addresses (except on a /31 and a /32).

<!-- section: routes-gateways | objectives: 6.2.1 -->
## Default gateways and routes

A host decides where to send each packet by comparing the destination with its own subnet:

| Destination | What the host does |
| --- | --- |
| In its own subnet | ARP for the destination and send the frame directly |
| In another subnet | Send the frame to its **default gateway** (a router interface or SVI), which forwards the packet |
| No default gateway configured | Only its own subnet is reachable |

The default gateway must be an address **in the host's own subnet**: a host `10.20.30.40/24` with gateway `10.20.31.1` cannot reach it and talks only to its local subnet.

A **route** tells a router (or a host) where to send packets for a destination prefix: through which **next hop** or out of which **interface**. Routes are connected (the subnets of its own interfaces), static (configured), or dynamic (learned by a routing protocol such as OSPF). The **default route** `0.0.0.0/0` (IPv6 `::/0`) matches every destination and is used when nothing more specific matches.

```text
R1# show ip route
Codes: L - local, C - connected, S - static, O - OSPF
Gateway of last resort is 203.0.113.1 to network 0.0.0.0

S*    0.0.0.0/0 [1/0] via 203.0.113.1
      10.0.0.0/8 is variably subnetted, 4 subnets, 3 masks
C        10.10.10.0/24 is directly connected, GigabitEthernet0/0/1
L        10.10.10.1/32 is directly connected, GigabitEthernet0/0/1
O        10.20.0.0/16 [110/2] via 10.10.10.2, 00:12:41, GigabitEthernet0/0/1
S        10.20.30.0/24 [1/0] via 10.10.10.3
      203.0.113.0/24 is variably subnetted, 2 subnets, 2 masks
C        203.0.113.0/30 is directly connected, GigabitEthernet0/0/0
L        203.0.113.2/32 is directly connected, GigabitEthernet0/0/0
```

The router uses the **longest prefix match**: for 10.20.30.15, both `10.20.0.0/16` and `10.20.30.0/24` match, and the /24 wins (next hop 10.10.10.3); for 10.20.40.15 only the /16 matches (next hop 10.10.10.2); for 8.8.4.4 only the default route matches (203.0.113.1). The values in brackets are `[administrative distance/metric]`: when two sources offer the **same prefix**, the lower administrative distance wins (connected 0, static 1, OSPF 110).

A Linux host shows its routes with `ip route`:

```bash
$ ip route
default via 192.168.10.1 dev eth0 proto dhcp metric 100
172.17.0.0/16 dev docker0 proto kernel scope link src 172.17.0.1
192.168.10.0/24 dev eth0 proto kernel scope link src 192.168.10.25 metric 100
```

Here `192.168.10.1` is the default gateway; `192.168.10.0/24` and the Docker bridge network are directly reachable. Windows shows the same with `route print` or `ipconfig` (default gateway), macOS with `netstat -rn`.

> **Exam trap.** The longest prefix is chosen before administrative distance is even considered: a static `10.20.0.0/16` (AD 1) loses to an OSPF `10.20.30.0/24` (AD 110) for a destination in that /24. And the default route is used only when no other route matches.

<!-- section: key-points -->
## Key points

- MAC address: 48 bits, OUI (first 3 bytes) + device part; I/G bit (multicast), U/L bit (locally administered); `ffff.ffff.ffff` broadcast; local to a link, rewritten by every router.
- Switch: learn source MAC, forward on destination MAC, flood broadcast and unknown unicast inside the VLAN; dynamic entries age out (300 s by default).
- VLAN: one broadcast domain and normally one subnet; access port = one untagged VLAN, trunk = 802.1Q tags (12-bit ID, 1–4094), native VLAN untagged; inter-VLAN traffic needs a router or SVI.
- IPv4: prefix/mask, `2^h - 2` usable hosts, network and broadcast addresses; RFC 1918 private ranges; IPv6 128 bits, /64 LANs, `fe80::/10` link-local.
- Python `ipaddress`: `ip_network` (strict by default), `ip_interface`, `in`, `hosts()`, `num_addresses`.
- Host: same subnet = direct, otherwise default gateway, which must be in the host's subnet.
- Router: longest prefix match first, then administrative distance for the same prefix, then metric; `0.0.0.0/0` is the default route.
