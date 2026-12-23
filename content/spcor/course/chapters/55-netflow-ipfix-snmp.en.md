A link between a PE and a P router is 90% full every evening. SNMP shows it: the byte counter of the interface climbs fast. But the counter doesn't say **which** traffic fills the link. NetFlow does: a customer sends large files to one address. This chapter configures both tools, on IOS XR and on IOS XE.

<!-- section: two-questions | objectives: 5.8.1, 5.10.1 -->
## Two tools, two questions

| | SNMP | NetFlow and IPFIX |
| --- | --- | --- |
| Question | How is the device? How full is the link? | Who talks to whom, with which protocol and how much? |
| Data | Counters and states, by object | Records, by flow |
| Direction | The manager asks; the router can also send notifications | The router exports to a collector |
| UDP port | 161 for requests, 162 for notifications | The one chosen in the configuration |

Chapter 18 uses flow records to trace an attack. For values sent every few seconds, see telemetry in chapter 54.

<!-- section: flows | objectives: 5.8.1 -->
## From packets to flow records

A **flow** is a group of packets that share the same values in chosen fields, called **key fields**: typically source and destination addresses, ports, protocol, type of service and input interface. The router follows four steps:

1. It reads the key fields of a packet and looks for the flow in its **cache**.
2. If the flow exists, it increases the packet and byte counters. Otherwise, it creates an entry.
3. When the entry expires, it becomes a **flow record**.
4. The router groups the records and **exports** them to the collector.

| An entry expires because | Example |
| --- | --- |
| Nothing arrived during the **inactive** timeout | The transfer is finished |
| The flow has lasted longer than the **active** timeout | A backup that takes hours |
| The cache is full | A scan that creates thousands of flows |

The active timeout matters for graphs. With 1,800 seconds, a long transfer is reported every 30 minutes, in large blocks. With 60 seconds, the curve is smooth, and the collector receives more records.

**Version 9 and IPFIX** both use **templates**: the router first sends a description of the fields, then records that contain only the values. A collector that hasn't received the template can't decode the records.

| | NetFlow version 9 | IPFIX |
| --- | --- | --- |
| Origin | Cisco, published in RFC 3954 | IETF standard, RFC 7011 |
| Version number in the packet | 9 | **10** |
| Format | Templates | Templates, inspired by version 9 |

The IPFIX sequence number counts the data records, so the collector can see how many were lost.

> **Exam trap.** Over UDP, templates must be repeated, because a lost packet isn't sent again. A collector that has just restarted receives data, but shows nothing until the next template.

<!-- section: sampling | objectives: 5.8.1 -->
## Sampling

At high speed, a core router uses a **sampler**: it studies one packet out of N, chosen at random.

With 1 out of 1,000, the collector receives a flow of 4,200 packets and 6,300,000 bytes. The estimate is 4,200 × 1,000 = 4,200,000 packets, and 6,300,000 × 1,000 = 6.3 GB. The collector must know the rate, so the router can export it in an options template.

- Large flows are well estimated. A short flow of three packets is probably never seen.
- A lower N gives more detail, and more work for the router and the collector.

> **Exam trap.** If the flow volume is about 1,000 times smaller than the SNMP counter of the same link, the export works. The collector doesn't apply the sampling rate.

<!-- section: netflow-xr | objectives: 5.8.1 -->
## NetFlow on IOS XR: three maps

```text
flow exporter-map EXP
 version ipfix
  template data timeout 600
  options sampler-table
 !
 transport udp 9995
 source Loopback0
 destination 10.0.99.20
!
flow monitor-map MON
 record ipv4
 exporter EXP
 cache timeout active 60
 cache timeout inactive 15
!
sampler-map SAMP
 random 1 out-of 1000
!
interface GigabitEthernet0/0/0/1
 flow ipv4 monitor MON sampler SAMP ingress
!
```

| Map | Decides |
| --- | --- |
| **Exporter map** | Where and how: destination, UDP port, source, version (`version v9` or `version ipfix`) |
| **Monitor map** | What: type of record, exporter, cache size and timeouts |
| **Sampler map** | How many packets: 1 out of N |

The interface joins them, for one protocol and one direction. For IPv6 traffic, add a monitor map with `record ipv6` and the line `flow ipv6 monitor`. Inside an MPLS core, use `record mpls`, which can also read the IPv4 or IPv6 fields under the labels.

Three rules explain many faults:

- The **source interface is mandatory**, and it needs an IP address. Without it, the exporter is inactive.
- A monitor map without an exporter fills its cache, but sends nothing.
- Without the final `commit`, none of this is active.

The version of an exporter map can't change while the map is applied to an interface. The BGP fields, such as the AS numbers, stay at 0 without `bgp attribute-download` under BGP.

<!-- section: netflow-xr-verify | objectives: 5.8.1 -->
## Verify on IOS XR

Follow the data: cache, export, collector.

```text
RP/0/RP0/CPU0:PE1#show flow monitor MON cache location 0/0/CPU0
Cache summary for Flow Monitor MON:
Cache size:                          65535
Current entries:                       412
Flows added:                         98230
Flows not added:                         0
Ager Polls:                          51877
  - Active timeout                   21044
  - Inactive timeout                 76774
  - TCP FIN flag                         0
  - Emergency aged                       0
  - Counter wrap aged                    0
  - Total                            97818
Flows exported                       97818
```

The figures agree: 98,230 flows added, minus 97,818 that expired, leaves 412 current entries. Every expired flow was exported.

| Observation | Conclusion |
| --- | --- |
| `Flows added` stays at 0 | Interface, direction, protocol or location is wrong |
| `Flows added` grows, `Flows exported` stays at 0 | No exporter in the monitor map |
| `Flows not added` or `Emergency aged` grows | The cache is too small, or the timeouts too long |
| The export counters grow, the collector shows nothing | Path, firewall, UDP port, or unknown source address |

`show flow exporter-map EXP` shows the configured destination, port and source. `show flow exporter EXP location 0/0/CPU0` shows the export statistics, and `Status: Disabled` if the source is missing. `clear flow monitor MON cache force-export location 0/0/CPU0` exports the entries, then empties the cache. The cache lives in the line card, so the **location** must be the card of the interface.

<!-- section: netflow-xe | objectives: 5.8.1 -->
## Flexible NetFlow on IOS XE

The idea is the same, with other names. You can also build your own **flow record**: `match` chooses the key fields, `collect` adds information.

```text
flow record REC
 match ipv4 source address
 match ipv4 destination address
 match interface input
 collect counter bytes long
 collect counter packets long
!
flow exporter EXP
 destination 10.0.99.20
 source Loopback0
 transport udp 9995
 export-protocol ipfix
!
flow monitor MON
 record REC
 exporter EXP
 cache timeout active 60
!
interface GigabitEthernet0/0/1
 ip flow monitor MON input
```

With this record, two connections between the same two hosts are **one** flow, because the ports aren't key fields. A `match` on a port, such as `match transport destination-port`, separates them.

| | IOS XR | IOS XE |
| --- | --- | --- |
| Exporter | `flow exporter-map` | `flow exporter` |
| Monitor | `flow monitor-map` | `flow monitor` |
| Fields | `record ipv4`, `record mpls`… | `flow record`, or a predefined record |
| Version | `version ipfix` | `export-protocol ipfix`; version 9 by default |
| Interface | `flow ipv4 monitor MON sampler SAMP ingress` | `ip flow monitor MON input` |
| Cache | `show flow monitor MON cache location …` | `show flow monitor MON cache` |

<!-- section: snmpv3-model | objectives: 5.10.1 -->
## SNMP: versions, levels, views

An SNMP **manager** reads objects in the **agent** of the router. The objects are organized in a MIB, and each one has an identifier (OID).

| Level | Version | Identity | Encryption |
| --- | --- | --- | --- |
| noAuthNoPriv | v2c | Community, sent in clear text | No |
| noAuthNoPriv | v3 | User name only | No |
| authNoPriv | v3 | User with a hash (HMAC) | No |
| **authPriv** | v3 | User with a hash (HMAC) | Yes |

SNMPv3 separates three objects: the **view** limits the OIDs, the **group** gives a level and views, the **user** belongs to a group and holds the secrets. Use authPriv for new configurations.

The user's keys depend on the router's **engine ID**, which must be unique. The manager first learns this ID and the router's time, because the router refuses an authenticated message if the times differ by more than 150 seconds.

The router can also speak first. A **trap** is sent once, without an answer. An **inform** is acknowledged by the manager, and sent again if the answer doesn't come: it is more reliable, and uses more memory.

<!-- section: snmp-config | objectives: 5.10.1 -->
## SNMPv3 on IOS XR and IOS XE

Words in capitals replace the secrets. On IOS XR, `encrypted` announces a secret already in its encrypted form:

```text
snmp-server view NOC-VIEW 1.3.6.1.2.1 included
snmp-server group NOC v3 priv read NOC-VIEW NMS-ONLY
snmp-server user nms1 NOC v3 auth sha encrypted AUTH-SECRET priv aes 128 encrypted PRIV-SECRET
snmp-server host 10.0.99.10 traps version 3 priv nms1 udp-port 162
snmp-server traps snmp linkdown
snmp-server traps snmp linkup
!
ipv4 access-list NMS-ONLY
 10 permit ipv4 host 10.0.99.10 any
!
```

IOS XE:

```text
snmp-server view NOC-VIEW 1.3.6.1.2.1 included
snmp-server group NOC v3 priv read NOC-VIEW access 20
snmp-server user nms1 NOC v3 auth sha AUTH-SECRET priv aes 128 PRIV-SECRET
snmp-server host 10.0.99.10 version 3 priv nms1
snmp-server enable traps snmp linkdown linkup
access-list 20 permit host 10.0.99.10
```

- The **level of the group is a minimum**: a user without encryption can't use a `priv` group.
- On IOS XE, a group without a write view can only read, and the access list must be a standard one. For IOS XR, Cisco's pages disagree on the default write view: check `show snmp group`.
- Notifications need **two** parts: the destination (`snmp-server host`) and the types, with `snmp-server traps` on IOS XR and `snmp-server enable traps` on IOS XE.
- If you change the engine ID, create the users again.
- On IOS XR, these link notifications concern the main interfaces by default, not the subinterfaces.

If an old system still requires SNMPv2c, keep it read-only and filtered: `snmp-server community NAME RO NMS-ONLY` on IOS XR, `snmp-server community NAME RO 20` on IOS XE.

> **Exam trap.** On IOS XE, a user with authentication doesn't appear in `show running-config`. Use `show snmp user`.

<!-- section: snmp-verify | objectives: 5.10.1 -->
## Verify and repair SNMP

| Question | IOS XR | IOS XE |
| --- | --- | --- |
| Does the user exist? | `show snmp users` | `show snmp user` |
| Level and views of the group? | `show snmp group` | `show snmp group` |
| Where do notifications go? | `show snmp host` | `show snmp host` |
| Do requests arrive? | `show snmp` | `show snmp` |

| Symptom | Look at |
| --- | --- |
| No answer, and the packet counter of `show snmp` doesn't move | Path, firewall, UDP port 161 |
| Requests arrive, SNMPv3 fails | User name, level, algorithms, secrets |
| Some objects answer, others don't | The view of the group |
| Polling works, no notification arrives | `snmp-server host`, the types enabled, UDP port 162 |

On fast links, poll the **64-bit counters** (`ifHCInOctets`). A 32-bit byte counter holds 4,294,967,296 values. At 10 Gbps, or 1,250,000,000 bytes per second, it returns to zero in about 3.4 seconds, long before the next poll. Above 4.29 Gbps, read the speed in `ifHighSpeed`.

On IOS XR, `snmp-server ifindex persist` keeps the index of each interface over a restart. Without it, the graphs of two interfaces can be exchanged.

<!-- section: key-points -->
## Key points

- SNMP says how full the link is; flow records say who fills it.
- A record leaves the cache after the inactive timeout, the active timeout, or when the cache is full.
- Version 9 and IPFIX use templates; IPFIX is the standard and carries version number 10.
- With sampling 1 out of N, multiply the values by N.
- IOS XR: exporter map, monitor map, sampler map, then the interface; the source interface is mandatory.
- IOS XE: flow record (`match`, `collect`), exporter, monitor, then the interface.
- SNMPv3 authPriv authenticates and encrypts; the group's level is a minimum for its users.
- A trap is sent once, an inform is acknowledged.
