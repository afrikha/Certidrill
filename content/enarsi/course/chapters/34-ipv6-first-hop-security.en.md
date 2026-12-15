IPv6 hosts trust whatever they hear on their link: any device can send a Router Advertisement (RA) and become a default gateway, answer DHCPv6 requests, or claim another host's address with a Neighbor Advertisement. IPv6 First Hop Security (FHS) moves the defence to the first switch the hosts connect to. ENARSI asks you to **describe** these features: which threat each one blocks, which role or setting decides what is dropped, how they depend on the binding table, and why a badly placed policy drops legitimate traffic. The examples use a Catalyst 9300 access switch SW1 with hosts on GigabitEthernet1/0/1 to 1/0/24, the gateway R1 and a DHCPv6 server (2001:db8:10::5) reached through the uplink GigabitEthernet1/0/48, and the prefix 2001:db8:10::/64.

<!-- section: fhs-overview | objectives: 3.4.1 -->
## Threats and the FHS toolset

Each FHS feature is a **policy**: you define it once in global configuration, then attach it to a physical port, an EtherChannel or a VLAN (`vlan configuration` mode). The features share one data source, the **binding table**.

| Threat on the link | FHS feature | What it does |
| --- | --- | --- |
| Rogue or misconfigured router sends RAs (hosts take it as gateway, or get a wrong prefix) | RA guard | Drops RAs and redirects on ports that are not allowed to have a router, or that fail the policy checks |
| Rogue DHCPv6 server or relay answers clients | DHCPv6 guard (`ipv6 dhcp guard`) | Drops DHCPv6 server messages (Advertise, Reply) on ports not facing a server or relay |
| Spoofed Neighbor Advertisements, address theft, DAD attacks | Binding table built by SISF device tracking (formerly IPv6 snooping and ND inspection) | Learns address-MAC-port bindings and rejects conflicting claims |
| Data packets sent from a spoofed IPv6 source | Source guard | Hardware filter: only sources present in the binding table are forwarded |
| Sources outside the prefixes assigned to the link | Prefix guard | Drops traffic whose source is outside the learned prefixes |
| Scans that fill the neighbor cache of the router | Destination guard | Address resolution only for destinations known to be active on the link |

Restrictions worth remembering on the Catalyst 9300: an FHS policy cannot be attached to a physical port that is a member of an EtherChannel (attach it to the port channel), and a port with an FHS policy cannot join an EtherChannel group. The switch needs an IPv6-enabled SDM template.

> **Exam tip.** FHS is a Layer 2 access feature: the policies run on the switch where hosts connect, not on the router. RFC 6105 describes RA guard as a filter in "L2-switching devices" and notes that it does not apply to shared media or to IPv6 tunneled through the switch.

<!-- section: binding-table | objectives: 3.4.1 -->
## The binding table and SISF device tracking

The binding table records, for each host, its IPv4 or IPv6 address, its MAC address, the interface and VLAN, and the state of the entry. On current IOS XE it is maintained by **SISF** (Switch Integrated Security Features) device tracking, which merges the old IP Device Tracking with some IPv6 first hop security functions. IPv6 snooping policies (`ipv6 snooping policy`) are deprecated and **IPv6 ND inspection** has been deprecated since IOS XE Amsterdam 17.1.1: their commands remain in the CLI, but SISF policies replace them.

Entries are learned dynamically from NDP, ARP, DHCPv4 and DHCPv6 packets (including IA_NA and IA_PD in DHCPv6), or configured statically with `device-tracking binding`.

| Entry state | Meaning | Default lifetime |
| --- | --- | --- |
| REACHABLE | Host verified and active | 5 minutes after the last packet, then polled if tracking is enabled |
| STALE | Reachable lifetime expired, host silent | 24 hours, then deleted |
| DOWN | The host's interface is down | 24 hours, then deleted |
| VERIFY, INCOMPLETE, TENTATIVE | Transitional states (polling, address resolution, duplicate address detection) | Short |

DHCP-learned entries follow the DHCP lease instead of the stale and down lifetimes. The lifetimes are changed globally with `device-tracking binding reachable-lifetime | stale-lifetime | down-lifetime`.

A device-tracking policy sets how strictly the port is treated:

| Policy setting | Values | Effect |
| --- | --- | --- |
| `security-level` | `glean`, `guard` (default), `inspect` | `glean` learns without verification (only address-count limits reject entries); `guard` verifies the IP and MAC addresses of the packets and drops those that fail; Cisco recommends not using `inspect` |
| `device-role` | `node` (default), `switch` | `switch` stops entry creation on the port: use it on uplinks to other switches |
| `trusted-port` | on or off | Disables the guard function on the port; bindings learned there take precedence |
| `limit address-count` | number | Caps the addresses one port or MAC can claim, which protects the table from flooding |
| `protocol` | `ndp`, `dhcp6`, `arp`... | `no protocol ndp` stops gleaning from Neighbor Discovery |

```text
SW1(config)# device-tracking policy UPLINK
SW1(config-device-tracking)# device-role switch
SW1(config-device-tracking)# trusted-port
SW1(config-device-tracking)# exit
SW1(config)# interface GigabitEthernet1/0/48
SW1(config-if)# device-tracking attach-policy UPLINK
```

Combining `device-role switch` and `trusted-port` on inter-switch links is Cisco's recommended design: each host is validated only by the switch it is attached to, which keeps the tables small and avoids duplicate entries when a host moves.

> **Exam trap.** The legacy **IPv6 snooping policy** (`ipv6 snooping policy`, deprecated) is the one Cisco documents as rejecting **RA and DHCPv6 server messages** at its default `security-level guard`, even on an uplink configured as trusted. Cisco's fix is to attach an RA guard policy (for RAs) or a DHCPv6 guard policy (for server messages) with the router or server role on the uplink; lowering the snooping security level to `glean` also works but loses the protection. Cisco's SISF page says only that a device-tracking policy at `guard` drops packets that fail its address verification: it does not state that it filters RA or DHCPv6 server messages.

<!-- section: ra-guard | objectives: 3.4.1 -->
## RA guard

RA guard compares each RA (and router redirect) received on a port with the policy attached to it. The **device role** decides first:

| `device-role` | Result on the port |
| --- | --- |
| `host` (default) | All RAs and router redirects are dropped |
| `router` | RAs allowed, subject to the optional checks below; mandatory on router-facing ports in a mixed network |
| `switch`, `monitor` | Other roles offered by the policy |

Optional checks for router ports: `hop-limit {maximum | minimum} value`, `managed-config-flag {on | off}`, `other-config-flag {on | off}`, `router-preference maximum {high | medium | low}`, and `match {ipv6 access-list list | ra prefix-list list}` (allowed sources or advertised prefixes). With `trusted-port`, no verification at all is done.

```text
SW1(config)# ipv6 nd raguard policy HOSTS
SW1(config-nd-raguard)# device-role host
SW1(config-nd-raguard)# exit
SW1(config)# ipv6 nd raguard policy ROUTER-PORT
SW1(config-nd-raguard)# device-role router
SW1(config-nd-raguard)# managed-config-flag on
SW1(config-nd-raguard)# exit
SW1(config)# interface range GigabitEthernet1/0/1 - 24
SW1(config-if-range)# ipv6 nd raguard attach-policy HOSTS
SW1(config-if-range)# exit
SW1(config)# interface GigabitEthernet1/0/48
SW1(config-if)# ipv6 nd raguard attach-policy ROUTER-PORT
```

Here every host port drops RAs; the uplink accepts them only when the M flag is set (`managed-config-flag on` forwards RAs with M=1 and blocks M=0; `off` does the reverse). If R1 does not set the M flag, its RAs are dropped too and the hosts lose their default gateway when their current router lifetime expires. For `router-preference maximum`, `medium` blocks RAs advertising high preference and `low` blocks medium and high; for `hop-limit`, `minimum` blocks RAs below the value and `maximum` blocks RAs above it. A policy can also be attached to a whole VLAN from `vlan configuration` mode.

SISF also forwards Router Solicitations only to ports that carry an RA guard policy **and** are router-facing. Without such a port, solicitations are dropped and new hosts wait for the next periodic unsolicited RA before they find a gateway.

> **Exam trap.** RFC 7113 shows that an attacker can hide an RA behind IPv6 extension headers or split it into fragments, so a simple RA guard implementation that only reads the first Next Header field misses it. A compliant implementation parses the whole header chain and drops a first fragment that does not contain the complete chain up to the ICMPv6 header.

<!-- section: dhcpv6-guard | objectives: 3.4.1 -->
## DHCPv6 guard

DHCPv6 guard blocks reply and advertisement messages from unauthorized DHCPv6 servers and relay agents, and keeps forged DHCPv6 data out of the binding table.

| Setting | Meaning |
| --- | --- |
| `device-role client` (default) | Server messages are dropped on the port |
| `device-role server` | Server messages are allowed, subject to the checks below |
| `match server access-list name` | Only messages whose server or relay address the IPv6 ACL permits (an empty ACL permits all) |
| `match reply prefix-list name` | Only replies that assign addresses inside the prefix list |
| `preference {max | min} limit` | Checks the advertised server preference against the limits (defaults 255 and 0, which permit all) |
| `trusted-port` | No further verification (the device role is then not available) |

```text
SW1(config)# ipv6 access-list DHCP-SERVERS
SW1(config-ipv6-acl)# permit host 2001:db8:10::5 any
SW1(config-ipv6-acl)# exit
SW1(config)# ipv6 dhcp guard policy SERVER-SIDE
SW1(config-dhcp-guard)# device-role server
SW1(config-dhcp-guard)# match server access-list DHCP-SERVERS
SW1(config-dhcp-guard)# exit
SW1(config)# interface GigabitEthernet1/0/48
SW1(config-if)# ipv6 dhcp guard attach-policy SERVER-SIDE
```

Host ports get a policy with the default client role, attached per port or per VLAN with `ipv6 dhcp guard attach-policy`. When R1 relays for a remote server, the server messages still enter SW1 on the uplink, so the uplink keeps the server role and `match server access-list` must permit the relay's address. `debug ipv6 snooping dhcp-guard` shows the drops.

<!-- section: source-prefix-destination-guard | objectives: 3.4.1 -->
## Source guard, prefix guard and destination guard

**Source guard** filters data packets in hardware (TCAM): a packet whose source address has a binding table entry is forwarded, any other is dropped. When an entry leaves the table, the filter goes too and later packets from that source are dropped. Policy options: `validate address` (the default behaviour), `deny global-autoconf` (drop traffic from SLAAC global addresses, so only DHCPv6-assigned sources pass) and `permit link-local` (allow all link-local sources).

**Prefix guard** is the same policy with `no validate address` and `validate prefix`: it learns the prefixes assigned to the link (typically through DHCPv6 prefix delegation to home gateways) and drops sources outside them.

Rules that explain most failures:

- Ingress only; never on egress.
- Interface level only: a source guard policy cannot be attached to a VLAN (EtherChannels are supported).
- `validate address` or `validate prefix`, never both in one policy; not with PVLAN; `trusted-port` is not supported in a source guard policy.
- NDP or DHCP gleaning must run on the port, otherwise the table stays empty and **all** data traffic from the port is blocked.

```text
SW1# show ipv6 source-guard policy SRC-GUARD
Source guard policy SRC-GUARD configuration:
  validate address
Policy SRC-GUARD is applied on the following targets:
Target               Type  Policy               Feature        Target range
Gi1/0/5              PORT  SRC-GUARD            Source guard   vlan all
SW1# show device-tracking policy GLEAN-DHCP
Device-tracking policy GLEAN-DHCP configuration:
  security-level guard
  device-role node
  NOT gleaning from Neighbor Discovery
  gleaning from DHCP6
  NOT gleaning from ARP
  NOT gleaning from DHCP4
  NOT gleaning from protocol unkn
Policy GLEAN-DHCP is applied on the following targets:
Target               Type  Policy               Feature        Target range
Gi1/0/5              PORT  GLEAN-DHCP           Device-tracking vlan all
```

On Gi1/0/5 only DHCPv6-assigned addresses enter the table: a host that uses SLAAC or a manually configured address has no binding, so source guard drops its traffic. That is the intent of this design; if SLAAC hosts must work, the device-tracking policy must glean from Neighbor Discovery. If bindings are lost (switch reset, `clear` command), `data-glean recovery dhcp` in the device-tracking policy restores them from the DHCP server, which must support DHCPv6 leasequery (RFC 5007).

**Destination guard** (`ipv6 destination-guard policy`, `enforcement {always | stressed}`) makes the switch resolve only destinations already in the binding table, which stops scans from filling the neighbor cache. Cisco recommends it on every Layer 2 VLAN that has an SVI.

<!-- section: fhs-troubleshooting | objectives: 3.4.1 -->
## Reading FHS symptoms

| Symptom | Likely cause |
| --- | --- |
| Hosts lose their default gateway after RA guard is deployed | No RA guard policy with `device-role router` on the router port, or a router-port check (M/O flag, hop limit, preference, prefix list) that the real RA fails |
| New hosts take a long time to find the router | Router Solicitations are forwarded only to router-facing RA guard ports; none is configured |
| Clients receive no DHCPv6 address after DHCPv6 guard | Uplink to the server or relay left in the default client role, or the server address not permitted by `match server access-list` |
| RAs and DHCPv6 replies dropped although the uplink is configured as trusted | A legacy `ipv6 snooping policy` at `security-level guard` blocks them: add RA guard and DHCPv6 guard policies with the router and server roles |
| One host's traffic is dropped, others work | Source guard without a binding for that host (SLAAC host on a DHCP-only gleaning policy, entry deleted, address-count limit reached) |
| All traffic on a port dropped after source guard | No NDP or DHCP gleaning on the port |
| Policy rejected on a port | The port is an EtherChannel member: attach the policy to the port channel |

<!-- section: key-points -->
## Key points

- FHS runs on the access switch; policies are attached to ports, EtherChannels or VLANs, never to EtherChannel member ports.
- SISF device tracking builds the binding table from NDP, ARP, DHCPv4 and DHCPv6; IPv6 snooping and ND inspection are deprecated (ND inspection since 17.1.1).
- Binding states: REACHABLE 5 minutes, STALE and DOWN 24 hours by default; DHCP entries follow the lease.
- Security levels: `glean` learns only, `guard` (default) verifies and drops, `inspect` not recommended; `device-role switch` plus `trusted-port` on inter-switch links.
- A legacy IPv6 snooping policy at `guard` also blocks RAs and DHCPv6 server messages: allow them with RA guard and DHCPv6 guard policies on the uplink.
- RA guard: default role `host` drops every RA and redirect; `router` role required on router ports, with optional hop-limit, M/O flag, preference and prefix checks; RFC 6105, evasion with extension headers addressed by RFC 7113.
- DHCPv6 guard: default role `client` drops server messages; `server` role with ACL, prefix-list and preference checks.
- Source guard: ingress, interface only, needs NDP or DHCP gleaning, drops sources without a binding; prefix guard uses `validate prefix`; destination guard limits address resolution to known hosts.
