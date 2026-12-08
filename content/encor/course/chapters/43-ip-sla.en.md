A routing protocol knows whether a neighbor answers hellos; it does not know whether the ISP behind that neighbor still delivers traffic, or whether the voice path meets its delay budget. IP SLA (IP Service Level Agreements) fills that gap: the device generates synthetic test traffic, measures the result, and can feed it to Enhanced Object Tracking so that static routes, HSRP priorities or policy routing react to it. The ENCOR blueprint asks you to configure and verify IP SLA. The examples use R1, an edge router with a primary ISP next hop at 203.0.113.1 and a backup next hop at 198.51.100.1.

<!-- section: ip-sla-concepts | objectives: 4.4.1 -->
## IP SLA operations and the responder

An **IP SLA operation** is a numbered test: a type, a target, options and a schedule. The source device sends the probes and stores the results, which can be read with the CLI or polled through SNMP.

Operation types supported on a Catalyst 9300 include:

| Operation | Measures | Responder needed |
| --- | --- | --- |
| `icmp-echo` | Round-trip time and reachability with ICMP echo | No: any IP device answers |
| `path-echo` / `path-jitter` | Hop-by-hop response time or jitter along the path | No |
| `udp-echo` | Round-trip time of UDP packets | Yes, on the target |
| `udp-jitter` | Per-direction jitter, loss and delay, round-trip delay | Yes, on the target |
| `tcp-connect` | Time to open a TCP connection | Only for a port that no real service answers |
| `http`, `ftp`, `dns`, `dhcp` | Application response times | No: the real service answers |

The **IP SLA responder** is a component of a Cisco target device. The source first sends a control message (IP SLA Control Protocol) asking the responder to open a UDP or TCP port for a limited time; the responder answers the probes and then closes the port. The responder also timestamps each probe when it arrives and when it leaves, so the processing time on the target is removed from the result. Only a Cisco device can be a responder.

On the target, `ip sla responder` with the `udp-echo` keyword (UDP echo and UDP jitter operations) or the `tcp-connect` keyword (TCP connect operations), followed by an address and a port, enables the responder for that operation. Cisco's Catalyst 9300 guide writes the syntax with `ipaddress` and `port` keywords before the two values, but its own example gives the address and the port alone, so check the form on the release you use. The address and port must match those configured in the operation on the source.

Two measurement details are frequent exam material:

- One-way delay needs the clocks of source and target to be synchronized, normally with NTP. Without it, one-way jitter and loss are still reported, but one-way delay values are 0.
- Set the source port of a `udp-jitter` operation. Without it, the control packets use a random port, and if that port is 1967, which Cisco lists as reserved, the responder can suffer high CPU.

> **Exam trap.** ICMP echo needs no responder, because every IP host answers ping. UDP jitter does need one, and it only works toward Cisco devices; it cannot measure jitter to a server or a third-party router.

<!-- section: ip-sla-config | objectives: 4.4.1 -->
## Configuring and scheduling an operation

Configuration has two separate steps: define the operation, then schedule it. An operation that is configured but not scheduled sends nothing.

```text
R1(config)# ip sla 10
R1(config-ip-sla)# icmp-echo 203.0.113.1 source-interface GigabitEthernet0/0/0
R1(config-ip-sla-echo)# frequency 10
R1(config-ip-sla-echo)# threshold 200
R1(config-ip-sla-echo)# exit
R1(config)# ip sla schedule 10 start-time now life forever
```

The operation type moves the prompt to its own submode: `(config-ip-sla-echo)#` for ICMP echo, `(config-ip-sla-jitter)#` for UDP jitter. Without `source-ip` or `source-interface`, IP SLA uses the address nearest to the destination.

| Parameter | Default | Meaning |
| --- | --- | --- |
| `frequency` | 60 seconds | How often the operation repeats (1 to 604800 seconds) |
| `timeout` | 5000 ms | How long to wait for a reply before declaring a timeout |
| `threshold` | 5000 ms | Rise-time limit; a result above it gives the return code OverThreshold |
| `life` (schedule) | 3600 seconds | How long the operation runs; `forever` for permanent tests |
| `ageout` (schedule) | 0, never | How long an inactive operation stays in memory |
| `start-time` (schedule) | none: the operation stays pending | `now`, `after hh:mm:ss`, a clock time, or `pending` |
| `udp-jitter` packets | 10 packets per operation | `num-packets` (1 to 6000) |
| `udp-jitter` interval | 20 ms between packets | `interval` (1 to 6000 ms) |

A UDP jitter test toward the responder above:

```text
R1(config)# ip sla 20
R1(config-ip-sla)# udp-jitter 192.0.2.2 5000 source-ip 192.0.2.1 source-port 4000
R1(config-ip-sla-jitter)# frequency 30
R1(config-ip-sla-jitter)# exit
R1(config)# ip sla schedule 20 start-time now life forever
```

The `recurring` keyword of `ip sla schedule` restarts the operation every day at the same time.

> **Exam trap.** A running operation cannot be edited. IOS XE answers "Entry already running and cannot be modified." Remove it with `no ip sla 10`, configure it again, and schedule it again. From IOS XE 17.14.1, `configure replace` can change a scheduled operation.

<!-- section: ip-sla-verify | objectives: 4.4.1 -->
## Verifying IP SLA

| Command | Shows |
| --- | --- |
| `show ip sla configuration [10]` | Every parameter of the operation, defaults included, and the schedule state |
| `show ip sla statistics [10] [details]` | Latest result: return code (for example OK or OverThreshold), latest round-trip time, success and failure counters |
| `show ip sla application` | Operation types supported by the image |
| `show ip sla responder` | Responder state on the target |
| `show ip sla history` | Stored history buckets |

`show ip sla configuration` immediately reveals a forgotten schedule. Here operation 30 was created with only `ip sla 30` and `icmp-echo 203.0.113.1`, then never scheduled:

```text
R1# show ip sla configuration 30
IP SLAs, Infrastructure Engine-II.
Entry number: 30
Owner:
Tag:
Type of operation to perform: echo
Target address: 203.0.113.1
Source address: 0.0.0.0
Request size (ARR data portion): 28
Operation timeout (milliseconds): 5000
Type Of Service parameters: 0x0
Verify data: No
Vrf Name:
Schedule:
    Operation frequency (seconds): 60
    Next Scheduled Start Time: Pending trigger
    Group Scheduled : FALSE
    Randomly Scheduled : FALSE
    Life (seconds): 3600
    Entry Ageout (seconds): never
    Recurring (Starting Everyday): FALSE
    Status of entry (SNMP RowStatus): notInService
Threshold (milliseconds): 5000
```

"Pending trigger" and the SNMP row status "notInService" mean the operation has never been scheduled: no probe has been sent, and anything tracking it sees no result. The frequency, timeout, life, ageout and threshold lines show the defaults, and the source address 0.0.0.0 means that no source was configured.

IP SLA can also send SNMP traps on threshold events such as connection loss, timeout, round-trip time over threshold or excessive jitter, so a monitoring station learns of a violation without polling.

<!-- section: tracking | objectives: 4.4.1 -->
## Object tracking: making routes and HSRP react

**Enhanced Object Tracking** turns an IP SLA result into an up or down object that other features watch. Every operation keeps a return code; the track interprets it in one of two ways:

| Track type | Up when the return code is | Down otherwise |
| --- | --- | --- |
| `track N ip sla 10 state` | OK only | OverThreshold or any other code, such as a timeout |
| `track N ip sla 10 reachability` | OK or OverThreshold | Any other code, such as a timeout |

A reliable default route to the primary ISP, with a floating static route to the backup:

```text
R1(config)# track 1 ip sla 10 reachability
R1(config-track)# delay up 30 down 10
R1(config-track)# exit
R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1 track 1
R1(config)# ip route 0.0.0.0 0.0.0.0 198.51.100.1 250
```

The tracked route is installed only while track 1 is up. When the ICMP probes to 203.0.113.1 time out, the track goes down (after the 10-second down delay), the route is withdrawn, and the floating route with administrative distance 250 takes over. The `delay` values (1 to 180 seconds) damp flapping: the state change is reported only if it lasts that long. Verify with `show track 1`, `show track brief` and `show ip route track table`.

The probe must not depend on the route it controls. Here the target, 203.0.113.1, is the primary ISP's next hop on a directly connected subnet, so the probe can only use the primary link. A probe toward a more distant target must also stay on the primary path; if it followed the default route, it would take the backup path once the route moved, succeed, and bring the primary route back while the primary ISP is still down.

Tracking also drives **HSRP**. On the active router:

```text
R1(config)# interface GigabitEthernet0/0/1
R1(config-if)# standby 1 track 1 decrement 20
```

When track 1 goes down, the HSRP priority drops by 20 (the default decrement is 10), so the peer can become active, provided it is configured to preempt. Choose a decrement larger than the priority difference between the two routers. A track can also watch an interface (`track 2 interface GigabitEthernet0/0/0 line-protocol` or `ip routing`) or combine objects in a tracked list with Boolean, weight or percentage thresholds.

> **Exam tip.** With `state`, an operation that is slower than its threshold brings the track down; with `reachability`, it stays up. Choose `reachability` to test only that the next hop answers, `state` when a performance limit must trigger the failover.

<!-- section: key-points -->
## Key points

- IP SLA generates synthetic traffic from a source device; `icmp-echo` needs no responder, `udp-jitter` and `udp-echo` need a Cisco responder.
- The responder opens ports on request through the control protocol and removes its processing time with timestamps; set an explicit udp-jitter source port (1967 is reserved).
- One-way delay needs NTP; without it one-way delay reads 0.
- Define with `ip sla N` and an operation type, then schedule with `ip sla schedule N start-time now life forever`; unscheduled operations show "Pending trigger".
- Defaults: frequency 60 seconds, timeout and threshold 5000 ms, life 3600 seconds, ageout never; udp-jitter sends 10 packets 20 ms apart.
- A running operation cannot be modified: delete it and recreate it.
- `track N ip sla M state` is up only on OK; `reachability` is also up on OverThreshold; `delay` damps changes.
- `ip route ... track N` installs the route only while the track is up; pair it with a floating static route.
- `standby G track N decrement D` lowers the HSRP priority (default decrement 10); the peer needs preemption to take over.
