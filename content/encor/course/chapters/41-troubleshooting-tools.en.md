When a user reports "the application is slow" or "the branch is down", the first job is to locate the fault: which layer, which device, which hop. The ENCOR blueprint lists the tools an IOS XE engineer uses for that: ping and traceroute to test the path, debug and conditional debug to watch a process in real time, and SNMP and syslog to learn what the devices have already reported. The exam asks you to read their output, to know their defaults and to pick the right tool without hurting the device. The examples use R1 (172.16.12.1) testing toward a server at 192.0.2.50.

<!-- section: ping | objectives: 4.1.1 -->
## Ping and extended ping

Ping sends ICMP echo requests and waits for echo replies. It proves two-way reachability at Layer 3: a failure means the request or the reply was lost, not necessarily the forward path. On IOS XE the defaults are 5 packets of 100 bytes with a 2-second timeout.

```text
R1# ping 192.0.2.50
Type escape sequence to abort.
Sending 5, 100-byte ICMP Echos to 192.0.2.50, timeout is 2 seconds:
U.U.U
Success rate is 0 percent (0/5)
```

Each character reports one probe:

| Character | Meaning |
| --- | --- |
| `!` | Echo reply received |
| `.` | Timed out waiting for a reply |
| `U` | A router returned a destination unreachable message |
| `Q` | Source quench (destination too busy) |
| `M` | Could not fragment: the packet needs fragmenting but DF is set |
| `?` | Unknown packet type |
| `&` | Packet lifetime exceeded |

`U.U.U` is the pattern Cisco shows when a router on the path has no route to the destination: that router answers with ICMP unreachables (not on every probe), so the problem is beyond the first hop. A row of `.` means no answer at all, which points to a silent drop (an interface down, a filter that does not send unreachables, or a missing return route).

Typing `ping` alone in privileged EXEC mode starts **extended ping** (it does not exist in user EXEC mode), which asks for each parameter; the source, DF and pattern prompts appear only after you answer `y` to "Extended commands [n]:". The useful ones:

| Prompt | Default | Use |
| --- | --- | --- |
| Repeat count | 5 | Longer test for intermittent loss |
| Datagram size | 100 | Larger packets to expose MTU problems |
| Timeout in seconds | 2 | Slow satellite or overloaded links |
| Source address or interface | Outgoing interface | Test the return route for a LAN or loopback subnet |
| Set DF bit in IP header? | no | With a size sweep, find the path MTU (`M` replies) |
| Data pattern | 0xABCD | Expose data-dependent errors on serial lines |
| Sweep range of sizes | n | Minimum 36, maximum 18024, interval 1 |

When a source is set, the output confirms it with "Packet sent with a source address of ...". The Record option lists up to nine hops of both the outbound and the return path, which traceroute cannot show.

> **Exam trap.** A ping from the router succeeds but hosts behind it fail: by default the router sources the echo from the outgoing interface, whose subnet the far end can reach. Repeat the test with the LAN interface as the source to test the route back to the users' subnet.

<!-- section: traceroute | objectives: 4.1.1 -->
## Traceroute

Traceroute finds the hops on the forward path. IOS XE sends **UDP** probes, starting with destination port 33434 and incrementing the port for each probe, with a TTL of 1, then 2, and so on. Each router that decrements the TTL to zero returns an ICMP **time exceeded** (type 11) message and so reveals itself. The destination host has no listener on the port and returns ICMP **port unreachable** (type 3, code 3), which ends the trace. IOS XE sends 3 probes per TTL, waits 3 seconds for each, and stops at a maximum TTL of 30.

```text
R1# traceroute 192.0.2.50
Type escape sequence to abort.
Tracing the route to 192.0.2.50
  1 172.16.12.2 4 msec 4 msec 4 msec
  2 172.16.23.3 12 msec 8 msec 8 msec
  3 192.0.2.50 16 msec * 16 msec
```

| Character | Meaning |
| --- | --- |
| nn msec | Round-trip time of the probe |
| `*` | Probe timed out |
| `A` | Administratively prohibited (an ACL) |
| `U` | Port unreachable |
| `H` / `N` / `P` | Host / network / protocol unreachable |
| `Q` | Source quench |
| `T` | Timeout |
| `?` | Unknown packet type |

A trace that shows the same lines of stars from one hop onwards locates the last working router; the fault is on the next link or device, or on the return path from it. Routers that rate-limit or filter ICMP can show `*` in the middle of a working path. Extended traceroute (`traceroute` alone, privileged EXEC only) sets the source, the probe count, the timeout and the minimum and maximum TTL.

> **Exam tip.** IOS XE traceroute uses UDP probes, not ICMP echo. A filter that blocks those UDP ports or the returning ICMP messages breaks the trace even when ping works, and a single `*` between hops that answer is not a fault.

<!-- section: debug | objectives: 4.1.1 -->
## Debug: safe use

Debug commands print the events of a process as they happen. They run at high priority and console output takes precedence over most other work, so a broad debug on a busy device can saturate the CPU and hang it. Before starting one:

1. Check the load with `show processes cpu`. If the CPU is already high, do not start a broad debug.
2. Send the output to the buffer instead of the console: `no logging console` and `logging buffered`, then read it with `show logging` (circular buffer, oldest message first). From a vty session, `terminal monitor` is needed to see the messages live.
3. Add precise timestamps with `service timestamps debug datetime msec`.
4. Narrow the debug with an access list or a condition.
5. Stop it with `undebug all` (or `no debug all`) and confirm with `show debug`.

```text
R1(config)# access-list 150 permit ip host 172.16.12.1 host 192.0.2.50
R1(config)# end
R1# debug ip packet 150 detail
R1# show debug
Generic IP:
  IP packet debugging is on for access list 150
```

A debug line such as `IP: s=172.16.12.1 (local), d=192.0.2.50, len 100, unroutable.` shows the source (here the router itself), the destination and the decision of the router for one packet: no route. The access list used by `debug ip packet` filters only the debug output; it is not applied to any interface and drops nothing.

> **Exam trap.** `debug ip packet` shows only process-switched or punted packets. With CEF, and on hardware-forwarding Catalyst switches, transit traffic never reaches the CPU and the debug stays silent even though traffic flows. Use it for traffic to or from the device itself, or use SPAN, ERSPAN or Flexible NetFlow for transit traffic.

> **Exam trap.** `no logging console` and `terminal no monitor` hide debug output but do not stop the debug. Only `undebug all` or `no debug ...` stops it.

<!-- section: conditional-debug | objectives: 4.1.1 -->
## Conditional debug

Conditional debugging limits debug output to events that match a condition, such as an interface, an IP address, a MAC address, a VLAN or a username. It is the way to debug a single customer, tunnel or session on a device that carries thousands.

```text
R1# debug condition interface Serial3
Condition 1 set
R1# show debug condition
Condition 1: interface Se3 (1 flags triggered)
        Flags: Se3
```

Rules to remember:

- With no condition defined, the debug prints everything (the default).
- With several conditions, output appears when **any** one of them matches.
- Not every debug command honours conditions; check that output is actually filtered.
- Removing the last condition returns the debug to unfiltered output, so IOS warns of a possible flood and asks "Proceed with removal? [yes/no]". Run `undebug all` before removing it.

IOS XE adds **conditional debugging with radioactive tracing** for platform processes. Instead of printing to the console, it raises the trace level of every process that handles the matching entity (a MAC address, for example), and the messages are written to trace files:

```text
Switch# debug platform condition mac 0011.2233.4455
Switch# debug platform condition start
Switch# show platform condition
Switch# debug platform condition stop
Switch# show platform software trace message
Switch# clear platform condition all
```

`request platform software trace archive last 2 days` collects the trace files for TAC. The default trace level is Notice; radioactive tracing raises it only for the matching flows, which keeps the impact low.

<!-- section: snmp-syslog | objectives: 4.1.1 -->
## SNMP and syslog as diagnostic sources

Ping, traceroute and debug test the present. SNMP and syslog tell what happened before the call.

**SNMP** lets a manager poll counters (interface errors, CPU, memory) and lets the device send **notifications**:

| Notification | Reliability | Versions |
| --- | --- | --- |
| Trap | Sent once, no acknowledgment | v1, v2c, v3 |
| Inform | Kept in memory and resent until the manager acknowledges it | v2c, v3 (SNMPv1 has no informs) |

Diagnostic points on IOS XE: the agent listens on UDP 161 and sends notifications to UDP 162, but these ports stay closed until a `snmp-server community`, `user`, `host` or `manager` command is configured. `snmp-server host` uses version 1 unless a version is given, and sends every notification type when none is listed. `show snmp stats hosts` (written `show snmp server stats hosts` in the guide's feature history) lists the managers that polled the device, which confirms that requests arrive. A manager that sees nothing usually has a wrong community or SNMPv3 credentials, an ACL on the community, or no route back to it.

**Syslog** messages carry a facility, a severity from 0 (emergencies) to 7 (debugging) and a mnemonic, for example `%LINK-3-UPDOWN`. Catalyst 9300 defaults that matter when messages seem to be missing:

| Setting | Default |
| --- | --- |
| Console logging | Enabled, severity debugging |
| Logging buffer | 102400 bytes |
| Timestamps | Disabled: added by `service timestamps log datetime` |
| Synchronous logging | Disabled |
| Syslog server facility | local7 |
| Syslog server severity | informational (level 6) |

`logging synchronous` (under the console or vty line) stops messages from breaking the command being typed. Without NTP the timestamps of different devices cannot be correlated, which ruins any multi-device analysis.

> **Exam tip.** A trap or a syslog message sent over UDP is lost silently if the path to the server fails. Informs, buffered logging on the device and `show logging` remain available when the server receives nothing.

<!-- section: tool-choice | objectives: 4.1.1 -->
## Choosing the tool

| Symptom or question | First tool |
| --- | --- |
| Is the server reachable from the router? | Ping (extended, with the LAN source for the return path) |
| Where along the path does traffic stop? | Traceroute |
| Large packets fail, small ones work | Extended ping with DF set and a size sweep |
| An OSPF or BGP neighbor flaps | `show logging`, then a debug filtered by a condition or an access list |
| A single VPN peer or MAC address misbehaves on a busy device | Conditional debug or radioactive tracing |
| Interface errors over the last week | SNMP polling history |
| What changed at 02:00 last night? | Syslog server, with NTP-synchronized timestamps |

<!-- section: key-points -->
## Key points

- Ping defaults: 5 echoes, 100 bytes, 2-second timeout; `!` reply, `.` timeout, `U` unreachable, `M` needs fragmentation with DF set.
- Extended ping sets the source, the DF bit, the size sweep (36 to 18024 bytes) and the repeat count.
- IOS XE traceroute: UDP probes from port 33434, 3 probes per TTL, 3-second timeout, maximum TTL 30; time exceeded from each hop, port unreachable from the destination.
- Before a debug: check the CPU, log to the buffer, add msec timestamps, filter with an ACL or a condition; stop with `undebug all` and check with `show debug`.
- `debug ip packet` sees only process-switched or punted traffic; its ACL filters output, not traffic.
- Conditional debug: no condition means all output; several conditions match on any; remove the last condition only after `undebug all`.
- SNMP: traps are unacknowledged, informs are acknowledged (not in v1); UDP 161 and 162 stay closed until SNMP is configured.
- Syslog: severity 0 to 7, server default facility local7 and severity informational; timestamps off until `service timestamps log` is configured; synchronize clocks with NTP.
