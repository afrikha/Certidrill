Infrastructure security features protect the traffic that crosses a device and the device itself. **Access control lists** filter packets on interfaces, VLANs and management lines; **control plane policing (CoPP)** limits the traffic punted to the CPU so that a flood cannot starve routing protocols and management sessions. ENCOR expects you to configure and verify both: read an ACL and predict what it matches, choose where and in which direction to apply it, and interpret a CoPP policy and its counters on a router or a Catalyst 9000 switch.

<!-- section: acl-types | objectives: 5.2.1 -->
## ACL types, matching rules and syntax

An ACL is an ordered list of access control entries (ACEs). The device tests a packet against each entry in order, the **first match** decides, and a packet that matches nothing is **denied** by the implicit deny at the end.

| ACL | Matches on | Identifier |
| --- | --- | --- |
| Standard IPv4 | Source address only | 1–99, 1300–1999, or a name |
| Extended IPv4 | Protocol, source and destination addresses, ports, flags, DSCP, time range | 100–199, 2000–2699, or a name |
| IPv6 | Like extended | Named only (`ipv6 access-list`) |
| MAC extended (switches) | Source and destination MAC, EtherType, for non-IP traffic | Named (`mac access-list extended`) |

```text
R1(config)# ip access-list extended EDGE-IN
R1(config-ext-nacl)# remark Allow web and DNS to the DMZ servers
R1(config-ext-nacl)# 10 permit tcp any host 203.0.113.10 eq 443
R1(config-ext-nacl)# 20 permit udp any host 203.0.113.53 eq domain
R1(config-ext-nacl)# 30 permit tcp any 10.20.0.0 0.0.255.255 established
R1(config-ext-nacl)# 40 deny ip any any log
R1(config-ext-nacl)# exit
R1(config)# ip access-list extended EDGE-IN
R1(config-ext-nacl)# 25 permit icmp any host 203.0.113.10
```

| Element | Rule |
| --- | --- |
| Wildcard mask | 0 bits must match, 1 bits are ignored: `0.0.255.255` matches the first two octets; `host` = `0.0.0.0`, `any` = all |
| Sequence numbers | Entries are numbered 10, 20, 30...; insert with a free number (`25`), delete one entry with `no` and its number (`no 25`) |
| Numbered list edited with `access-list` | New entries are added at the end; individual entries cannot be removed this way, which is the advantage of named lists |
| `established` | Matches TCP segments with ACK or RST set, that is return traffic of sessions opened from inside |
| `log` / `log-input` | Sends `%SEC-6-IPACCESSLOG...` messages; `log-input` adds the input interface and source MAC |
| `remark` | Comment stored with the list |

Ports can be given by number or keyword (`eq 443`, `eq domain`, `gt 1023`, `range`); an extended ACL must state the protocol (`ip`, `tcp`, `udp`, `icmp`, `ospf`, `gre`, `esp`...) before the addresses.

**IPv6 ACLs** end with three implicit entries: `permit icmp any any nd-na`, `permit icmp any any nd-ns`, then `deny ipv6 any any`. An explicit `deny ipv6 any any` at the end therefore also blocks neighbor discovery unless the two permits are added before it.

**Object groups** keep large lists readable: `object-group network` holds hosts and subnets, `object-group service` holds protocols and ports, and an extended ACL references them (`permit object-group WEB-SVC object-group SERVERS any`). **Time ranges** (`time-range WORKHOURS` with `periodic weekdays 8:00 to 18:00`) make an extended entry active only at certain times; inactive entries are flagged `(inactive)` in `show access-lists`.

> **Exam trap.** Wildcard masks are not subnet masks: `permit 10.1.1.0 0.0.0.255` matches 10.1.1.0/24, while `permit 10.1.1.0 255.255.255.0` matches any address whose last octet is 0.

<!-- section: acl-application | objectives: 5.2.1 -->
## Where to apply ACLs

```text
R1(config)# interface GigabitEthernet0/0/0
R1(config-if)# ip access-group EDGE-IN in
R1(config-if)# ipv6 traffic-filter EDGE6-IN in
R1(config-if)# exit
R1(config)# line vty 0 15
R1(config-line)# access-class 10 in
```

| Rule | Detail |
| --- | --- |
| One ACL per interface, per direction, per protocol | A second `ip access-group ... in` replaces the first |
| `in` | Checked before routing, on transit traffic **and** on traffic addressed to the device itself (for example SSH or routing protocol packets to an interface address); `out` checked after routing, on the egress interface |
| VTY lines | `access-class` (IPv4, numbered ACL: Cisco says vty uses only numbered access lists) or `ipv6 access-class` (named IPv6 ACL) filters who can open a management session; it does not filter transit traffic |
| Placement guideline | Extended ACLs close to the source (drop early), standard ACLs close to the destination (they only see the source) |
| Traffic the device generates | Platform-dependent: on Catalyst 9000, egress ACLs are applied to some locally generated packets (IPv4 ping) and bypassed by others (OSPF, BGP, IPv6 ping) |

On **Catalyst 9000 switches** three kinds of ACL coexist:

| Kind | Applied to | Command |
| --- | --- | --- |
| Port ACL (PACL) | A Layer 2 port or EtherChannel (not a member port); on a trunk, every VLAN | `ip access-group` or `mac access-group` on the switchport |
| Router ACL (RACL) | SVI, routed port, Layer 3 EtherChannel, one per direction | `ip access-group` on the Layer 3 interface |
| VLAN map (VACL) | All packets bridged or routed into a VLAN, no direction | `vlan access-map`, then `vlan filter MAP vlan-list 20` |

For ingress traffic the precedence is port ACL, then VLAN map, then router ACL; for egress, router ACL, VLAN map, port ACL. A port ACL takes precedence over an input router ACL or a VLAN map for packets received on that port.

VLAN maps do not use permit and deny for their decision: an ACL inside a map only **selects** traffic, and the map entry's `action` (`forward` or `drop`) decides.

```text
SW1(config)# ip access-list extended TFTP-TRAFFIC
SW1(config-ext-nacl)# permit udp any any eq 69
SW1(config-ext-nacl)# exit
SW1(config)# vlan access-map NO-TFTP 10
SW1(config-access-map)# match ip address TFTP-TRAFFIC
SW1(config-access-map)# action drop
SW1(config-access-map)# exit
SW1(config)# vlan access-map NO-TFTP 20
SW1(config-access-map)# action forward
SW1(config-access-map)# exit
SW1(config)# vlan filter NO-TFTP vlan-list 20
```

A `permit` in the ACL counts as a match, a `deny` as no match. If the map has a match clause for a packet type (IP or MAC) and the packet matches none of the entries, it is dropped; entry 20 with no match clause and `action forward` lets everything else through.

> **Exam trap.** To drop traffic with a VLAN map, the ACL must **permit** that traffic and the map entry must say `action drop`. Writing `deny udp any any eq 69` in the ACL means "not selected by this entry", not "dropped".

<!-- section: acl-verification | objectives: 5.2.1 -->
## Verifying and troubleshooting ACLs

```text
R1# show access-lists EDGE-IN
Extended IP access list EDGE-IN
 10 permit tcp any host 203.0.113.10 eq 443
 20 permit udp any host 203.0.113.53 eq domain
 25 permit icmp any host 203.0.113.10
 30 permit tcp any 10.20.0.0 0.0.255.255 established
 40 deny ip any any log
R1# show ip interface GigabitEthernet0/0/0
```

`show access-lists` and `show ip access-lists` list the entries with their sequence numbers (and match counters when packets have hit them); `show ip interface` shows which ACL is applied in each direction; `show ipv6 access-list` does the same for IPv6. A `log` entry produces messages such as `%SEC-6-IPACCESSLOGP:list EDGE-IN denied udp 198.51.100.7(5353) -> 203.0.113.10(161), 1 packet`; the first packet is logged at once, then matches are summarized every 5 minutes.

| Symptom | Cause |
| --- | --- |
| All traffic stops after applying a one-line permit ACL | The implicit deny drops everything else |
| A permit entry never matches | An earlier, broader entry matches first; reorder with sequence numbers |
| Return traffic of outbound sessions is dropped by an inbound ACL | No `established` (TCP) or explicit return entries |
| IPv6 hosts lose their neighbors after an ACL change | An explicit `deny ipv6 any any` placed before the implicit ND permits |
| Management access works from anywhere despite an interface ACL | The sessions arrive on another interface, or the ACL is outbound; `access-class` on the VTY lines, which filters sessions whatever the interface, is missing |

<!-- section: copp-concepts | objectives: 5.2.2 -->
## Control plane policing with MQC

A router or switch works in three planes: the **data plane** forwards transit packets, the **control plane** runs routing and other protocols, the **management plane** handles SSH, SNMP and similar sessions. Packets addressed to the device, or that need software processing, are **punted** to the CPU. CoPP treats the control plane as an interface and applies a QoS policy to that punted traffic, so that a denial-of-service flood, or a burst of low-priority traffic, cannot starve OSPF, BGP or SSH.

CoPP uses the Modular QoS CLI: class maps (often matching ACLs), a policy map with `police` actions, and `service-policy input` under `control-plane`. On IOS XE routers you build the policy yourself:

```text
R1(config)# ip access-list extended COPP-MGMT
R1(config-ext-nacl)# permit tcp 10.10.10.0 0.0.0.255 any eq 22
R1(config-ext-nacl)# permit udp 10.10.10.0 0.0.0.255 any eq snmp
R1(config-ext-nacl)# exit
R1(config)# class-map match-any COPP-MGMT
R1(config-cmap)# match access-group name COPP-MGMT
R1(config-cmap)# exit
R1(config)# policy-map COPP-POLICY
R1(config-pmap)# class COPP-MGMT
R1(config-pmap-c)# police rate 500 pps
R1(config-pmap-c-police)# conform-action transmit
R1(config-pmap-c-police)# exceed-action drop
R1(config-pmap-c-police)# exit
R1(config-pmap-c)# exit
R1(config-pmap)# exit
R1(config)# control-plane
R1(config-cp)# service-policy input COPP-POLICY
```

| Rule | Detail |
| --- | --- |
| ACL `permit` | The packet belongs to the class and gets that class's action |
| Class order | A packet belongs to the **first** class it matches, in the order of the classes in the policy map |
| ACL `deny` | The packet is **not** in this class (it is not dropped by the ACL): it is tested against the next class, then `class-default` |
| `class-default` | Everything not matched; police it too, rather than leave unknown traffic unlimited |
| `police` actions | `conform-action transmit` and `exceed-action drop` are written out above, but `drop` is already the default action for traffic that exceeds the rate |
| `service-policy input` | Applies to traffic received by the control plane; `output` polices traffic the control plane sends, silently |
| Match criteria | Standard and extended ACLs, DSCP, IP precedence, `match protocol arp`, `match protocol ipv6`; `match input-interface` is not supported |

Verify with `show policy-map control-plane` (optionally `input class COPP-MGMT`): for each class it shows the match criteria, the police rate, and how many packets conformed (transmitted) and exceeded (dropped). A growing exceeded counter in a class means that traffic of this type is arriving faster than the policy allows.

> **Exam trap.** In a CoPP ACL, the trusted hosts are often written as `deny` lines before a `permit any`: the deny keeps them **out** of the rate-limited class, it does not block them.

<!-- section: copp-catalyst | objectives: 5.2.2 -->
## CoPP on Catalyst 9000 switches

Catalyst 9000 switches install a system-defined policy, **system-cpp-policy**, on the control plane at first boot, with system-defined classes mapped to hardware CPU queues and policers enabled by default. You tune it; you do not replace it.

| Rule | Detail |
| --- | --- |
| Policy | Only `system-cpp-policy` can be attached to the control plane, input direction only |
| Classes | System-defined, such as `system-cpp-police-routing-control`, `system-cpp-police-forus`, `system-cpp-police-protocol-snooping`, `system-cpp-default`; user-defined class maps are not supported since IOS XE 16.8.1a |
| Action | Only `police`, and only in packets per second; the rate is rounded to the nearest multiple of 200 |
| Shared policers | One class can serve several CPU queues: the `system-cpp-police-forus` class carries ARP together with Telnet, SSH, ICMP, FTP and SNMP to the switch; in Cisco's example, traffic above 4,000 pps in this class is throttled, whatever the protocol |
| Back to defaults | `cpp system-default` resets every class to its default rate |
| Display | `show running-config` omits classes left at default values: use `show policy-map control-plane` or `show policy-map system-cpp-policy` |

```text
SW1(config)# policy-map system-cpp-policy
SW1(config-pmap)# class system-cpp-police-protocol-snooping
SW1(config-pmap-c)# police rate 2000 pps
SW1(config-pmap-c-police)# exit
SW1(config-pmap-c)# exit
SW1(config-pmap)# exit
SW1(config)# control-plane
SW1(config-cp)# service-policy input system-cpp-policy
SW1(config-cp)# end
SW1# show policy-map control-plane
Control Plane
 Service-policy input: system-cpp-policy
 Class-map: system-cpp-police-protocol-snooping (match-any)
 0 packets, 0 bytes
 5 minute offered rate 0000 bps, drop rate 0000 bps
 Match: none
 police:
 rate 2000 pps, burst 488 packets
 conformed 0 bytes; actions:
 transmit
 exceeded 0 bytes; actions:
 drop
SW1# show platform hardware fed switch 1 qos queue stats internal cpu policer
```

The last command lists each CPU queue with its default rate, set rate and drop counters: the place to see whether ARP, routing-control or DHCP snooping packets are being dropped by CoPP.

> **Exam tip.** An ARP or ICMP flood toward a Catalyst 9000 can make SSH to the switch fail although routing protocols stay up: they share the `forus` policer, while routing protocols have their own class. Disabling a system policer (`no police rate`) is not recommended, and the switch restores the default rate at the next boot anyway.

<!-- section: key-points -->
## Key points

- ACLs: first match wins, implicit deny at the end; standard = source only, extended = protocol, addresses, ports; IPv6 ACLs are named and implicitly permit ND NA and NS before their final deny.
- Edit named lists with sequence numbers; `established` matches TCP return traffic; `log` gives `%SEC-6-IPACCESSLOG` messages.
- One ACL per interface, direction and protocol: `ip access-group`, `ipv6 traffic-filter`; an inbound ACL also filters traffic to the device; `access-class` (numbered ACL) protects the VTY lines.
- Catalyst 9000: port ACL, VLAN map, router ACL; ingress precedence PACL, VACL, RACL; in a VLAN map the ACL selects and `action` decides.
- CoPP: MQC policy under `control-plane` with `service-policy input`; first matching class wins; an ACL deny only excludes traffic from a class; `drop` is the default exceed action.
- Catalyst 9000 CoPP: `system-cpp-policy`, system classes only, police in pps, `cpp system-default`, check `show policy-map control-plane` and the FED CPU policer statistics.
