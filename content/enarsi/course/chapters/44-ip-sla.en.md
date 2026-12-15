Topic 4.5 asks you to troubleshoot network performance with IP SLA: connectivity, delay, jitter and the tracking objects that make routing react to the results. IP SLA (IP Service Level Agreements) generates synthetic traffic from a source router, measures what comes back and keeps the result; Enhanced Object Tracking turns that result into an up or down state that static routes, policy-based routing or HSRP can follow. ENARSI items show an `ip sla` or `track` configuration with `show` output and ask why the probe fails, why the backup path is used while the primary works, or why a measurement is meaningless. Topology for the chapter: R1 is a branch router with the primary ISP next hop 203.0.113.1 on Gi0/0/0 and the backup next hop 198.51.100.1 on Gi0/0/1; R2 is the headquarters router; their loopbacks are 10.255.0.1 and 10.255.0.2.

<!-- section: operations-responder | objectives: 4.5.1 -->
## Choosing the operation and the responder

An IP SLA **operation** is a numbered test: a type, a target, optional parameters and a schedule. The source sends the probes and stores the results, which the CLI and the CISCO-RTTMON-MIB expose. The type decides what can be measured and whether the target must run the **IP SLA responder**.

| What must be measured | Operation | Responder on the target |
| --- | --- | --- |
| Connectivity and round-trip delay to any IP device | `icmp-echo` | No: any device that answers echo requests |
| End-to-end and hop-by-hop delay: traceroute, then echo to each hop | `path-echo` | No |
| Round-trip time of UDP packets | `udp-echo` | Yes, unless the target already runs the service |
| One-way delay, per-direction jitter and packet loss; voice scores (MOS, ICPIF) when the `codec` option is set | `udp-jitter` | Yes |
| Jitter, latency and packet loss with ICMP Timestamp messages | ICMP jitter | No: any device fully compliant with RFC 792 that answers timestamp requests |
| Time to open a TCP connection | `tcp-connect` | Optional toward a Cisco device; toward another device, use a well-known port such as 80 |
| Application response time | HTTP, DNS, DHCP and FTP operations | No: the real service answers |

The responder runs on the destination Cisco device. The source first sends a message of the **IP SLA Control Protocol**; the responder then opens the requested UDP or TCP port for a limited time, answers the probes and closes the port. Control messages can be authenticated with MD5. The responder also timestamps each probe when it arrives and when it leaves (TS2 and TS3 in Cisco's description). The source subtracts that processing time from the round trip, which a plain ping cannot do, and the same timestamps give one-way delay, jitter and loss per direction.

```text
R2(config)# ip sla responder
```

The command above enables the responder for any source. A permanent port can also be opened with the `udp-echo` or `tcp-connect` keyword followed by `ipaddress` and `port` (and `vrf` where needed); the address and port must then match the operation on the source.

Facts that explain most broken measurements:

- **Only a Cisco device can be a responder**, and only a Cisco device can be the source for one. Toward a server or a third-party router, use operations that rely on a native service (ICMP echo, ICMP jitter, HTTP, DNS).
- **MOS and ICPIF need a codec.** A UDP jitter operation produces voice scores only when it is configured with the `codec` keyword (`g711alaw`, `g711ulaw` or `g729a`) after the destination port.
- **One-way delay needs synchronized clocks** (NTP on source and target, same clock source). Without it, one-way jitter and packet loss are still reported, but one-way delay values are 0.
- **A permanent responder port for a sender** makes the UDP jitter operation report a jitter of zero.
- **Set the `source-port`** of a UDP jitter operation. Without it, UDP can pick port 1967, which is reserved, and the responder can suffer high CPU.
- Two probes with the same source and destination addresses and ports must not run at the same time.
- UDP jitter does not support the IP SLA History feature: `show ip sla history` returns nothing for it; read `show ip sla statistics` instead.

> **Exam trap.** A UDP jitter operation toward a Linux server or a third-party firewall never succeeds, however long you wait: no responder can run there. If the requirement is only reachability or round-trip delay, ICMP echo is the answer. If it is jitter toward that device, use the ICMP jitter operation, which needs no responder: the device must answer ICMP Timestamp requests (RFC 792), Cisco cannot determine the accuracy of the measurements a non-Cisco device provides, and ICMP jitter gives no MOS or ICPIF.

<!-- section: configure-schedule | objectives: 4.5.1 -->
## Configuring, scheduling and alerting

Configuration has two independent steps: define the operation, then schedule it. An operation that is never scheduled sends nothing.

```text
R1(config)# ip sla 10
R1(config-ip-sla)# icmp-echo 203.0.113.1 source-interface GigabitEthernet0/0/0
R1(config-ip-sla-echo)# frequency 10
R1(config-ip-sla-echo)# timeout 2000
R1(config-ip-sla-echo)# threshold 300
R1(config-ip-sla-echo)# exit
R1(config)# ip sla schedule 10 life forever start-time now
R1(config)# ip sla 20
R1(config-ip-sla)# udp-jitter 10.255.0.2 5000 source-ip 10.255.0.1 source-port 4000 num-packets 50 interval 20
R1(config-ip-sla-jitter)# frequency 30
R1(config-ip-sla-jitter)# exit
R1(config)# ip sla schedule 20 life forever start-time now
```

The operation type moves the prompt to its own submode, `(config-ip-sla-echo)#` or `(config-ip-sla-jitter)#`. `timeout` is how long the operation waits for a reply; `threshold` is the upper limit used for statistics, and a result above it returns the code OverThreshold. In an MPLS VPN or VRF-Lite design, the `vrf` subcommand makes the operation run in that VRF.

| Parameter | Default |
| --- | --- |
| `frequency` | 60 seconds (1 to 604800) |
| `timeout` and `threshold` | No default stated in Cisco's text; Cisco's sample `show ip sla configuration` output shows 5000 ms for both |
| `life` in `ip sla schedule` | 3600 seconds; `forever` keeps the operation running |
| `ageout` in `ip sla schedule` | 0: the operation never ages out |
| `start-time` | None: the operation stays pending; `now`, `after hh:mm:ss`, a clock time or `pending` |
| UDP jitter `num-packets` | 10 packets per operation |
| UDP jitter `interval` | Set it explicitly: Cisco's guides give 10 ms in one place and 20 ms in another |

A scheduled operation cannot be edited: IOS XE answers "Entry already running and cannot be modified." Remove it with `no ip sla 10`, configure it again and schedule it again. From IOS XE 17.14.1, `configure replace` can change the parameters of a scheduled operation, which is stopped and restarted, but not its probe type or its socket parameters (source and destination addresses and ports).

**Proactive threshold monitoring** turns measurements into alarms without polling:

```text
R1(config)# ip sla reaction-configuration 20 react jitterAvg threshold-type consecutive 3 threshold-value 30 15 action-type trapOnly
R1(config)# ip sla logging traps
```

`threshold-value` takes the rising (upper) value, then the falling (lower) one. `threshold-type` is `immediate`, `consecutive`, `xofy`, `average` or `never`; `action-type` `trapOnly` sends a notification, `triggerOnly` and `trapAndTrigger` start the operation named in `ip sla reaction-trigger`, for example a path echo to find the slow hop. `ip sla logging traps` produces syslog messages such as `%RTT-6-SAATHRESHOLD`; SNMP needs `snmp-server enable traps rtr` (or `syslog`) and a `snmp-server host`.

> **Exam trap.** After a rising-threshold notification, no new one is sent while the value stays high. The value must fall below the lower threshold and then exceed the upper one again. Also, for RTT violations of non-jitter operations such as ICMP echo, Cisco documents SNMP traps only, not syslog messages.

<!-- section: verify-troubleshoot | objectives: 4.5.1 -->
## Verifying and troubleshooting operations

| Command | Use it to check |
| --- | --- |
| `show ip sla configuration [N]` | Every parameter, defaults included, the VRF and the schedule state |
| `show ip sla statistics [N] [details]` | Latest RTT, latest return code, number of successes and failures, time to live; for UDP jitter, RTT minimum/average/maximum, one-way latency, source-to-destination and destination-to-source jitter and loss, out-of-sequence and late packets, MOS and ICPIF (with a codec) |
| `show ip sla responder` | Responder state on the target |
| `show ip sla application` | Global information about IP SLAs on the device |
| `debug ip sla error [N]` | Run-time errors of one operation (operation 0: the scheduler) |
| `debug ip sla trace [N]` | Step-by-step execution; it also enables error debugging, which `no debug ip sla trace` does not disable |

Cisco recommends starting with `debug ip sla error`, which is quieter, and then tracing a single operation. Operation 30 (`icmp-echo 203.0.113.1`, every other value left at its default) has failed since R1's Internet interface Gi0/0/0 was moved into VRF INET:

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
```

"Vrf Name" is empty, so the probe is routed in the global table, where 203.0.113.1 no longer has a route through Gi0/0/0. The fix is `vrf INET` in the operation: delete and recreate it, since it is running.

| Symptom | Likely cause |
| --- | --- |
| No statistics, schedule shows "Pending trigger" and row status notInService | The operation was never scheduled |
| UDP jitter or UDP echo always fails toward a Cisco router | No responder, or a filter on the path drops the control or test packets |
| One-way delay is 0, jitter and loss look fine | Clocks not synchronized with NTP |
| Jitter is exactly 0 | Permanent responder port configured for that sender |
| Round-trip delay higher than the real path | ICMP echo includes the target's processing time; a responder-based operation removes it |
| Echo fails although the next hop pings from the CLI | Wrong VRF, wrong source, or an ACL that filters the probe's source address |
| Operation stopped after one hour | Scheduled without `life forever` (default life 3600 seconds) |
| "Entry already running and cannot be modified" | Delete and recreate the operation |

> **Exam tip.** When a stem says "one-way delay values are zero", look for NTP. When it says "jitter values are zero", look for a permanent responder port. When it says "no response", look for the responder and the filters between the two routers.

<!-- section: tracking-objects | objectives: 4.5.1 -->
## Tracking objects: routes, policy routing and HSRP

A track object reads the latest return code of an operation in one of two ways:

| Track type | Up when the return code is | Down |
| --- | --- | --- |
| `track N ip sla M state` | OK | Any other code, OverThreshold included |
| `track N ip sla M reachability` | OK or OverThreshold | Any other code |

The older `track N rtr M` syntax is replaced by `track N ip sla M`. In track configuration mode, `delay up 30 down 10` (each value 1 to 180 seconds) postpones the report of a state change, so a single lost probe does not move the routing. A track can also watch an interface (`track N interface GigabitEthernet0/0/0 line-protocol` or `ip routing`), a route (`track N ip route 10.0.0.0/8 reachability` or `metric threshold`), or a list of other tracks: `track 3 list boolean and` with `object 1` and `object 2` lines (`object 2 not` negates one), or weight and percentage thresholds.

Reliable static routing with a floating backup:

```text
R1(config)# track 1 ip sla 10 state
R1(config-track)# exit
R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1 track 1
R1(config)# ip route 0.0.0.0 0.0.0.0 198.51.100.1 250
```

The tracked route is installed only while track 1 is up; when it goes down, the floating route with administrative distance 250 takes over. Users report that all traffic uses the backup ISP although the primary ISP works:

```text
R1# show track 1
Track 1
  IP SLA 10 state
  State is Down
    2 changes, last change 00:04:12
  Latest operation return code: over threshold
  Latest RTT (millisecs) 412
```

The ISP answers, but in 412 ms, above the 300 ms threshold of operation 10. A `state` track treats OverThreshold as down. If the requirement is only "fail over when the ISP stops answering", use a `reachability` track; if 300 ms is a real service limit, the failover is correct and the ISP is the problem. Verify the routes with `show ip route track table`.

Two more ENARSI patterns:

- **Policy-based routing**: `set ip next-hop verify-availability 203.0.113.1 10 track 1` and a second line with sequence 20 for the backup make the route map use the first next hop whose track is up. If every tracked next hop is down, policy routing fails and the packets follow the routing table.
- **DHCP-learned default route**: `ip dhcp client route track 1` binds the routes installed by the DHCP client to a track object.

HSRP can also follow a track object and lower its priority when it goes down; `show track` lists such clients under "Tracked by".

> **Exam trap.** A probe must not depend on the route it controls. If R1 pings a distant Internet address through the default route, the probe follows the backup route as soon as the primary route is withdrawn, succeeds, and reinstalls the primary route: the route flaps. Probe the primary next hop itself (203.0.113.1, directly connected here) or pin the target with a host route through the primary next hop.

<!-- section: key-points -->
## Key points

- `icmp-echo` and ICMP jitter need no responder (ICMP jitter works toward RFC 792-compliant non-Cisco devices); `udp-jitter` needs a Cisco responder (`ip sla responder`) and measures per-direction jitter, loss and one-way delay, plus MOS and ICPIF when a `codec` is configured.
- The responder opens ports on request through the IP SLA Control Protocol and removes its processing time with two timestamps.
- One-way delay needs NTP (0 without it); a permanent responder port for a sender gives jitter 0; set a UDP jitter `source-port` (1967 is reserved).
- Define, then schedule: `ip sla schedule N life forever start-time now`; defaults: frequency 60 s, life 3600 s, ageout never; set `timeout` and `threshold` explicitly.
- A running operation cannot be modified: delete and recreate it (or `configure replace` from 17.14.1, except type and socket parameters).
- `ip sla reaction-configuration` with rising and falling values, `ip sla logging traps` and SNMP traps report threshold violations.
- `debug ip sla error` first, then `debug ip sla trace` per operation.
- `state` tracks go down on OverThreshold, `reachability` tracks do not; `delay` (1 to 180 s) damps flapping.
- `ip route ... track N` with a floating static route, `set ip next-hop verify-availability ... track`, and HSRP are the usual clients of a track; probes must not follow the route they control.
