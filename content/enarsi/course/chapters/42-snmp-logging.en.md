When a monitoring station shows a device as unreachable, or nobody can say what happened at 02:00, the fault is often in the management plane itself: an SNMP manager that cannot authenticate, traps that are never sent, syslog messages filtered by severity, clocks that do not match, a debug that floods the console, a telemetry subscription that never connects. ENARSI tests SNMPv2c and SNMPv3 configuration and verification, the logging destinations and their defaults, timestamps, safe and conditional debugging, and model-driven telemetry. The examples use R1 (10.1.1.1), an NMS at 10.1.99.10, a syslog server at 10.1.99.20 and a telemetry collector at 10.1.99.30.

<!-- section: snmp-v2c | objectives: 4.2.1 -->
## SNMP operation and SNMPv2c

The **agent** on the device listens on UDP 161 for Get, GetNext, GetBulk and Set requests from the **manager**, and sends **notifications** to UDP 162. On IOS XE both ports stay **closed** until one of `snmp-server community`, `snmp-server user`, `snmp-server host` or `snmp-server manager` is configured; removing them all closes the ports again (`show udp` shows them listening).

SNMPv1 and v2c authenticate with a **community string** sent in clear text (security level noAuthNoPriv). A community grants read-only (`ro`) or read-write (`rw`) access and can be limited by a standard ACL:

```text
R1(config)# access-list 20 permit host 10.1.99.10
R1(config)# snmp-server community N0c-R3ad ro 20
R1(config)# snmp-server host 10.1.99.10 version 2c N0c-R3ad
R1(config)# snmp-server enable traps snmp authentication
```

| Notification | Behaviour | Versions |
| --- | --- | --- |
| Trap | Sent once, no acknowledgment; lost silently if the path fails | v1, v2c, v3 |
| Inform | Kept in memory and resent until the manager acknowledges it or it times out; more reliable, more memory and traffic | v2c, v3 (not v1) |

Defaults that explain "no traps received":

| Item | Default |
| --- | --- |
| Agent | Disabled until a community, user, host or manager command exists |
| Notifications enabled | None, except the TCP connection (tty) trap: each type needs `snmp-server enable traps ...` (alone, it enables all) |
| `snmp-server host` without `version` | Version 1 |
| `snmp-server host` without a notification type | All enabled notification types are sent |
| Notification port | UDP 162 (a different `udp-port` then appears in the running configuration) |

> **Exam trap.** `snmp-server host` only says **where** notifications go; `snmp-server enable traps` decides **which** are generated. And a v2c host entry with the wrong community is a silent failure: the manager discards the traps, the device keeps sending them.

<!-- section: snmp-v3 | objectives: 4.2.1 -->
## SNMPv3: users, groups and security levels

SNMPv3 uses the User-based Security Model. A **user** belongs to a **group**; the group fixes the security model and level and the **views** (which MIB objects can be read, written, or sent in notifications) and may carry an ACL.

| Level (`snmp-server group ... v3`) | Authentication | Encryption |
| --- | --- | --- |
| noAuthNoPriv (`noauth`, the default) | Username match | No |
| authNoPriv (`auth`) | HMAC-MD5 or HMAC-SHA | No |
| authPriv (`priv`) | HMAC-MD5 or HMAC-SHA | DES, 3DES or AES (128, 192, 256) |

```text
R1(config)# snmp-server group NOC v3 priv access 20
R1(config)# snmp-server user nocuser NOC v3 auth sha Auth-Pa55w0rd priv aes 128 Priv-Pa55w0rd
R1(config)# snmp-server host 10.1.99.10 version 3 priv nocuser
R1(config)# end
R1# show snmp user
User name: nocuser
Engine ID: 800000090300EC1D8B0A7B80
storage-type: nonvolatile        active
Authentication Protocol: SHA
Privacy Protocol: AES128
Group-name: NOC
```

Behaviours that the exam builds troubleshooting items on:

- **Users created at authNoPriv or authPriv are not shown in `show running-config`** (users created at noAuthNoPriv are): verify them with `show snmp user` (and groups with `show snmp group`).
- **SNMPv3 authentication failures send no trap.** A packet with a wrong SHA/MD5 authentication key, or outside the authoritative engine's time window, makes R1 return a Report PDU, but no authenticationFailure trap is generated, even with `snmp-server enable traps snmp authentication`.
- **Keys are localized with the engine ID.** The password is converted to a digest using the local engine ID, then discarded. If the engine ID changes (`snmp-server engineID local ...`), every SNMPv3 user must be configured again.
- **Informs and remote users** need the remote engine ID (`snmp-server engineID remote ...`); without a local user associated with the remote host, informs at the auth and priv levels are not sent.
- **Notify views**: do not set one on the group; `snmp-server host` creates it.
- **Weak algorithms**: on recent IOS XE, `snmp-server user ... auth md5 ...` can be refused with `weaker algorithm MD5, DES and 3DES is not allowed for snmp user`, depending on the crypto engine compliance shield setting. Use SHA and AES.
- The NMS must use the same username, protocols and passwords, and a security level the group accepts.

<!-- section: snmp-troubleshooting | objectives: 4.2.1 -->
## Troubleshooting SNMP

| Symptom | Likely cause |
| --- | --- |
| No answer to polls at all | No SNMP command configured (ports closed), ACL on the community or group denies the NMS, a filter or CoPP drops UDP 161, no route back to the NMS |
| v2c polls time out, other managers work | Community ACL does not permit this NMS |
| v2c Set fails, Get works | Community is `ro` |
| v3 user rejected after a change of engine ID | Localized keys invalid: reconfigure the users |
| v3 authentication or decryption errors | Password, protocol (SHA/MD5, AES/DES) or security level differs between the NMS and R1 |
| v3 user missing from the configuration backup | Normal for authNoPriv and authPriv users: they are not in the running configuration; back them up separately |
| Traps never arrive | No `snmp-server enable traps` for that type, wrong host version or community, UDP 162 filtered; informs would show retries |

<!-- section: logging-destinations | objectives: 4.3.1 -->
## Logging destinations, severities and timestamps

A syslog message reads `seq no:timestamp: %FACILITY-SEVERITY-MNEMONIC: description`. Severity runs from 0 (`emergencies`) to 7 (`debugging`): `alerts` 1, `critical` 2, `errors` 3, `warnings` 4, `notifications` 5, `informational` 6. Setting a level on a destination sends that level **and all numerically lower** (more severe) levels.

| Destination | Command | Default (Catalyst 9300) |
| --- | --- | --- |
| Console | `logging console level` | Enabled, `debugging` |
| VTY sessions | `logging monitor level`, plus `terminal monitor` in each session | Messages appear only after `terminal monitor` |
| Buffer | `logging buffered [size]`, read with `show logging` | 102400 bytes |
| Syslog servers | `logging host address` and `logging trap level` | No server; when configured, severity `informational`, facility `local7`, UDP 514 (RFC 5426) |
| SNMP history table | `logging history level` | `warnings`, 1 message (`logging history size`) |

```text
R1(config)# service timestamps log datetime msec localtime show-timezone
R1(config)# service timestamps debug datetime msec localtime show-timezone
R1(config)# service sequence-numbers
R1(config)# logging buffered 64000 informational
R1(config)# logging host 10.1.99.20
R1(config)# logging trap notifications
R1(config)# logging source-interface Loopback0
```

| Problem | Explanation |
| --- | --- |
| The server misses `%OSPF-5-ADJCHG` messages | `logging trap` is below 5 (for example `warnings`) |
| Messages from R1 rejected or filed under the wrong device | The server filters by source address: without `logging source-interface`, the source is the exit interface |
| Messages cannot be correlated between devices | No date and time in the messages (the Catalyst 9300 guide lists timestamps as disabled by default, while the command reference says debug and log messages are time-stamped by default, `service timestamps` alone meaning `debug uptime`): configure `service timestamps log datetime` explicitly; without NTP-synchronized clocks, even datetime timestamps disagree |
| Gaps in the log go unnoticed | `service sequence-numbers` numbers each message |
| An SSH session shows no log or debug output | `terminal monitor` not entered in that session |
| Log lines break the command being typed | `logging synchronous` on the line |

> **Exam trap.** `logging trap` sets the severity sent to **syslog servers**; it has nothing to do with SNMP traps. Syslog messages forwarded as SNMP notifications are governed by `logging history`.

<!-- section: debug-conditional | objectives: 4.3.1 -->
## Debugs and conditional debugs

Debug output is processed at high priority; on a busy device a broad debug can saturate the CPU. Safe practice: check `show processes cpu`, send output to the buffer rather than the console (`no logging console`, `logging buffered`), add `service timestamps debug datetime msec`, narrow the debug, and stop it with `undebug all`, checked with `show debugging`.

Two ways to narrow a debug:

- An **access list** on the debug itself, for example `debug ip packet 150 detail`: the ACL filters only the output, it is applied to no interface and drops nothing. `debug ip packet` only sees process-switched or punted packets, not CEF-switched transit traffic.
- **Conditional debugging**: `debug condition` limits output to an interface, an IP address, a MAC address, a username or similar.

```text
R1# debug condition interface GigabitEthernet0/0/1
Condition 1 set
R1# show debug condition
Condition 1: interface Gi0/0/1 (1 flags triggered)
        Flags: Gi0/0/1
```

Rules: with no condition, a debug prints everything; with several conditions, output appears when any one matches; not every debug honours conditions. Removing the last condition returns the debug to unfiltered output, so IOS warns of a possible flood and asks for confirmation: run `undebug all` first. On Catalyst 9000 switches, `debug platform condition ...` with `debug platform condition start` raises the trace level only for the matching flows (radioactive tracing) and writes to trace files instead of the console.

> **Exam trap.** `no logging console` or `terminal no monitor` hides debug output but does not stop the debug; the CPU load stays. Only `undebug all` or `no debug ...` stops it.

<!-- section: telemetry | objectives: 4.3.1 -->
## Model-driven telemetry

Model-driven telemetry streams YANG-modelled data (counters, CPU, interface states) from the device instead of waiting for SNMP polls.

| Mode | Who opens the session | Interface and encoding | Persistence |
| --- | --- | --- | --- |
| Dial-in (dynamic subscription) | The collector | NETCONF (XML over SSH) or gNMI (JSON_IETF or PROTO over HTTP/2) | Ends with the session and does not survive a reboot of the device or the collector; cannot be modified, only terminated |
| Dial-out (configured subscription) | The device | gRPC, key-value GPB (`encode-kvgpb`) over HTTP/2 | In the configuration, survives reboots and transport session interruptions |

Updates are **periodic** (the period is in hundredths of a second) or **on-change** (sent when the value changes). Dial-in through NETCONF needs `netconf-yang` and a user at privilege level 15.

```text
R1# show running-config | section telemetry
telemetry ietf subscription 101
 encoding encode-kvgpb
 filter xpath /process-cpu-ios-xe-oper:cpu-usage/cpu-utilization/five-seconds
 source-address 10.1.1.1
 stream yang-push
 update-policy periodic 6000
 receiver ip address 10.1.99.30 57500 protocol grpc-tcp
```

Here R1 sends the five-second CPU value every 60 seconds. `show telemetry ietf subscription all` lists each subscription with its type (Configured or Dynamic) and state (Valid or Invalid); `show telemetry ietf subscription 101 detail` and `show telemetry receiver all` show whether the receiver is Connected.

| Telemetry symptom | Cause to check |
| --- | --- |
| Subscription Invalid | Configuration error, typically the XPath filter |
| Receiver state cycles between resolving and connecting | Collector unreachable or not listening on that port and transport |
| Connection rejected repeatedly | Wrong collector type, or authentication and authorization settings |
| Connected but no data | On-change subscription with no events, or period too long |
| Message drop count rising while the records sent stay flat | The collector cannot keep up with the update notifications |

<!-- section: key-points -->
## Key points

- SNMP: agent on UDP 161, notifications to UDP 162; ports closed until a community, user, host or manager command exists.
- Traps are unacknowledged; informs are acknowledged and resent (v2c and v3 only). `snmp-server host` defaults to version 1 and all notification types; `snmp-server enable traps` selects what is generated.
- SNMPv3 levels: `noauth` (default), `auth` (MD5/SHA), `priv` (adds DES/3DES/AES); `auth` and `priv` users are not in the running configuration; an engine ID change invalidates them; a v3 authentication failure returns a Report PDU, not an authenticationFailure trap.
- Severities 0 to 7; a level includes every lower number. Catalyst 9300 defaults: console `debugging`, buffer 102400 bytes, server `informational` and `local7`, history `warnings`; set timestamps explicitly (Cisco pages disagree on their default).
- `logging trap` is syslog severity, not SNMP; `logging source-interface` fixes the source; `terminal monitor` per VTY session; NTP for comparable timestamps.
- Debug safely: buffer, timestamps, ACL or `debug condition`, `undebug all`; removing the last condition unfilters output.
- Telemetry: dial-in (NETCONF/gNMI, dynamic, lost at a reboot) versus dial-out (gRPC, configured, persistent); periodic in centiseconds or on-change; check subscription Valid and receiver Connected; a rising drop count means the collector cannot keep up.
