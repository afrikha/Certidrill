Topic 4.6 asks you to troubleshoot NetFlow in three forms: Version 9, Flexible NetFlow and IPFIX. On IOS XE routers the three are one feature seen from two sides: **Flexible NetFlow** (FNF) builds the flow cache on the router, and **Version 9** or **IPFIX** is the format in which the cache is exported to a collector. Troubleshooting therefore splits in two: either the router does not see the flows, or the collector does not receive or cannot decode them. ENARSI items show `flow` configuration blocks and `show flow` output and ask why the collector is empty, why one direction is missing or why records arrive late. Topology for the chapter: R1 is a branch router (LAN Gi0/0/1, WAN Gi0/0/0, Loopback0 10.255.0.1); the collector is 192.0.2.10, listening on UDP 9996, reachable through the management VRF MGMT.

<!-- section: flows-and-components | objectives: 4.6.1 -->
## Flows, key fields and the Flexible NetFlow components

A **flow** is a set of packets that share the same values in a chosen list of fields. Original NetFlow used a fixed list; Flexible NetFlow lets you choose it and splits the configuration into reusable objects.

| Component | Command | Role |
| --- | --- | --- |
| Flow record | `flow record NAME` | **Key fields** (`match`): a new combination of values creates a new flow. **Non-key fields** (`collect`): data recorded for the flow, such as byte and packet counters |
| Flow exporter | `flow exporter NAME` | One destination, source interface, transport port, export format, template timeout |
| Flow monitor | `flow monitor NAME` | Links one record to its exporters and holds the cache and its timeouts |
| Sampler (optional) | `sampler NAME` | Analyzes only some packets: accuracy traded for router performance |

In most cases the values of non-key fields come from the first packet of the flow only, while counters accumulate on every packet. A change in a non-key field never creates a new flow.

The cache ages entries out and exports them. With the default cache type, **normal**, an entry is exported when its **inactive timeout** (default 15 seconds) expires because no packet arrived, or when its **active timeout** (default 1800 seconds) expires for a flow that is still running. Both are set in the monitor with `cache timeout inactive` and `cache timeout active`.

Predefined records reproduce original NetFlow: `record netflow ipv4 original-input` (the same fields as "netflow-original") and `record netflow ipv4 original-output`, which emulates the original Egress NetFlow Accounting feature; IPv6 variants exist.

Original NetFlow compared with Flexible NetFlow exporters:

| Original NetFlow | Flexible NetFlow |
| --- | --- |
| At most two export destinations per cache | Up to ten exporters per monitor, one destination each |
| Fixed key fields | Key and non-key fields chosen per record |

> **Exam trap.** To count traffic per DSCP or per application port, that field must be a `match` (key) field. As a `collect` field, it only records the value seen in the first packet of a flow that is defined by the other keys.

<!-- section: export-formats | objectives: 4.6.1 -->
## Export formats: Version 9 and IPFIX

Both formats are **template-based**: the exporter first sends a template that lists the fields and their lengths, then data records that follow it. The collector cannot decode data records until it has the matching template.

| Point | NetFlow Version 9 | IPFIX |
| --- | --- | --- |
| Standard | RFC 3954, Informational (Cisco) | RFC 7011, Internet Standard (STD 77), derived from Version 9 |
| Version field in the header | 9 | 10 (0x000a) |
| Template identifiers | Template FlowSet ID 0, Options Template FlowSet ID 1, data FlowSets above 255 | Template Set ID 2, Options Template Set ID 3, data sets 256 and above |
| Transport | Usually UDP; SCTP possible; no default port in the RFC | SCTP mandatory to implement, UDP and TCP optional; collector port 4739 (4740 for TLS or DTLS) |
| IOS XE keyword | `export-protocol netflow-v9`, the default | `export-protocol ipfix`; extracted NBAR fields are exported only over IPFIX |

Version 5, a fixed format, is still in IOS XE (`export-protocol netflow-v5`), but only for monitors that use the predefined original records, and it is no longer in the ENARSI topics.

Over UDP, nothing guarantees that the collector holds the current template: it may have restarted or lost a packet. The exporter therefore resends templates periodically; `template data timeout` (1 to 86400 seconds) sets the interval on IOS XE. RFC 7011 adds that a collector may expire a template that is not refreshed, and that until the template arrives the data records cannot be decoded.

Exporter subcommands:

| Command | Meaning |
| --- | --- |
| `destination 192.0.2.10 vrf MGMT` | Collector address, and the VRF in which it is reached; one destination per exporter |
| `source Loopback0` | Interface whose address is the source of export packets |
| `transport udp 9996` | Collector port; it must match the collector |
| `export-protocol ipfix` | Export format; `netflow-v9` if omitted |
| `template data timeout 60` | Template resend interval |
| `dscp` and `ttl` | Marking (0 to 63, default 0) and TTL (1 to 255) of export packets |
| `output-features` | Sends export packets through output features such as QoS and encryption; needed to export over an IPsec VPN from the router that terminates it |

> **Exam trap.** A collector that receives packets but shows no flows, or flows with unknown fields, is a template problem (not yet received, expired, or the collector expects another format), not a routing problem. Packets that never reach the collector are a routing or filtering problem.

<!-- section: fnf-configuration | objectives: 4.6.1 -->
## Configuring Flexible NetFlow on a router

The order is record, exporter, monitor, then interfaces. FNF needs IPv4 routing and CEF (or distributed CEF) on the router and on the monitored interfaces; for IPv6, IPv6 routing and IPv6 CEF. It does not run on Layer 2 interfaces.

```text
R1(config)# flow record REC-BRANCH
R1(config-flow-record)# match ipv4 tos
R1(config-flow-record)# match ipv4 protocol
R1(config-flow-record)# match ipv4 source address
R1(config-flow-record)# match ipv4 destination address
R1(config-flow-record)# match transport source-port
R1(config-flow-record)# match transport destination-port
R1(config-flow-record)# collect counter bytes long
R1(config-flow-record)# collect counter packets long
R1(config-flow-record)# exit
R1(config)# flow exporter EXP-COLLECTOR
R1(config-flow-exporter)# destination 192.0.2.10 vrf MGMT
R1(config-flow-exporter)# source Loopback0
R1(config-flow-exporter)# transport udp 9996
R1(config-flow-exporter)# export-protocol ipfix
R1(config-flow-exporter)# template data timeout 60
R1(config-flow-exporter)# exit
R1(config)# flow monitor MON-BRANCH
R1(config-flow-monitor)# record REC-BRANCH
R1(config-flow-monitor)# exporter EXP-COLLECTOR
R1(config-flow-monitor)# cache timeout active 60
R1(config-flow-monitor)# exit
R1(config)# interface GigabitEthernet0/0/1
R1(config-if)# ip flow monitor MON-BRANCH input
R1(config-if)# ip flow monitor MON-BRANCH output
```

Rules that appear in troubleshooting items:

- The monitor becomes active only once it is applied to at least one interface; `show flow monitor` then reports the cache status "allocated".
- The direction matters: `input` sees packets that enter the interface, `output` those that leave it. Both lines are needed for both directions. IPv6 traffic needs `ipv6 flow monitor` with a monitor whose record matches IPv6 fields.
- To change the record of a monitor, first remove the monitor from every interface.
- Sampling: `sampler SMP-100` with `mode random 1 out-of 100`, applied as `ip flow monitor MON-BRANCH sampler SMP-100 input`. A monitor already running in full mode on an interface cannot be re-enabled with a sampler, and the reverse: remove it with `no ip flow monitor ...` first. Sampled counters represent only the sampled packets.
- A second collector needs a second exporter listed in the same monitor.

<!-- section: fnf-troubleshooting | objectives: 4.6.1 -->
## Troubleshooting NetFlow export

Work from the router toward the collector:

| Step | Command | What it proves |
| --- | --- | --- |
| 1 | `show flow interface GigabitEthernet0/0/1` | Which monitor is applied, in which direction, for IPv4 or IPv6 |
| 2 | `show flow monitor MON-BRANCH` | Record and exporters attached, cache status, timeouts |
| 3 | `show flow monitor MON-BRANCH cache` | Flows added and aged, current entries (`format table`, `record` or `csv`) |
| 4 | `show flow exporter EXP-COLLECTOR` and `show running-config \| section flow exporter` | Destination, VRF, source, port, export protocol |
| 5 | `show flow exporter statistics` | Export packets successfully sent, per client monitor |
| 6 | `show ip route vrf MGMT 192.0.2.10`, `ping vrf MGMT 192.0.2.10 source Loopback0` | Path to the collector from the export source |
| 7 | Embedded packet capture (`monitor capture`) with an ACL on the collector address | Export packets really leave the router |

Branch router R3 uses the same design, but its collector graphs show only traffic sent by the branch users, never their downloads:

```text
R3# show flow interface GigabitEthernet0/0/1
Interface GigabitEthernet0/0/1
  FNF:  monitor:         MON-BRANCH
        direction:       Input
        traffic(ip):     on
```

On the LAN interface, `input` captures only what the users send. Downloads leave Gi0/0/1 toward the users, so the fix is `ip flow monitor MON-BRANCH output` on the same interface (or `input` on the WAN interface).

On R1, the cache fills but the collector receives nothing:

```text
R1# show flow exporter statistics
Flow Exporter EXP-COLLECTOR:
  Packet send statistics:
    Successfully sent: 0 (0 bytes)
  Client send statistics:
    Client: Flow Monitor MON-BRANCH
      Records added: 0
R1# show ip route 192.0.2.10
% Network not in table
```

Nothing is sent, and the global table has no route to the collector. The running configuration shows `destination 192.0.2.10` without `vrf MGMT`: the exporter looks the collector up in the global table, while the collector is reachable only in VRF MGMT. Adding the VRF to the destination fixes the export, and `Successfully sent` starts to increase.

| Symptom | Likely cause |
| --- | --- |
| Monitor applied, cache empty | No traffic in that direction, wrong interface, IPv6 traffic with only `ip flow monitor`, CEF disabled |
| One direction missing | Only `input` or only `output` configured |
| Cache populated, "Successfully sent" stays at 0 | No route to the collector, or a route only in another VRF; source interface without an address or down |
| "Successfully sent" increases, collector empty | ACL or firewall dropping the UDP port, port mismatch, collector not listening |
| Collector receives packets but cannot decode them | Template not received yet or expired (lower `template data timeout`), wrong format expected |
| Long transfers appear up to 30 minutes late | Default active timeout of 1800 seconds; lower `cache timeout active` |
| Byte counts far below interface counters | A sampler is applied |
| Too few flows to tell applications apart | Ports or protocol collected instead of matched |

> **Exam tip.** Split the problem with two commands. An empty cache points to the monitor, the record or the interface; a full cache with zero packets sent points to the exporter's path. When packets are sent but nothing is displayed, look at the collector side: port, filters, templates.

<!-- section: key-points -->
## Key points

- Flexible NetFlow: record (`match` key fields, `collect` non-key fields), exporter, monitor, optional sampler; `ip flow monitor NAME input|output` on the interface.
- Only key fields create flows; non-key values usually come from the first packet.
- Normal cache: inactive timeout 15 s, active timeout 1800 s; tune with `cache timeout`.
- Version 9 (RFC 3954) is the IOS XE default export format; IPFIX (RFC 7011, version 10, port 4739 by default) with `export-protocol ipfix`; both depend on templates resent with `template data timeout`.
- One destination per exporter, up to ten exporters per monitor; `destination ... vrf NAME` for a collector in a VRF.
- FNF needs CEF and does not run on Layer 2 interfaces; change a record only after removing the monitor from all interfaces.
- Troubleshoot in order: `show flow interface`, `show flow monitor ... cache`, `show flow exporter statistics`, routing to the collector, then the collector itself.
