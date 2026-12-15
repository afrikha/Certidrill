Topic 2.3 is a "Configure" topic: SCOR shows an access switch configuration or a symptom and asks which feature or command stops a given Layer 2 attack. Each attack has its own defense, and several defenses depend on each other. The examples use a Catalyst 9300 access switch, SW1, on IOS XE 17.15: users in VLAN 10 on GigabitEthernet1/0/1 to 1/0/24, an uplink trunk on GigabitEthernet1/0/48.

<!-- section: segmentation-vlans-sgts | objectives: 2.3.1 -->
## Segmentation with VLANs and security group tags

**VLAN segmentation** puts each group in its own broadcast domain; traffic between VLANs crosses a Layer 3 device where an ACL or a firewall filters it. Its limits: policy tied to addresses, a new VLAN, subnet and ACL change for every new group, and no filtering between hosts of the same VLAN.

**Cisco TrustSec** segments by role instead of address. **Classification** assigns each endpoint a security group tag (SGT), usually from ISE after 802.1X or MAB authentication, or statically per VLAN or interface. **Propagation** carries it: inline tagging adds a Cisco metadata (CMD) field to the Ethernet frame, while SXP (SGT Exchange Protocol) shares IP-to-SGT bindings with other devices instead of tagging frames. **Enforcement** applies SGACLs on egress: the policy is a matrix with source groups on one axis and destination groups on the other, each cell holding an ordered list of SGACLs, and a **default policy** applies when no cell matches.

```text
SW1(config)# ip access-list role-based allow_webtraff
SW1(config-rb-acl)# 10 permit tcp dst eq 80
SW1(config-rb-acl)# 20 permit tcp dst eq 443
SW1(config-rb-acl)# 30 permit icmp
SW1(config-rb-acl)# 40 deny ip
SW1(config-rb-acl)# exit
SW1(config)# cts role-based permissions from 55 to 66 allow_webtraff
SW1(config)# cts role-based enforcement
SW1(config)# cts role-based enforcement vlan-list 10
```

| Command | Role |
| --- | --- |
| `ip access-list role-based` | Creates an SGACL; entries name protocols and ports, not addresses |
| `cts role-based permissions from 55 to 66` | Fills the matrix cell from source SGT 55 to destination SGT 66 |
| `cts role-based enforcement` | Enforces SGACLs on routed interfaces |
| `cts role-based enforcement vlan-list` | Enforces SGACLs on switched traffic inside the listed VLANs |
| `policy static sgt 8000 trusted` (under `cts manual`) | Tags untagged traffic on the link and honors received CMD tags |
| `show cts role-based permissions` | Shows the matrix, a row or a column |

> **Exam trap.** SGACLs are enforced where traffic leaves toward the destination, not where it enters. Without `cts role-based enforcement vlan-list`, two hosts in the same VLAN are never filtered, even with a matrix cell between their tags. And an SGACL has no IP addresses: the tags replace them.

<!-- section: vlan-hopping | objectives: 2.3.1 -->
## VLAN hopping

VLAN hopping sends traffic into a VLAN that the attacker's port does not belong to. There are two forms:

| Attack | How it works | Defense |
| --- | --- | --- |
| Switch spoofing | The attacker's device negotiates a trunk with DTP, then sends and receives frames in every allowed VLAN | User ports hard-coded as access ports (`switchport mode access`); `switchport nonegotiate` on trunks; `switchport trunk allowed vlan` |
| Double tagging | The attacker, in the trunk's native VLAN, sends a frame with two 802.1Q tags; the first switch strips the outer tag (native VLAN frames leave untagged) and the next switch forwards the frame by the inner tag. One way only: replies do not come back | A native VLAN that no user port uses, the same on both ends, or the global `vlan dot1q tag native` |

A Catalyst 9300 Layer 2 port defaults to `switchport mode dynamic auto` (it trunks if the neighbor is `trunk` or `desirable`), and a trunk carries all VLANs with native VLAN 1 by default. `switchport nonegotiate` works only in `access` or `trunk` mode.

```text
SW1(config)# vlan dot1q tag native
SW1(config)# interface range GigabitEthernet1/0/1 - 24
SW1(config-if-range)# switchport mode access
SW1(config-if-range)# switchport access vlan 10
SW1(config-if-range)# exit
SW1(config)# interface GigabitEthernet1/0/48
SW1(config-if)# switchport mode trunk
SW1(config-if)# switchport nonegotiate
SW1(config-if)# switchport trunk native vlan 999
SW1(config-if)# switchport trunk allowed vlan 10,20,999
```

`vlan dot1q tag native` (disabled by default) tags native VLAN packets on all 802.1Q trunk ports: the switch then drops untagged packets on them and sends and receives only tagged packets.

```text
SW1# show vlan dot1q tag native
dot1q native vlan tagging is enabled globally
Per Port Native Vlan Tagging State
----------------------------------
Port         Operational        Native VLAN
                Mode            Tagging State
-------------------------------------------
Gi1/0/48     trunk                 enabled
```

> **Exam trap.** Double tagging needs the attacker in the trunk's native VLAN: port security does not stop it, an unused or tagged native VLAN does. Switch spoofing needs DTP negotiation, so `switchport mode access` defeats it.

<!-- section: port-security | objectives: 2.3.1 -->
## Port security against MAC flooding

MAC flooding sends frames from thousands of forged source addresses until the MAC address table is full; the switch then floods unknown unicast, and the attacker sees other hosts' traffic. **Port security** limits how many MAC addresses, and optionally which ones, a port accepts.

```text
SW1(config)# interface GigabitEthernet1/0/7
SW1(config-if)# switchport mode access
SW1(config-if)# switchport access vlan 10
SW1(config-if)# switchport port-security maximum 2
SW1(config-if)# switchport port-security violation restrict
SW1(config-if)# switchport port-security mac-address sticky
SW1(config-if)# switchport port-security
```

Defaults: port security disabled, maximum 1 secure MAC address, violation mode `shutdown`, sticky learning and aging disabled.

| Violation mode | Offending traffic | Syslog | SNMP trap | Violation counter | Port |
| --- | --- | --- | --- | --- | --- |
| `protect` | Dropped | No | No | No | Stays up |
| `restrict` | Dropped | Yes | Yes | Yes | Stays up |
| `shutdown` (default) | Dropped | See below | See below | Yes | Error-disabled |
| `shutdown vlan` | Dropped | Yes | No | Yes | Only the VLAN of the violation is shut down |

For `shutdown`, the 17.15 guide contradicts itself: its violation table says no syslog and no SNMP trap, its configuration step says both are sent; a question should not hinge on it. A secure port must be a static access port or a trunk: not a DTP port, a routed port, a SPAN destination or an EtherChannel. Recover an error-disabled port with `shutdown` then `no shutdown`, or with `errdisable recovery cause psecure-violation`; check with `show port-security interface`.

> **Exam trap.** `maximum`, `violation` and `mac-address sticky` do nothing until the bare `switchport port-security` is entered. A violation counter that stays at 0 while traffic is dropped points to `protect`.

<!-- section: dhcp-snooping | objectives: 2.3.1 -->
## DHCP snooping against rogue servers and starvation

A **rogue DHCP server** answers clients first and hands out its own address as gateway or DNS server (man in the middle). **DHCP starvation** exhausts the pool with requests from forged client addresses. DHCP snooping makes every interface untrusted until configured otherwise; on untrusted interfaces it drops:

- server messages: DHCPOFFER, DHCPACK, DHCPNAK, DHCPLEASEQUERY;
- packets whose source MAC does not match the client hardware address in the DHCP payload;
- DHCPRELEASE or DHCPDECLINE for a binding learned on another interface;
- packets with a non-zero relay agent address (giaddr) or with option 82.

```text
SW1(config)# ip dhcp snooping
SW1(config)# ip dhcp snooping vlan 10
SW1(config)# interface GigabitEthernet1/0/48
SW1(config-if)# ip dhcp snooping trust
SW1(config-if)# exit
SW1(config)# interface range GigabitEthernet1/0/1 - 24
SW1(config-if-range)# ip dhcp snooping limit rate 10
```

Both the global and the per-VLAN commands are required; trust only the path toward the legitimate server. Against starvation, `ip dhcp snooping limit rate` caps DHCP packets per second on an untrusted port, and MAC verification drops requests whose client hardware address differs from the source MAC (`show ip dhcp snooping` shows whether hardware-address verification and option 82 insertion are enabled). If SW1 inserts option 82 (`ip dhcp snooping information option`) and the upstream switch drops those requests on its untrusted port, use `ip dhcp snooping information option allow-untrusted` upstream or `no ip dhcp snooping information option` on SW1.

Each lease creates a **binding**, reused by DAI and IP source guard, removed at lease expiry or DHCPRELEASE:

```text
SW1# show ip dhcp snooping binding
MacAddress          IpAddress        Lease(sec)  Type           VLAN  Interface
00:A3:D1:44:20:46   10.10.10.23      85556       dhcp-snooping   10    GigabitEthernet1/0/5
Total number of bindings: 1
```

> **Exam trap.** After DHCP snooping is enabled, the uplink is untrusted too: if no client gets an address, the missing command is `ip dhcp snooping trust` on the interface toward the server, not on the client ports.

<!-- section: dynamic-arp-inspection | objectives: 2.3.1 -->
## Dynamic ARP inspection against ARP spoofing

In ARP spoofing, gratuitous ARP replies map the gateway's IP address to the attacker's MAC address. **Dynamic ARP inspection** (DAI) checks ARP packets received on **untrusted** interfaces of the inspected VLANs against the DHCP snooping bindings and drops and logs invalid ones; trusted interfaces are not checked.

```text
SW1(config)# ip arp inspection vlan 10
SW1(config)# ip arp inspection validate src-mac dst-mac ip
SW1(config)# interface GigabitEthernet1/0/48
SW1(config-if)# ip arp inspection trust
SW1(config-if)# exit
SW1(config)# arp access-list STATIC-HOSTS
SW1(config-arp-nacl)# permit ip host 10.10.10.5 mac host 0011.2233.4455
SW1(config-arp-nacl)# exit
SW1(config)# ip arp inspection filter STATIC-HOSTS vlan 10
```

| Item | Default or behavior |
| --- | --- |
| DAI | Disabled on all VLANs |
| Trust state | All untrusted; trust links between DAI switches, never host ports |
| Rate limit | 15 pps on untrusted interfaces (1-second burst interval); above it the port is error-disabled |
| ARP ACLs | Checked before the bindings, implicit deny; with the `static` keyword, bindings are not consulted |
| `validate` | `src-mac`, `dst-mac` (replies), `ip` (0.0.0.0, broadcast, multicast); each command replaces the previous one |

Statically addressed hosts have no binding: permit them with an ARP ACL. Verify with `show ip arp inspection interfaces` and `show ip arp inspection statistics`.

> **Exam tip.** DAI depends on DHCP snooping for dynamically addressed hosts. "All hosts lose connectivity after DAI is enabled" points to snooping not enabled on that VLAN, an empty binding table, or an untrusted uplink dropping the router's ARP replies.

<!-- section: storm-control | objectives: 2.3.1 -->
## Storm control

Storm control, **disabled by default**, counts broadcast, multicast or unicast packets on an interface in 1-second intervals; at the **rising** threshold the port blocks that traffic type until it falls below the **falling** threshold (the rising one if none is set).

```text
SW1(config)# interface GigabitEthernet1/0/5
SW1(config-if)# storm-control broadcast level 20.00 10.00
SW1(config-if)# storm-control multicast level pps 2k 1k
SW1(config-if)# storm-control action trap
```

Levels are a percentage (0.00 to 100.00; 100 means no limit, 0.0 blocks all traffic of that type) or `bps`/`pps` values. The default action filters the excess without a trap; `action shutdown` error-disables the port, `action trap` sends an SNMP trap. Multicast storm control does not tell routing updates such as OSPF from multicast data, so both are blocked (control frames such as BPDUs and CDP are not).

<!-- section: stp-protection | objectives: 2.3.1 -->
## Protecting spanning tree

A device sending superior BPDUs can become root bridge and pull traffic through itself.

| Feature | Command | Behavior |
| --- | --- | --- |
| BPDU guard | `spanning-tree portfast bpduguard default` (PortFast ports) or `spanning-tree bpduguard enable` (any port) | A BPDU received error-disables the port |
| Root guard | `spanning-tree guard root` | A superior BPDU puts the port in **root-inconsistent** (blocked) state; it recovers automatically when superior BPDUs stop |
| BPDU filter | `spanning-tree bpdufilter enable` | Stops sending and receiving BPDUs: the same as disabling STP on the port, so loops are possible |
| Loop guard | `spanning-tree loopguard default` | Keeps root and alternate ports from becoming designated after a unidirectional link failure |

BPDU guard goes on edge ports, root guard on ports facing switches that must never become root. Root guard and loop guard cannot be enabled together.

> **Exam trap.** BPDU guard shuts the port down; root guard only blocks it while superior BPDUs arrive and needs no manual recovery. BPDU filter is not a security feature: it hides the rogue switch instead of stopping it.

<!-- section: choosing-l2-defense | objectives: 2.3.1 -->
## Matching attacks and defenses

| Attack or requirement | Defense |
| --- | --- |
| Forged source MACs fill the MAC table | Port security |
| A PC negotiates a trunk | `switchport mode access`; `switchport nonegotiate` on trunks |
| Frames with two 802.1Q tags reach another VLAN | Unused native VLAN or `vlan dot1q tag native` |
| A rogue device answers DHCP requests | DHCP snooping, trust only the uplink |
| Forged requests exhaust the DHCP pool | Snooping rate limit and MAC verification |
| Gratuitous ARP replies poison the gateway entry | DAI after DHCP snooping |
| A switch plugged into a user port | BPDU guard |
| A downstream switch claims the root role | Root guard |
| Isolate roles inside one VLAN | SGACLs with `enforcement vlan-list` |

<!-- section: key-points -->
## Key points

- TrustSec: classify (SGT), propagate (CMD or SXP), enforce SGACLs on egress from a source-by-destination matrix.
- Switch spoofing: hard-coded access ports, `switchport nonegotiate`. Double tagging: unused or tagged native VLAN.
- Port security: maximum 1 and `shutdown` by default; `protect` silent, `restrict` logs and counts, `shutdown` err-disables.
- DHCP snooping: global plus per VLAN, trust only the server path; its bindings feed DAI (15 pps, err-disable).
- Storm control filters by default; BPDU guard err-disables; root guard blocks and recovers automatically.
