**Control plane policing (CoPP)** protects the route processor of a router: a QoS policy, attached to the control plane instead of an interface, classifies the packets punted to the CPU and polices each class. ENARSI asks you to troubleshoot it for the protocols a router actually terminates: Telnet, SSH, HTTP and HTTPS, SNMP, EIGRP, OSPF and BGP. The typical questions are why a neighbor flaps or an SSH session freezes after CoPP is applied, why traffic that should be limited is not, and which counter proves it.

<!-- section: copp-architecture | objectives: 3.3.1 -->
## How CoPP sees the control plane

The forwarding plane forwards transit packets in hardware. Packets addressed to the router, or that need complex processing (IP options, for example), are **punted** to the route processor, where the control plane processes run. CoPP treats the control plane as an interface of its own, the **punt/inject interface**: packets are punted to the RP in the input direction and injected from the RP in the output direction, and a QoS policy can be attached to each direction.

```text
R1(config)# control-plane
R1(config-cp)# service-policy input COPP-IN
```

| Rule | Detail |
| --- | --- |
| Where the policy runs | The forwarding plane applies an input policy **before** punting, so excess packets never reach the CPU |
| What it sees | Only packets already determined to be for the control plane (or leaving it); transit traffic is not affected |
| Input versus output | `service-policy input` polices traffic received by the control plane; `service-policy output` polices traffic it sends, in **silent mode**: discarded packets generate no message |
| Actions | The CoPP restrictions say that only two MQC commands are supported in a CoPP policy map: `police` and `set` (one of Cisco's own output examples still puts `drop` directly under a class, so build policies with `police` and `set`) |
| Match criteria | Standard and extended IP ACLs, `match dscp`, `match ip dscp`, `match precedence`, `match ip precedence`, `match protocol arp`, `match protocol ipv6`, `match protocol pppoe`, `match qos-group`; `match input-interface` is **not** supported |
| Platform checks | Platform-specific restrictions are checked when the policy is attached to the control plane, not when the policy map is written |
| Management interface | On IOS XE routers the management interface is connected directly to the RP, so traffic through it is **not** subject to CoPP |
| ICMP echo | Some platforms answer pings to the router in the forwarding plane without punting them; Cisco extends CoPP to those packets so that they can still be policed or marked |

When the input policy is attached, the router logs the event:

```text
%CP-5-FEATURE: Control-plane Policing feature enabled on Control plane aggregate path
```

> **Exam trap.** "Telnet and SSH to the router are not policed at all, although the CoPP counters prove the policy works for routing traffic": check which interface the sessions arrive on. Sessions through the out-of-band management interface bypass CoPP by design; protect that path with VTY access classes instead.

<!-- section: copp-classifying-protocols | objectives: 3.3.1 -->
## Classifying the ENARSI protocols

CoPP classes nearly always match ACLs, and the ACL has to describe the packets **as the router receives them**: the router is the destination, so its own service ports are destination ports, except for the replies to sessions the router opened itself.

| Protocol | What reaches the control plane | ACL entries (router addresses or `any` as destination) |
| --- | --- | --- |
| Telnet | TCP to port 23 | `permit tcp <sources> any eq 23` |
| SSH | TCP to port 22 (also SCP) | `permit tcp <sources> any eq 22` |
| HTTP, HTTPS | TCP to ports 80 and 443, when the router's web server is enabled | `permit tcp <sources> any eq 80`, `eq 443` |
| SNMP | UDP to port 161 (polls); traps are sent by the router, not received | `permit udp <managers> any eq 161` |
| EIGRP | IP protocol 88, hellos to 224.0.0.10, some updates unicast | `permit eigrp <neighbors or link> any` |
| OSPF | IP protocol 89, to 224.0.0.5 and 224.0.0.6, some packets unicast | `permit ospf <neighbors or link> any` |
| BGP | TCP: the session the peer opens arrives to port 179; the session the router opens returns **from** port 179 | `permit tcp host <peer> any eq 179` **and** `permit tcp host <peer> eq 179 any` |

The placeholders in angle brackets stand for real addresses: they are not CLI syntax. A complete input policy for R1, with management from 10.10.10.0/24 and an eBGP peer at 198.51.100.7:

```text
R1(config)# access-list 110 permit ospf any any
R1(config)# access-list 110 permit eigrp any any
R1(config)# access-list 110 permit tcp host 198.51.100.7 any eq 179
R1(config)# access-list 110 permit tcp host 198.51.100.7 eq 179 any
R1(config)# access-list 120 permit tcp 10.10.10.0 0.0.0.255 any eq 22
R1(config)# access-list 120 permit tcp 10.10.10.0 0.0.0.255 any eq 443
R1(config)# access-list 120 permit udp 10.10.10.0 0.0.0.255 any eq 161
R1(config)# access-list 130 permit tcp any any eq 23
R1(config)# access-list 130 permit tcp any any eq 80
R1(config)# class-map match-all COPP-ROUTING
R1(config-cmap)# match access-group 110
R1(config-cmap)# exit
R1(config)# class-map match-all COPP-MGMT
R1(config-cmap)# match access-group 120
R1(config-cmap)# exit
R1(config)# class-map match-all COPP-UNDESIRABLE
R1(config-cmap)# match access-group 130
R1(config-cmap)# exit
```

| Rule | Consequence |
| --- | --- |
| ACL `permit` | The packet belongs to the class and receives the class's action |
| ACL `deny` | The packet is **not** in this class: it is not dropped by the ACL, it moves on to the next class |
| Class order | A packet is placed in the first class it matches, in the order of the classes in the policy map |
| `class-default` | Every packet that matches no class; it goes through as is unless the policy also polices `class-default` |

> **Exam trap.** A CoPP ACL that lists trusted hosts as `deny` lines before a `permit tcp any any eq 22` does **not** block the trusted hosts: the deny keeps them out of the rate-limited class, so they fall through to the next class or to `class-default`. Cisco's own Telnet example uses exactly this pattern.

<!-- section: copp-policing-verification | objectives: 3.3.1 -->
## Policing and verification

Two `police` forms appear in CoPP policies. `police rate` in packets per second is the natural unit for the control plane, where packet count, not bandwidth, costs CPU; the actions are then entered in policy-map class police mode. The bits-per-second form, `police bps [burst-normal] [burst-max] conform-action action exceed-action action [violate-action action]`, takes everything on one line. Write the burst sizes explicitly, as in the example below, rather than relying on a platform default. Policer actions include `transmit`, `drop` and marking actions such as `set-dscp-transmit`.

```text
R1(config)# policy-map COPP-IN
R1(config-pmap)# class COPP-ROUTING
R1(config-pmap-c)# police rate 1000 pps
R1(config-pmap-c-police)# conform-action transmit
R1(config-pmap-c-police)# exceed-action drop
R1(config-pmap-c-police)# exit
R1(config-pmap-c)# exit
R1(config-pmap)# class COPP-MGMT
R1(config-pmap-c)# police 32000 1500 1500 conform-action transmit exceed-action drop violate-action drop
R1(config-pmap-c)# exit
R1(config-pmap)# class COPP-UNDESIRABLE
R1(config-pmap-c)# police rate 10 pps
R1(config-pmap-c-police)# conform-action transmit
R1(config-pmap-c-police)# exceed-action drop
R1(config-pmap-c-police)# exit
R1(config-pmap-c)# exit
R1(config-pmap)# class class-default
R1(config-pmap-c)# police rate 200 pps
R1(config-pmap-c-police)# conform-action transmit
R1(config-pmap-c-police)# exceed-action drop
R1(config-pmap-c-police)# end
```

The rates here are placeholders for the lesson: real values come from a baseline of what each class normally carries, which the counters below provide.

`show policy-map control-plane [all] [input [class class-name] | output [class class-name]]` is the main tool. The part of the output for the management class:

```text
R1# show policy-map control-plane
Control Plane
Service-policy input:COPP-IN
Class-map:COPP-MGMT (match-all)
 4210 packets, 1893450 bytes
 5 minute offered rate 12000 bps, drop rate 2000 bps
 Match:access-group 120
 police:
 32000 bps, 1500 limit, 1500 extended limit
 conformed 3950 packets, 1580000 bytes; action:transmit
 exceeded 260 packets, 313450 bytes; action:drop
 violated 0 packets, 0 bytes; action:drop
 conformed 10000 bps, exceed 2000 bps, violate 0 bps
```

| Field | What it tells you |
| --- | --- |
| Packets and bytes under the class | The class matches traffic: zero means the ACL never matches (wrong port, wrong direction, wrong protocol) |
| `Match:` | The criterion actually used by the class |
| Police line | The configured rate and bursts (here 32,000 bps, bursts of 1,500 bytes) |
| `conformed` | Packets transmitted to the CPU |
| `exceeded` / `violated` | Packets above the rate or burst, with their action: a growing drop counter is the CoPP drop you are looking for |
| `5 minute offered rate`, `drop rate` | Recent load of the class, useful for a baseline |

> **Exam tip.** Read the counters before and after reproducing the problem. A class whose exceeded counter grows while the symptom happens is the cause; a class whose packet counter does not move at all does not match the traffic you think it matches.

<!-- section: copp-troubleshooting | objectives: 3.3.1 -->
## Troubleshooting CoPP by protocol

| Symptom | Cause | Check and fix |
| --- | --- | --- |
| OSPF or EIGRP neighbors flap after CoPP is applied, adjacencies time out under load | The routing class (or `class-default`, if routing packets fall into it) is policed below the hello and update rate during convergence | Exceeded counters in that class; raise the rate, or classify routing protocols in their own class |
| OSPF works on one link, not on another | The ACL lists neighbor addresses or subnets and misses a link, so that link's packets fall into a low-rate class | Counters per class; compare the ACL with the interfaces running the protocol |
| eBGP session established only when the peer opens it | Only `eq 179` as destination is classified; the replies to the router's own session (source port 179) land in another class or `class-default` | Add the entry with source port 179 |
| BGP session drops during a large update | The BGP class is too small for the update burst | Exceeded counter in the BGP class during the event |
| SSH sessions freeze during file copies or long outputs | Management class too small: SCP and long outputs arrive in bursts | Exceeded counter in the management class (as in the exhibit); raise rate and burst |
| SNMP polls time out intermittently | SNMP polled faster than its class allows, or SNMP falls into a small class because of a wrong port (161) or protocol (UDP) | Counters; correct the ACL |
| Telnet or HTTP from the Internet still reaches the router | CoPP only limits the rate: packets that conform are delivered. Or a `deny` line keeps them out of the class | Block the service itself (no server, VTY ACL, infrastructure ACL); read the ACL logic |
| Policy appears to have no effect | Not attached under `control-plane`, attached as `output` instead of `input`, or the traffic arrives through the management interface | `show policy-map control-plane`, `show running-config` under `control-plane` |
| Error when the policy is attached | Unsupported command in the policy map (only `police` and `set`) or unsupported match criterion (`match input-interface`) | Rewrite the class or policy |
| Traffic sent by the router disappears, no log | An output policy discards it in silent mode | `show policy-map control-plane output` |

CoPP and ACLs combine: an infrastructure ACL on the edge interface blocks what should never reach the router at all, and CoPP limits the rate of what is allowed. CoPP is the last line, not a replacement for disabling unused services.

> **Exam trap.** The question says "drops", but the drops are on the CPU path, not on an interface: look at the CoPP counters (`show policy-map control-plane`), not at interface counters.

<!-- section: copp-catalyst | objectives: 3.3.1 -->
## CoPP on Catalyst 9000 switches

Catalyst 9000 switches differ from routers: at first boot they create the **system-cpp-policy** policy map with system-defined classes, each mapped to one or more hardware CPU queues, and install it on the control plane.

| Rule | Detail |
| --- | --- |
| Policy | Only `system-cpp-policy` can be installed, input direction only; the policy and its system-defined classes cannot be deleted, you tune their police rates |
| Classes | System-defined, such as `system-cpp-police-routing-control` and `system-cpp-police-forus`; user-defined class maps are not supported since IOS XE 16.8.1a |
| Action | Only `police`, in packets per second; the rate is converted to the nearest multiple of 200 |
| Shared policers | Several protocols share one class: in `system-cpp-police-forus`, ARP shares the policer with Telnet, SSH, ICMP, FTP and SNMP to the switch, so an ARP or ICMP flood drops SSH too |
| Defaults | `cpp system-default` returns every class to its default rate; `show running-config` omits classes left at default values |
| Verification | `show policy-map control-plane`, `show policy-map system-cpp-policy`, and per-policer drops with `show platform hardware fed switch 1 qos queue stats internal cpu policer` (the same Cisco page also abbreviates the keywords as `que stats` and `que stat`) |

```text
SW1(config)# policy-map system-cpp-policy
SW1(config-pmap)# class system-cpp-police-routing-control
SW1(config-pmap-c)# police rate 2000 pps
```

<!-- section: key-points -->
## Key points

- CoPP attaches an MQC policy under `control-plane` with `service-policy input` (punted traffic) or `output` (silent mode); only `police` and `set` are supported.
- Match criteria: ACLs, DSCP, precedence, `match protocol arp` and `ipv6`; `match input-interface` is not supported.
- The management interface of IOS XE routers bypasses CoPP.
- Classify each ENARSI protocol as received: Telnet 23, SSH 22, HTTP 80, HTTPS 443, SNMP UDP 161, `eigrp`, `ospf`, and BGP 179 as destination **and** as source port.
- An ACL `deny` in a class means "not in this class", never "dropped"; the first matching class wins; `class-default` takes the rest and is not policed unless you police it.
- `police rate N pps` with actions in police mode, or `police bps [bc] [be] conform-action ... exceed-action ... violate-action ...`.
- `show policy-map control-plane`: a growing exceeded counter in a class explains flapping neighbors, frozen SSH or SNMP timeouts; a class with zero packets has an ACL that does not match.
- Catalyst 9000: `system-cpp-policy` only, system-defined classes, pps rates rounded to multiples of 200, `cpp system-default`.
