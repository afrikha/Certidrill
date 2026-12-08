Two questions come up in every traffic investigation: who talks to whom, and what exactly is inside the packets. Flexible NetFlow answers the first with flow records exported to a collector; SPAN, RSPAN and ERSPAN answer the second by copying the packets themselves to an analyzer. The ENCOR blueprint asks you to configure and verify both on IOS XE. The examples use a Catalyst 9300 called SW1, a collector at 192.0.2.10 and an analyzer on a remote switch, SW2.

<!-- section: fnf-components | objectives: 4.2.1 -->
## NetFlow and Flexible NetFlow building blocks

A **flow** is a set of packets that share the same values in a chosen list of fields. Original NetFlow used a fixed set of fields. **Flexible NetFlow (FNF)** lets you choose them, and builds the configuration from separate, reusable objects:

| Object | Command | Role |
| --- | --- | --- |
| Flow record | `flow record NAME` | Key fields (`match`) that define a flow, and non-key fields (`collect`) that are recorded for it |
| Flow exporter | `flow exporter NAME` | Where and how the cache entries are sent: destination, source, UDP port, export format |
| Flow monitor | `flow monitor NAME` | Ties one record to one or more exporters and holds the cache with its timeouts |
| Flow sampler | `sampler NAME` | Optional: analyses only some packets to reduce the load |

Key fields and non-key fields behave differently:

- A packet with a new combination of key-field values creates a **new flow** in the cache. A record needs at least one `match` statement.
- A change in a non-key field does **not** create a new flow. In most cases the non-key values come from the first packet of the flow, while counters (`collect counter bytes long`, `collect counter packets long`) accumulate on every packet.

The cache ages entries out and exports them. With the default cache type, **normal**, an entry leaves the cache when its **active timeout** (default 1800 seconds) expires for a long-lived flow, or its **inactive timeout** (default 15 seconds) expires because no packet arrived. Change them in the monitor with `cache timeout active` and `cache timeout inactive`.

Export formats on the Catalyst 9300:

| Format | Notes |
| --- | --- |
| NetFlow Version 9 | Default when no export protocol is configured; template-based, so the collector learns the record layout from templates |
| IPFIX (Version 10) | `export-protocol ipfix`; the IETF standard derived from Version 9; Cisco's example uses UDP 4739 |
| Version 5 | Supported for Flexible NetFlow from IOS XE 17.12.1; fixed format |

> **Exam trap.** Changing a non-key field value does not start a new flow; only key fields define flows. If the exam asks how to count traffic per DSCP value, DSCP must be a `match` field, not a `collect` field.

<!-- section: fnf-config | objectives: 4.2.1 -->
## Configuring Flexible NetFlow

The order is record, exporter, monitor, optional sampler, then the interface. Flexible NetFlow needs CEF on the device and on the interfaces.

```text
SW1(config)# flow record REC-IPV4
SW1(config-flow-record)# match ipv4 source address
SW1(config-flow-record)# match ipv4 destination address
SW1(config-flow-record)# match ipv4 protocol
SW1(config-flow-record)# match transport source-port
SW1(config-flow-record)# match transport destination-port
SW1(config-flow-record)# collect counter bytes long
SW1(config-flow-record)# collect counter packets long
SW1(config-flow-record)# collect timestamp absolute first
SW1(config-flow-record)# collect timestamp absolute last
SW1(config-flow-record)# exit
SW1(config)# flow exporter EXP-COLLECTOR
SW1(config-flow-exporter)# destination 192.0.2.10
SW1(config-flow-exporter)# source Loopback0
SW1(config-flow-exporter)# transport udp 2055
SW1(config-flow-exporter)# export-protocol ipfix
SW1(config-flow-exporter)# exit
SW1(config)# flow monitor MON-IPV4
SW1(config-flow-monitor)# record REC-IPV4
SW1(config-flow-monitor)# exporter EXP-COLLECTOR
SW1(config-flow-monitor)# cache timeout active 60
SW1(config-flow-monitor)# exit
SW1(config)# interface GigabitEthernet1/0/1
SW1(config-if)# ip flow monitor MON-IPV4 input
```

Points to remember:

- An exporter has **one** destination. To feed two collectors, create two exporters and reference both in the monitor. A collector in a VRF is written `destination 192.0.2.10 vrf NAME`. Exporter defaults: DSCP 0, TTL 255.
- A change to an exporter applies at once to every monitor that uses it.
- `ip flow monitor` takes a direction, `input` or `output`; apply the command twice for both directions.
- To sample, define `sampler SMP-10` with `mode random 1 out-of 10`, then apply `ip flow monitor MON-IPV4 sampler SMP-10 input`.
- To change the record of a monitor that is in use, first remove the monitor from every interface (`no ip flow monitor ...`).
- Catalyst 9000 restrictions: no FNF on a Layer 2 port-channel interface (configure it on the member ports); on a Layer 3 port-channel, configure it on the port-channel or on the members, not both. Predefined records are not supported for regular FNF on these switches.

<!-- section: fnf-verify | objectives: 4.2.1 -->
## Verifying Flexible NetFlow

| Command | Shows |
| --- | --- |
| `show flow record REC-IPV4` | Key and non-key fields of the record |
| `show flow exporter EXP-COLLECTOR` | Destination, source, transport, export protocol |
| `show flow exporter statistics` | Packets successfully sent to each collector, per client monitor |
| `show flow monitor MON-IPV4 cache` | Cache counters and the current flows (`format table`, `record` or `csv`) |
| `show flow monitor MON-IPV4 statistics` | Cache usage summary |
| `show flow interface` | Monitors applied to each interface and their direction |
| `show sampler` | Sampler mode and rate |

```text
SW1# show flow monitor MON-IPV4 cache
Cache type: Normal (Platform cache)
Cache size: 200000
Current entries: 12
High Watermark: 25
Flows added: 2140
Flows aged: 2128
- Active timeout ( 60 secs) 150
- Inactive timeout ( 15 secs) 1978
IPV4 SOURCE ADDRESS: 198.51.100.20
IPV4 DESTINATION ADDRESS: 192.0.2.80
TRNS SOURCE PORT: 51514
TRNS DESTINATION PORT: 443
IP PROTOCOL: 6
counter bytes long: 18240
counter packets long: 32
timestamp abs first: 10:14:02.311
timestamp abs last: 10:14:09.876
```

"Flows added" and "Flows aged" prove that the monitor sees traffic; the two timeout lines show how many entries each timeout aged out. If the cache fills but the collector receives nothing, check the exporter:

```text
SW1# show flow exporter statistics
Flow Exporter EXP-COLLECTOR:
Packet send statistics:
Successfully sent: 0 (0 bytes)
Client send statistics:
Client: Flow Monitor MON-IPV4
Records added: 0
Bytes added: 0
```

Zero packets sent with a populated cache points to the export path: no route to the collector (in the right VRF), a wrong source interface, an ACL or firewall that drops the UDP port, or a port mismatch with the collector.

> **Exam tip.** Troubleshoot in two halves. An empty cache is a monitor, record or interface problem; a full cache with nothing received at the collector is an exporter or reachability problem.

<!-- section: span-local | objectives: 4.3.1 -->
## Local SPAN

**SPAN** (Switched Port Analyzer) copies traffic from **source** ports or VLANs to a **destination** port on the same switch, where an analyzer captures it. The original traffic is not affected.

```text
SW1(config)# no monitor session 1
SW1(config)# monitor session 1 source interface GigabitEthernet1/0/1 both
SW1(config)# monitor session 1 destination interface GigabitEthernet1/0/24 encapsulation replicate
```

| Setting | Default or rule |
| --- | --- |
| Direction | `both` (received and sent); `rx` or `tx` to limit it |
| Destination encapsulation | Native form, untagged; `encapsulation replicate` keeps the original tagging and also copies BPDUs |
| Ingress forwarding on the destination | Disabled |
| Trunk source | All VLANs monitored; `monitor session 1 filter vlan 1 - 5 , 9` limits them |
| Sessions on a Catalyst 9300 | 66 in total, at most 8 source sessions (local SPAN, RSPAN or ERSPAN) |

Rules for sources and destinations:

- A session monitors ports **or** VLANs, never both, and VLAN filtering cannot be combined with source VLANs.
- Received copies are taken before any modification, and before ingress ACLs or policing drop the packet; transmitted copies are taken after modification.
- Routed traffic entering a source VLAN is not monitored.
- A destination port belongs to one session only, cannot be a source, takes no part in STP, CDP, VTP, DTP or PAgP, learns no addresses and leaves its EtherChannel. Its previous configuration returns when it stops being a SPAN destination.
- Flow-based SPAN (FSPAN) copies only the traffic that matches an ACL: `monitor session 1 filter ip access-group ACL`.

> **Exam trap.** Entering new `monitor session` commands adds to the existing session; it does not replace old sources. Start with `no monitor session 1` (or `all`) when you reconfigure, then check with `show monitor session 1`.

<!-- section: rspan | objectives: 4.3.1 -->
## RSPAN

**RSPAN** (Remote SPAN) carries the copies across the Layer 2 network in a dedicated **RSPAN VLAN** to an analyzer on another switch. Each switch on the path must know the VLAN as an RSPAN VLAN.

```text
SW1(config)# vlan 901
SW1(config-vlan)# remote-span
SW1(config-vlan)# exit
SW1(config)# monitor session 1 source interface GigabitEthernet1/0/1 both
SW1(config)# monitor session 1 destination remote vlan 901

SW2(config)# vlan 901
SW2(config-vlan)# remote-span
SW2(config-vlan)# exit
SW2(config)# monitor session 1 source remote vlan 901
SW2(config)# monitor session 1 destination interface GigabitEthernet2/0/1
```

RSPAN VLAN behaviour:

- It is carried on trunk ports only, flooded on the trunks that allow it, and no MAC address learning takes place in it. With VTP pruning, RSPAN VLANs below 1005 are pruned from trunks that do not need them.
- BPDUs and Layer 2 protocol frames of the source are not copied, and the original VLAN ID of the copied frames is lost.
- VTP propagates RSPAN VLANs in the range 1 to 1005; extended-range RSPAN VLANs must be configured on each switch.
- Do not use the RSPAN VLAN as a native VLAN or for any user traffic.
- A session cannot mix local SPAN and RSPAN, and one switch cannot run both the source and the destination session of the same RSPAN VLAN.

<!-- section: erspan | objectives: 4.3.1 -->
## ERSPAN

**ERSPAN** (Encapsulated Remote SPAN) encapsulates the copies in **GRE** and routes them over a Layer 3 network, so the analyzer can be anywhere IP reaches. The Catalyst 9300 encapsulates and decapsulates in hardware, without CPU impact, for packets up to 9180 bytes.

On the source switch:

```text
SW1(config)# monitor session 2 type erspan-source
SW1(config-mon-erspan-src)# source interface GigabitEthernet1/0/1 rx
SW1(config-mon-erspan-src)# destination
SW1(config-mon-erspan-src-dst)# erspan-id 100
SW1(config-mon-erspan-src-dst)# ip address 10.1.0.2
SW1(config-mon-erspan-src-dst)# origin ip address 10.10.0.1
SW1(config-mon-erspan-src-dst)# exit
SW1(config-mon-erspan-src)# no shutdown
```

On the termination switch, where the analyzer is connected:

```text
SW2(config)# monitor session 2 type erspan-destination
SW2(config-mon-erspan-dst)# destination interface GigabitEthernet1/0/1
SW2(config-mon-erspan-dst)# source
SW2(config-mon-erspan-dst-src)# erspan-id 100
SW2(config-mon-erspan-dst-src)# ip address 10.1.0.2
SW2(config-mon-erspan-dst-src)# exit
SW2(config-mon-erspan-dst)# no shutdown
```

- `origin ip address` is the GRE source and `ip address` the GRE destination. On the termination switch, `ip address` must be an address of a local interface or loopback and match the destination configured on the source switch; the `erspan-id` values must match too.
- Optional GRE attributes on the source: `ip ttl`, `ip dscp`, `vrf`, and `mtu` for truncation (176 to 9000 bytes, default 9000).
- The header is Type II by default; `header-type 3` selects Type III, which adds a timestamp.
- The session ID and type cannot be changed once configured; remove the session and recreate it.
- Disabling `ip routing` stops ERSPAN traffic. A restored backup configuration brings ERSPAN sessions up disabled, so they must be enabled by hand.
- ERSPAN source sessions count toward the limit of 8 source sessions.

| Need | Tool |
| --- | --- |
| Analyzer on the same switch | Local SPAN |
| Analyzer on another switch in the same Layer 2 domain | RSPAN with a dedicated RSPAN VLAN |
| Analyzer across a routed network or WAN | ERSPAN (GRE) |
| Statistics on who talks to whom, kept for weeks | Flexible NetFlow |

> **Exam trap.** RSPAN needs Layer 2 adjacency (a VLAN trunked end to end); ERSPAN needs only IP reachability. Both copy packets; neither produces flow statistics.

<!-- section: key-points -->
## Key points

- FNF objects: record (`match` key fields, `collect` non-key fields), exporter, monitor, optional sampler; apply with `ip flow monitor NAME input` or `output`.
- Only key fields create new flows; non-key values usually come from the first packet.
- Normal cache defaults: active timeout 1800 seconds, inactive timeout 15 seconds.
- Default export format is Version 9; IPFIX with `export-protocol ipfix`; one destination per exporter, several exporters per monitor.
- Verify with `show flow monitor NAME cache` (flows added and aged) and `show flow exporter statistics` (packets sent).
- SPAN defaults: both directions, untagged copies, ingress forwarding disabled; ports or VLANs per session, not both; 8 source sessions out of 66.
- A SPAN destination port runs no STP, CDP, VTP, DTP or PAgP and serves one session.
- RSPAN: `remote-span` VLAN on every switch, trunks only, no MAC learning, original VLAN ID lost.
- ERSPAN: GRE, `type erspan-source` and `type erspan-destination`, matching `erspan-id` and addresses, Type II header by default, MTU truncation 176 to 9000 bytes.
