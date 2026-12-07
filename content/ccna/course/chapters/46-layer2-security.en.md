An access switch trusts whatever its ports send unless you tell it otherwise. Five IOS XE features close the classic Layer 2 attacks: DHCP snooping stops rogue DHCP servers and builds a table of who owns which address, dynamic ARP inspection (DAI) uses that table to stop ARP spoofing, storm control caps broadcast, multicast and unicast floods, RA guard drops rogue IPv6 router advertisements, and port security limits which MAC addresses may use a port. Exam items give you a configuration or a symptom (a client with no address, an err-disabled port, a counter) and ask which command is missing or what happened. The examples use a Catalyst 9300 access switch SW1: users in VLAN 10 on GigabitEthernet1/0/1 to 1/0/24, and an 802.1Q uplink to the distribution switch on GigabitEthernet1/0/48, which leads to the routers and the DHCP server.

<!-- section: dhcp-snooping | objectives: 4.7.1 -->
## DHCP snooping

DHCP snooping classifies every interface as **trusted** or **untrusted**. On an untrusted interface the switch drops server messages (DHCPOFFER, DHCPACK, DHCPNAK, DHCPLEASEQUERY), so a laptop running a DHCP server cannot hand out a fake default gateway. It also drops a client message whose Ethernet source MAC does not match the client hardware address in the DHCP payload, and a DHCPRELEASE or DHCPDECLINE that arrives on another interface than the one in the binding table. For each lease it sees, the switch records a **binding**: client MAC, IP address, lease time, VLAN and interface. DAI and IP source guard reuse that table.

```text
SW1(config)# ip dhcp snooping
SW1(config)# ip dhcp snooping vlan 10,20
SW1(config)# interface GigabitEthernet1/0/48
SW1(config-if)# ip dhcp snooping trust
SW1(config-if)# exit
SW1(config)# interface range GigabitEthernet1/0/1 - 24
SW1(config-if-range)# ip dhcp snooping limit rate 15
```

Defaults on a Catalyst 9300:

| Setting | Default |
| --- | --- |
| DHCP snooping globally | Disabled |
| DHCP snooping per VLAN | Disabled |
| Interface trust state | Untrusted, on every interface |
| Rate limit | None configured |
| Option 82 insertion (`ip dhcp snooping information option`) | Enabled |
| MAC address verification | Enabled |
| Binding database agent | Not operational until a destination is configured |

Both commands are needed: `ip dhcp snooping` turns the feature on globally and `ip dhcp snooping vlan` selects the VLANs. Trust the interfaces that lead toward the legitimate server: the uplink, the trunk to another switch, the port of a local DHCP server. When an untrusted port receives more DHCP packets per second than `ip dhcp snooping limit rate`, the switch **error-disables** the port (a defense against DHCP starvation, where an attacker exhausts the pool with forged requests); recover with `shutdown` / `no shutdown` or `errdisable recovery cause dhcp-rate-limit`.

Option 82 (relay agent information) is inserted by default in client requests. A relay agent or another snooping switch that receives a packet carrying option 82 on an untrusted interface drops it, and the clients get no address. When the DHCP server does not use option 82, disable insertion on the access switch with `no ip dhcp snooping information option`; an aggregation switch that must accept such packets on untrusted ports uses `ip dhcp snooping information option allow-untrusted`.

The bindings live in memory. Without `ip dhcp snooping database flash:` (or another URL), a reload empties the table, and DAI or IP source guard then block hosts that still hold a valid lease until they renew.

```text
SW1# show ip dhcp snooping binding
MacAddress         IpAddress       Lease(sec) Type          VLAN Interface
------------------ --------------- ---------- ------------- ---- --------------------
00:50:56:A1:10:21  10.10.10.21     85556      dhcp-snooping 10   GigabitEthernet1/0/5
```

`show ip dhcp snooping` lists the enabled VLANs, the option 82 state and, per configured interface, the columns Trusted, Allow option and Rate limit (pps).

> **Exam trap.** After DHCP snooping is enabled, every port is untrusted, uplinks included. If all clients in VLAN 10 stop getting addresses right after the change, the missing command is `ip dhcp snooping trust` on the interface toward the server, not on the client ports.

<!-- section: dynamic-arp-inspection | objectives: 4.7.2 -->
## Dynamic ARP inspection

ARP has no authentication: an attacker can send gratuitous ARP replies claiming the default gateway's IP address and become a man in the middle (ARP poisoning). DAI intercepts ARP requests and replies on **untrusted** interfaces of the inspected VLANs and checks the sender IP-to-MAC pair against the DHCP snooping binding table. Packets with no matching binding are dropped and logged. ARP packets on **trusted** interfaces are forwarded without checks. DAI is an ingress check only.

```text
SW1(config)# ip arp inspection vlan 10
SW1(config)# ip arp inspection validate src-mac dst-mac ip
SW1(config)# interface GigabitEthernet1/0/48
SW1(config-if)# ip arp inspection trust
SW1(config-if)# exit
SW1(config)# interface GigabitEthernet1/0/12
SW1(config-if)# ip arp inspection limit rate 30
```

| Item | Default or behavior |
| --- | --- |
| DAI per VLAN | Disabled on all VLANs |
| Interface trust state | Untrusted |
| Rate limit | 15 ARP packets per second on untrusted interfaces, unlimited on trusted ones, burst interval 1 second |
| Rate exceeded | The interface is error-disabled (`errdisable recovery cause arp-inspection` to recover automatically) |
| Additional validation | None until `ip arp inspection validate` is configured |
| Source of bindings | DHCP snooping table; ARP ACLs for static addresses |

The optional checks of `ip arp inspection validate`:

| Keyword | Check |
| --- | --- |
| `src-mac` | Ethernet source MAC equals the ARP sender MAC |
| `dst-mac` | Ethernet destination MAC equals the ARP target MAC (replies) |
| `ip` | Rejects invalid IP addresses such as 0.0.0.0, 255.255.255.255 and multicast addresses |

Hosts with static addresses (a printer, a server) have no DHCP binding, so DAI drops their ARP packets. Permit them with an ARP ACL applied to the VLAN:

```text
SW1(config)# arp access-list STATIC-HOSTS
SW1(config-arp-nacl)# permit ip host 10.10.10.5 mac host 0011.2233.4455
SW1(config-arp-nacl)# exit
SW1(config)# ip arp inspection filter STATIC-HOSTS vlan 10
```

ARP ACLs are checked before the bindings, and an ACL ends with an implicit deny. With the `static` keyword on the filter, the DHCP bindings are not consulted at all.

> **Exam trap.** `ip arp inspection validate` replaces the previous setting each time. Entering `ip arp inspection validate ip` after `ip arp inspection validate src-mac` leaves only the `ip` check: put all the keywords on one command.

> **Exam tip.** DAI needs DHCP snooping enabled on the same VLAN to validate DHCP clients. A question where DAI is enabled but every host loses connectivity usually hides a missing `ip dhcp snooping vlan`, a binding table emptied by a reload, or an untrusted uplink. Trust the links to other switches and routers, never host ports.

Verify with `show ip arp inspection vlan 10`, `show ip arp inspection interfaces` (trust state and rate per interface), `show ip arp inspection statistics` (forwarded and dropped counters) and `show ip arp inspection log`.

<!-- section: storm-control | objectives: 4.7.3 -->
## Storm control

A Layer 2 loop or a faulty NIC can flood a VLAN with broadcast, multicast or unknown unicast frames. Storm control, **disabled by default**, measures each traffic type on a physical interface over 1-second intervals and blocks it once a **rising threshold** is reached. The traffic type stays blocked until the rate falls below the **falling threshold** (or below the rising one if no falling threshold is set).

```text
SW1(config)# interface GigabitEthernet1/0/5
SW1(config-if)# storm-control broadcast level 20.00 10.00
SW1(config-if)# storm-control multicast level pps 2k 1k
SW1(config-if)# storm-control action trap
```

| Parameter | Values |
| --- | --- |
| Traffic type | `broadcast`, `multicast`, `unicast` (known and unknown unicast together) |
| `level` | Percentage of the interface bandwidth, 0.00 to 100.00; 100 means no limit, 0.0 blocks all traffic of that type |
| `level bps` / `level pps` | Absolute rate in bits or packets per second; suffixes `k`, `m`, `g` |
| Two values | Rising threshold then falling threshold |
| Default action | Filter (drop) the excess traffic, no trap |
| `storm-control action shutdown` | Error-disable the port during a storm |
| `storm-control action trap` | Send an SNMP trap when a storm is detected |

Multicast storm control blocks all multicast once the threshold is reached, except control traffic such as BPDUs and CDP; OSPF hellos are multicast data to the switch and are blocked too. On an EtherChannel, the settings propagate to the member interfaces. Check the levels with `show storm-control GigabitEthernet1/0/5 broadcast`.

> **Exam trap.** Storm control is a threshold, not a shaper: it does not queue the excess, it drops the whole traffic type until the rate falls below the falling level. And the default reaction keeps the port up; only `storm-control action shutdown` error-disables it.

<!-- section: ra-guard | objectives: 4.7.4 -->
## IPv6 RA guard

IPv6 hosts learn their default gateway and, with SLAAC, their prefix from **router advertisements** (ICMPv6 type 134). A rogue or misconfigured device that sends RAs can become the default gateway of the segment (man in the middle) or give hosts a wrong prefix (denial of service). RA guard (RFC 6105) inspects RAs arriving on a switch port and forwards only those that pass the policy attached to the port.

```text
SW1(config)# ipv6 nd raguard policy HOSTS
SW1(config-nd-raguard)# device-role host
SW1(config-nd-raguard)# exit
SW1(config)# ipv6 nd raguard policy UPLINK
SW1(config-nd-raguard)# device-role router
SW1(config-nd-raguard)# exit
SW1(config)# interface range GigabitEthernet1/0/1 - 24
SW1(config-if-range)# ipv6 nd raguard attach-policy HOSTS
SW1(config-if-range)# exit
SW1(config)# interface GigabitEthernet1/0/48
SW1(config-if)# ipv6 nd raguard attach-policy UPLINK
```

| Policy element | Meaning |
| --- | --- |
| `device-role host` (default) | Every RA received on the port is dropped |
| `device-role router` | RAs are allowed (subject to the optional filters); required on ports toward legitimate routers |
| `device-role switch` / `monitor` | Roles for switch-to-switch links and monitoring ports |
| `hop-limit`, `managed-config-flag`, `other-config-flag`, `router-preference maximum` | Optional filters on RA fields; disabled unless configured |
| `match ra prefix-list` | Accept only RAs advertising the listed prefixes |
| `trusted-port` | Forward RAs without further inspection |

The policy is attached per interface (or per VLAN in `vlan configuration` mode); without a policy name, `ipv6 nd raguard attach-policy` attaches the default policy. Check a policy with `show ipv6 nd raguard policy HOSTS`.

> **Exam trap.** RA guard protects router advertisements, not DHCPv6: a rogue DHCPv6 server is stopped by DHCPv6 guard, and a rogue DHCPv4 server by DHCP snooping. And because the default role is host, attaching a host policy to the uplink toward the real router blocks the legitimate RAs: hosts lose their IPv6 default route.

<!-- section: port-security | objectives: 4.7.5 -->
## Port security

Port security limits the number of MAC addresses allowed on a port and, optionally, which ones. It counters MAC flooding (an attacker filling the MAC address table) and unauthorized devices plugged into a wall jack.

```text
SW1(config)# interface GigabitEthernet1/0/7
SW1(config-if)# switchport mode access
SW1(config-if)# switchport access vlan 10
SW1(config-if)# switchport port-security maximum 2
SW1(config-if)# switchport port-security violation restrict
SW1(config-if)# switchport port-security mac-address sticky
SW1(config-if)# switchport port-security
```

| Setting | Default |
| --- | --- |
| Port security | Disabled on every port |
| Maximum secure MAC addresses | 1 |
| Violation mode | `shutdown` |
| Sticky learning | Disabled |
| Aging | Disabled (time 0), type absolute; `switchport port-security aging time` 0 to 1440 minutes |

Secure MAC addresses come in three kinds: **static** (`switchport port-security mac-address 0011.2233.4455`, stored in the running configuration), **dynamic** (learned, kept only in the address table, lost at reload) and **sticky** (learned, then written to the running configuration; they survive a reload only after `copy running-config startup-config`).

A violation happens when a new MAC address arrives after the maximum is reached, or when a secure address of this port shows up on another port of the same VLAN:

| Mode | Offending traffic | Syslog message and SNMP trap for the violation | Violation counter | Port |
| --- | --- | --- | --- | --- |
| `protect` | Dropped | No | Not incremented | Stays up |
| `restrict` | Dropped | Yes | Incremented | Stays up |
| `shutdown` (default) | Dropped | No (the port itself goes err-disabled) | Incremented | Error-disabled |

Port security works on static access and trunk ports, voice VLAN ports and with DAI, but not on ports in dynamic DTP mode (`switchport mode dynamic auto`, the default on many switches, or `dynamic desirable`), routed ports, SPAN destination ports or EtherChannel members. That is why `switchport mode access` comes first.

```text
SW1# show port-security interface GigabitEthernet1/0/7
Port Security              : Enabled
Port Status                : Secure-up
Violation Mode             : Restrict
Aging Time                 : 0 mins
Aging Type                 : Absolute
SecureStatic Address Aging : Disabled
Maximum MAC Addresses      : 2
Total MAC Addresses        : 2
Configured MAC Addresses   : 0
Sticky MAC Addresses       : 2
Last Source Address:Vlan   : 0050.56a1.1033:10
Security Violation Count   : 4
```

Here a third device was plugged in: its frames are dropped and the counter grows, but the port stays up because the mode is `restrict`. With the default `shutdown` mode, the port would show `Secure-shutdown` and `show interfaces status` would list it as `err-disabled`. To bring it back, remove the cause, then `shutdown` and `no shutdown` on the interface, or enable automatic recovery:

```text
SW1(config)# errdisable recovery cause psecure-violation
SW1(config)# errdisable recovery interval 600
```

The recovery interval ranges from 30 to 86400 seconds (default 300) and applies to every enabled cause.

> **Exam trap.** The `switchport port-security maximum`, `violation` and `mac-address` commands only prepare the port: nothing is enforced until the bare `switchport port-security` command is entered. In `protect` mode the violation counter stays at 0, so a counter that grows tells you the mode is `restrict` or `shutdown`.

<!-- section: choosing-a-feature | objectives: 4.7.1, 4.7.2, 4.7.3, 4.7.4, 4.7.5 -->
## Choosing the right feature

| Requirement or symptom | Feature and command |
| --- | --- |
| Stop a user's home router from answering DHCP requests | DHCP snooping, uplink `ip dhcp snooping trust` |
| Stop an attacker from exhausting the DHCP pool | `ip dhcp snooping limit rate` on access ports (or port security) |
| Stop ARP poisoning of the default gateway | DAI, `ip arp inspection vlan`, after DHCP snooping |
| Allow a static-IP printer under DAI | `arp access-list` + `ip arp inspection filter` |
| Cap broadcast at 20 % of the link and alert the NMS | `storm-control broadcast level 20.00` + `storm-control action trap` |
| Hosts receive a wrong IPv6 default gateway from a PC | RA guard, `device-role host` policy on access ports |
| Allow only one PC per jack and keep the learned MAC after reload | Port security with `mac-address sticky`, then save the configuration |
| Count violations without shutting the port down | `switchport port-security violation restrict` |

Error-disabled ports are a recurring theme: a port shuts down on a DHCP snooping rate-limit violation, a DAI rate-limit violation, a port security violation in `shutdown` mode, or a storm with `action shutdown`. `show interfaces status err-disabled` shows the port and the reason; `errdisable recovery cause` names the feature to recover automatically.

<!-- section: key-points -->
## Key points

- DHCP snooping: `ip dhcp snooping` **and** `ip dhcp snooping vlan`; all ports untrusted by default; trust the path to the real server; untrusted ports drop OFFER, ACK, NAK; rate limit exceeded = err-disabled; option 82 insertion is on by default.
- DAI: per VLAN, checks ARP against the DHCP snooping bindings on untrusted ports; 15 pps default limit on untrusted ports, err-disable when exceeded; `validate` keywords on one line; ARP ACLs for static hosts.
- Storm control: disabled by default; `level` in percent, `bps` or `pps`, rising then falling threshold; default action filters, `shutdown` err-disables, `trap` notifies.
- RA guard: `ipv6 nd raguard policy` with `device-role host` (default, drops RAs) on access ports, `router` toward legitimate routers; attach with `ipv6 nd raguard attach-policy`.
- Port security: default maximum 1, mode `shutdown`, needs a static access or trunk port and the bare `switchport port-security`; `protect` drops silently, `restrict` logs and counts, `shutdown` err-disables; sticky addresses go to the running configuration.
