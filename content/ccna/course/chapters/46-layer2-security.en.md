Five IOS XE features close the classic Layer 2 attacks: DHCP snooping stops rogue DHCP servers and records who owns which address, dynamic ARP inspection (DAI) uses that record to stop ARP spoofing, storm control caps floods, RA guard drops rogue IPv6 router advertisements, and port security limits the MAC addresses of a port. The examples use a Catalyst 9300 access switch SW1: users in VLAN 10 on GigabitEthernet1/0/1 to 1/0/24, and an uplink toward the routers and the DHCP server on GigabitEthernet1/0/48.

<!-- section: dhcp-snooping | objectives: 4.7.1 -->
## DHCP snooping

DHCP snooping classifies every interface as **trusted** or **untrusted**. On an untrusted interface the switch drops server messages (DHCPOFFER, DHCPACK, DHCPNAK, DHCPLEASEQUERY), so a rogue server cannot hand out a fake gateway. It also drops a client message whose source MAC does not match the client hardware address in the payload, and a DHCPRELEASE or DHCPDECLINE received on another interface than the binding's. For each lease, the switch records a **binding**: client MAC, IP address, lease time, VLAN and interface. DAI and IP source guard reuse that table.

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

Both `ip dhcp snooping` (global) and `ip dhcp snooping vlan` are needed. Trust the interfaces toward the legitimate server: the uplink, a trunk to another switch, a local DHCP server's port. `ip dhcp snooping limit rate` caps the DHCP packets per second accepted on an untrusted port, a defense against DHCP starvation (an attacker exhausting the pool with forged requests); a port that exceeds it logs `%DHCP_SNOOPING-4-DHCP_SNOOPING_RATE_LIMIT_EXCEEDED`.

Option 82 (relay agent information) is inserted by default in client requests. A relay agent or another snooping switch that receives option 82 on an untrusted interface drops the packet, and clients get no address. If the server does not use option 82, disable insertion with `no ip dhcp snooping information option`; an aggregation switch accepts them on untrusted ports with `ip dhcp snooping information option allow-untrusted`.

Bindings live in memory: without `ip dhcp snooping database flash:` (or another URL), a reload empties the table and DAI blocks hosts with a valid lease until they renew.

```text
SW1# show ip dhcp snooping binding
MacAddress         IpAddress       Lease(sec) Type          VLAN Interface
------------------ --------------- ---------- ------------- ---- --------------------
00:50:56:A1:10:21  10.10.10.21     85556      dhcp-snooping 10   GigabitEthernet1/0/5
```

`show ip dhcp snooping` lists the enabled VLANs, the option 82 state, and the trust state and rate limit of each configured interface.

> **Exam trap.** Once DHCP snooping is enabled, every port is untrusted, uplinks included. If all clients stop getting addresses right after the change, the missing command is `ip dhcp snooping trust` on the interface toward the server, not on the client ports.

<!-- section: dynamic-arp-inspection | objectives: 4.7.2 -->
## Dynamic ARP inspection

ARP has no authentication: an attacker can send gratuitous ARP replies claiming the gateway's IP address and become a man in the middle (ARP poisoning). DAI intercepts ARP packets on **untrusted** interfaces of the inspected VLANs and checks the sender IP-to-MAC pair against the DHCP snooping bindings; packets with no match are dropped and logged. ARP on **trusted** interfaces is forwarded without checks.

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

The optional `ip arp inspection validate` checks: `src-mac` (Ethernet source MAC equals the ARP sender MAC), `dst-mac` (Ethernet destination MAC equals the ARP target MAC in replies) and `ip` (rejects invalid addresses such as 0.0.0.0, 255.255.255.255 and multicast).

Hosts with static addresses have no DHCP binding, so DAI drops their ARP packets. Permit them with an ARP ACL:

```text
SW1(config)# arp access-list STATIC-HOSTS
SW1(config-arp-nacl)# permit ip host 10.10.10.5 mac host 0011.2233.4455
SW1(config-arp-nacl)# exit
SW1(config)# ip arp inspection filter STATIC-HOSTS vlan 10
```

ARP ACLs are checked before the bindings and end with an implicit deny; with the `static` keyword on the filter, bindings are not consulted.

> **Exam trap.** Each `ip arp inspection validate` command replaces the previous one: `validate ip` after `validate src-mac` leaves only the `ip` check. Put all the keywords on one command.

> **Exam tip.** DAI needs DHCP snooping on the same VLAN. If every host loses connectivity once DAI is on, look for a missing `ip dhcp snooping vlan`, a binding table emptied by a reload, or an untrusted uplink.

Verify with `show ip arp inspection vlan 10` (VLAN state), `show ip arp inspection interfaces` (trust state and rate), `show ip arp inspection statistics` (forwarded and dropped counters) and `show ip arp inspection log`.

<!-- section: storm-control | objectives: 4.7.3 -->
## Storm control

A Layer 2 loop or a faulty NIC can flood a VLAN. Storm control, **disabled by default**, measures each traffic type on a physical interface over 1-second intervals and blocks it once a **rising threshold** is reached, until the rate falls below the **falling threshold** (or the rising one if no falling threshold is set).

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
| Default action | Filter (drop) the excess traffic, no trap |
| `storm-control action shutdown` | Error-disable the port during a storm |
| `storm-control action trap` | Send an SNMP trap when a storm is detected |

Multicast storm control blocks all multicast except control traffic such as BPDUs and CDP; OSPF hellos are blocked too. Check the levels with `show storm-control GigabitEthernet1/0/5 broadcast`.

> **Exam trap.** Storm control is a threshold, not a shaper: it drops the whole traffic type until the rate falls below the falling level. The default reaction keeps the port up; only `storm-control action shutdown` error-disables it.

<!-- section: ra-guard | objectives: 4.7.4 -->
## IPv6 RA guard

IPv6 hosts learn their default gateway and, with SLAAC, their prefix from **router advertisements** (ICMPv6 type 134). A rogue device that sends RAs can become the default gateway (man in the middle) or hand out a wrong prefix (denial of service). RA guard (RFC 6105) forwards only the RAs that pass the policy attached to the port.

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
| `hop-limit`, `managed-config-flag`, `other-config-flag`, `router-preference maximum` | Optional filters on RA fields; disabled unless configured |
| `match ra prefix-list` | Accept only RAs advertising the listed prefixes |
| `trusted-port` | Forward RAs without further inspection |

Attach the policy per interface or VLAN; without a name, `ipv6 nd raguard attach-policy` attaches the default policy. Check it with `show ipv6 nd raguard policy HOSTS`.

> **Exam trap.** RA guard filters router advertisements, not DHCPv6 (DHCPv6 guard) or DHCPv4 (DHCP snooping). And a host policy on the uplink toward the real router blocks the legitimate RAs: hosts lose their IPv6 default route.

<!-- section: port-security | objectives: 4.7.5 -->
## Port security

Port security limits how many MAC addresses, and optionally which ones, may use a port: it counters MAC flooding and unauthorized devices.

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
| Aging | Disabled (time 0); `switchport port-security aging time` 0 to 1440 minutes |

Secure MAC addresses are **static** (`switchport port-security mac-address 0011.2233.4455`, in the running configuration), **dynamic** (learned, lost at reload) or **sticky** (learned, then written to the running configuration; they survive a reload only once saved).

A violation is a new MAC address beyond the maximum, or a secure address of this port seen on another port of the same VLAN:

| Mode | Offending traffic | Syslog message and SNMP trap for the violation | Violation counter | Port |
| --- | --- | --- | --- | --- |
| `protect` | Dropped | No | Not incremented | Stays up |
| `restrict` | Dropped | Yes | Incremented | Stays up |
| `shutdown` (default) | Dropped | No (the port itself goes err-disabled) | Incremented | Error-disabled |

Port security can only be configured on static access ports or trunk ports: not on a port in the default `dynamic auto` mode or any DTP port, a routed port, a SPAN destination or an EtherChannel. That is why `switchport mode access` comes first.

```text
SW1# show port-security interface GigabitEthernet1/0/7
Port Security              : Enabled
Port Status                : Secure-up
Violation Mode             : Restrict
Maximum MAC Addresses      : 2
Total MAC Addresses        : 2
Configured MAC Addresses   : 0
Sticky MAC Addresses       : 2
Security Violation Count   : 4
```

A third device was plugged in: its frames are dropped and the counter grows, but in `restrict` mode the port stays up. In `shutdown` mode it would be `err-disabled`: remove the cause, then `shutdown` and `no shutdown`, or enable automatic recovery:

```text
SW1(config)# errdisable recovery cause psecure-violation
SW1(config)# errdisable recovery interval 600
```

The recovery interval ranges from 30 to 86400 seconds (default 300) and applies to every enabled cause.

> **Exam trap.** The `maximum`, `violation` and `mac-address` commands only prepare the port: nothing is enforced until the bare `switchport port-security` is entered. In `protect` mode the violation counter stays at 0, so a growing counter means `restrict` or `shutdown`.

<!-- section: choosing-a-feature | objectives: 4.7.1, 4.7.2, 4.7.3, 4.7.4, 4.7.5 -->
## Choosing the right feature

| Requirement or symptom | Feature and command |
| --- | --- |
| A user's home router answers DHCP requests | DHCP snooping, uplink `ip dhcp snooping trust` |
| Slow an attacker who floods requests to exhaust the DHCP pool | `ip dhcp snooping limit rate` on access ports |
| Stop ARP poisoning of the default gateway | DAI, `ip arp inspection vlan`, after DHCP snooping |
| Cap broadcast at 20 % and alert the NMS | `storm-control broadcast level 20.00`, `action trap` |
| Hosts receive a wrong IPv6 default gateway from a PC | RA guard, `device-role host` policy on access ports |
| One PC per jack, learned MAC kept after reload | Port security, `mac-address sticky`, then save |

Error-disabled ports come from a DAI rate-limit violation, a port security violation in `shutdown` mode, or a storm with `action shutdown`: find them with `show interfaces status err-disabled`.

<!-- section: key-points -->
## Key points

- DHCP snooping: global **and** per-VLAN commands; every port untrusted by default, so trust the path to the real server; `limit rate` against starvation; option 82 inserted by default.
- DAI: per VLAN, checks ARP against the snooping bindings on untrusted ports; 15 pps default, err-disable when exceeded; all `validate` keywords on one line.
- Storm control: off by default; percent, `bps` or `pps`; rising then falling threshold; filters by default, `shutdown` err-disables, `trap` notifies.
- RA guard: `device-role host` (default, drops RAs) on access ports, `router` toward real routers.
- Port security: maximum 1 and `shutdown` by default; static access or trunk port plus the bare `switchport port-security`; `protect` silent, `restrict` logs and counts, `shutdown` err-disables; sticky addresses go to the running configuration.
