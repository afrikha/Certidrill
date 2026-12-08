SNMP and syslog are the two oldest telemetry channels of a network. With SNMP, a management station reads counters and states from devices and receives notifications from them; with syslog, devices send text messages about events. The exam asks you to describe what SNMP does (roles, operations, versions and their security) and to read syslog messages: which facility, which severity, what happened, and which messages reach which destination given a `logging` configuration. The examples use a router R1 and a management network 10.0.50.0/24 with an NMS at 10.0.50.10 and a syslog server at 10.0.50.20.

<!-- section: snmp-model | objectives: 5.4.1 -->
## SNMP: managers, agents and the MIB

SNMP (Simple Network Management Protocol) has three parts:

| Part | Where | Role |
| --- | --- | --- |
| SNMP manager | The network management system (NMS) | Polls devices, sets values, receives notifications, stores and graphs the data |
| SNMP agent | Each managed device (router, switch, controller, access point) | Answers requests and sends notifications |
| MIB (Management Information Base) | Defined by standards and vendors, implemented by the agent | The collection of managed objects the agent exposes |

Each MIB object has an **OID** (object identifier), a dotted path in a global tree. For example `1.3.6.1.2.1.1.3.0` is `sysUpTime` in the standard MIB-II (`1.3.6.1.2.1`), and interface counters such as received octets live in the interfaces table. Vendors add private MIBs under their own branch.

| Operation | Direction | Purpose | Versions |
| --- | --- | --- | --- |
| Get | Manager to agent, UDP 161 | Read the value of one object | All |
| GetNext | Manager to agent, UDP 161 | Read the next object (walk a table) | All |
| GetBulk | Manager to agent, UDP 161 | Read large blocks of data in one request | v2c and v3 |
| Set | Manager to agent, UDP 161 | Write a value (change the configuration or state) | All |
| Response | Agent to manager | Answer to Get, GetNext, GetBulk and Set | All |
| Trap | Agent to manager, UDP 162 | Unsolicited notification of an event, not acknowledged | All |
| Inform | Agent to manager, UDP 162 | Notification acknowledged by the manager and resent if no acknowledgment arrives | v2c and v3 |

**Polling** (Get) gives regular measurements, such as interface utilization every 5 minutes. **Notifications** report events as they happen, such as a link going down. A trap is sent once and forgotten: it costs little but can be lost. An inform stays in the agent's memory until it is acknowledged or times out, which is more reliable but uses more memory and traffic.

> **Exam trap.** The agent listens on UDP **161** (the manager's requests); the manager listens on UDP **162** (traps and informs). And a Set is a write: with SNMPv1 or v2c a read-write (`RW`) community string is enough to change a device, which is why `RW` communities are avoided.

<!-- section: snmp-versions | objectives: 5.4.1 -->
## SNMP versions and security

| Version | Security model and level | Authentication | Encryption |
| --- | --- | --- | --- |
| SNMPv1 | noAuthNoPriv | Community string, sent in clear text | No |
| SNMPv2c | noAuthNoPriv | Community string, sent in clear text | No |
| SNMPv3 | noAuthNoPriv | User name only | No |
| SNMPv3 | authNoPriv | User name with HMAC (MD5 or SHA) | No |
| SNMPv3 | authPriv | User name with HMAC (MD5 or SHA) | Yes: DES, 3DES or AES (128, 192 or 256 bits) |

SNMPv2c keeps the community model of v1 and adds GetBulk, informs and richer error codes. **SNMPv3** adds the user-based security model: each user belongs to a group, the group sets the security level and the views (which part of the MIB may be read, written or used in notifications), and the `priv` level encrypts the payload. Only **SNMPv3 authPriv** provides both authentication and encryption; choose SHA and AES over MD5 and DES.

SNMPv2c on IOS XE, read-only, limited to the NMS by a standard ACL, with traps:

```text
R1(config)# access-list 10 permit host 10.0.50.10
R1(config)# snmp-server community N0c-Read-27 RO 10
R1(config)# snmp-server location Building A, rack 4
R1(config)# snmp-server contact noc@example.com
R1(config)# snmp-server host 10.0.50.10 version 2c N0c-Read-27
R1(config)# snmp-server enable traps
```

SNMPv3 with authentication and encryption:

```text
R1(config)# snmp-server view NOC-VIEW 1.3.6.1.2.1 included
R1(config)# snmp-server group NOC v3 priv read NOC-VIEW
R1(config)# snmp-server user nocuser NOC v3 auth sha AuthKey-2027 priv aes 128 PrivKey-2027
R1(config)# snmp-server host 10.0.50.10 version 3 priv nocuser
R1(config)# snmp-server enable traps
```

| Command | What it sets |
| --- | --- |
| `snmp-server view` | A view: the OID subtrees included or excluded (here MIB-II, `1.3.6.1.2.1`; on IOS XE 17.12.x and 17.15.x a view keeps the form it was given, OID or MIB name) |
| `snmp-server group NAME v3 {noauth / auth / priv}` | The group, its security level and its read, write and notify views |
| `snmp-server user USER GROUP v3 auth ... priv ...` | The user, its group, authentication algorithm and key, encryption algorithm and key |
| `snmp-server host ... version 3 priv USER` | Where notifications go, with which version, level and user |
| `snmp-server enable traps` | Which notification types the agent generates |

Defaults worth knowing: the agent is disabled until a `snmp-server` command is configured; `snmp-server host` without a version keyword uses version 1 and UDP port 162; a v3 group without a level keyword is noAuthNoPriv. Verify with `show snmp` (counters, including bad community names), `show snmp group` and `show snmp user`.

> **Exam trap.** SNMPv3 users are not displayed in `show running-config`: use `show snmp user` to check them. And SNMPv2c is not "SNMP version 2 with security": the `c` stands for community, and its authentication is the same clear-text community string as v1.

<!-- section: syslog-format | objectives: 5.6.1 -->
## Reading a syslog message

IOS XE system messages have this format:

```text
seq no:timestamp: %FACILITY-SEVERITY-MNEMONIC: description
000187: *Dec  7 09:14:02.517: %LINK-3-UPDOWN: Interface GigabitEthernet0/0/1, changed state to down
000188: *Dec  7 09:14:03.517: %LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet0/0/1, changed state to down
000189: *Dec  7 09:14:05.102: %OSPF-5-ADJCHG: Process 1, Nbr 10.0.0.2 on GigabitEthernet0/0/1 from FULL to DOWN, Neighbor Down: Interface down or detached
```

| Field | In the first message | Meaning |
| --- | --- | --- |
| Sequence number | `000187` | Present only with `service sequence-numbers`; reveals missing messages |
| Timestamp | `*Dec  7 09:14:02.517` | Present with `service timestamps log datetime` (here with `msec`) or `uptime` |
| Facility | `LINK` | The hardware device, protocol or software module that produced the message (`LINK`, `LINEPROTO`, `OSPF`, `SYS`, `SNMP`...) |
| Severity | `3` | 0 to 7; the lower the number, the more severe |
| Mnemonic | `UPDOWN` | Short code that identifies the message |
| Description | `Interface GigabitEthernet0/0/1, changed state to down` | Details of the event |

Read the three messages above as one story: the physical link went down (`LINK-3`, errors), then the line protocol (`LINEPROTO-5`, notifications), then the OSPF adjacency over that interface (`OSPF-5`). The root cause is the first event, not the protocol messages that follow. Other messages to recognize: `%SYS-5-CONFIG_I: Configured from console by ...` (someone left configuration mode), `%LINK-5-CHANGED: Interface ..., changed state to administratively down` (a `shutdown` command, not a failure), `%PORT_SECURITY-2-PSECURE_VIOLATION` (a port security violation), `%DHCP_SNOOPING-4-DHCP_SNOOPING_RATE_LIMIT_EXCEEDED` (a DHCP snooping rate limit reached).

> **Exam trap.** In `%LINK-3-UPDOWN`, `LINK` is the facility and `3` the severity (errors); `UPDOWN` is not a severity. A message at level 3 is **more** severe than a message at level 5.

<!-- section: syslog-severity | objectives: 5.6.1 -->
## Severity levels

| Level | IOS keyword | RFC 5424 name | Typical meaning |
| --- | --- | --- | --- |
| 0 | `emergencies` | Emergency | System is unusable |
| 1 | `alerts` | Alert | Immediate action needed |
| 2 | `critical` | Critical | Critical condition (for example a port security violation) |
| 3 | `errors` | Error | Error condition (for example a link down) |
| 4 | `warnings` | Warning | Warning condition |
| 5 | `notifications` | Notice | Normal but significant condition (line protocol, configuration, OSPF neighbor changes) |
| 6 | `informational` | Informational | Informational messages |
| 7 | `debugging` | Debug | Output of `debug` commands |

Setting a level on a destination sends **that level and every more severe level** (the numerically lower ones). `logging trap warnings` sends levels 0 to 4 to the syslog servers; level 5 (`%LINEPROTO-5-UPDOWN`) and level 6 messages are not sent.

| Destination | Command | Default level |
| --- | --- | --- |
| Console | `logging console LEVEL` | `debugging` (0 to 7) |
| Terminal lines (SSH, Telnet) | `logging monitor LEVEL`, and `terminal monitor` in each session | `debugging` |
| Memory buffer, read with `show logging` | `logging buffered [SIZE]` | 102,400-byte buffer on a Catalyst 9300 |
| Syslog servers | `logging host ADDRESS` + `logging trap LEVEL` | `informational` (0 to 6) |
| SNMP history table | `logging history LEVEL` | `warnings` (0 to 4) |

> **Exam trap.** `logging trap` sets the severity for the **syslog servers**; it has nothing to do with SNMP traps. And messages logged to the monitor destination do not appear in an SSH session until `terminal monitor` is entered in that session.

<!-- section: syslog-facilities | objectives: 5.6.1 -->
## Facilities and a complete configuration

"Facility" has two meanings that the exam can use:

- In the IOS XE message, the facility is the **source inside the device** (`LINK`, `OSPF`, `SYS`): it tells you which component to investigate.
- In the syslog protocol, the facility is a **category code** that the server uses to sort and store messages. Network devices usually send `local0` to `local7` (codes 16 to 23). IOS XE uses **`local7`** by default; change it with `logging facility`. The syslog priority value carried in each message combines both numbers: facility code times 8, plus the severity. A `local7` (23) message at severity 3 has the priority value 187.

Syslog servers listen on UDP 514 by default. A configuration that sends warnings and worse to a server under `local5`, with precise timestamps and sequence numbers:

```text
R1(config)# service timestamps log datetime msec
R1(config)# service sequence-numbers
R1(config)# logging host 10.0.50.20
R1(config)# logging trap warnings
R1(config)# logging facility local5
R1(config)# logging buffered 64000
R1(config)# end
R1# terminal monitor
```

With this configuration, `%LINK-3-UPDOWN` (3) and a level 4 message reach 10.0.50.20, but `%SYS-5-CONFIG_I` (5) and `%OSPF-5-ADJCHG` (5) do not; they still appear on the console (default `debugging`) and in the buffer. To also collect OSPF neighbor changes on the server, set `logging trap notifications`.

> **Exam tip.** Remember the order with the keywords: emergencies, alerts, critical, errors, warnings, notifications, informational, debugging (0 to 7). Lower number, higher severity; a level setting includes everything above it in severity.

<!-- section: key-points -->
## Key points

- SNMP: the manager (NMS) polls agents on UDP 161; agents send traps and informs to UDP 162; the MIB is a tree of objects named by OIDs.
- Get, GetNext, GetBulk (v2c+), Set, Response, Trap (no acknowledgment), Inform (acknowledged, v2c+).
- v1 and v2c: clear-text community strings, `RO` or `RW`; v3: users and groups, noAuthNoPriv, authNoPriv, authPriv (authentication and encryption).
- SNMPv3 users appear in `show snmp user`, not in the running configuration; `snmp-server host` defaults to version 1.
- Syslog format: `seq no:timestamp: %FACILITY-SEVERITY-MNEMONIC: description`; sequence numbers and timestamps need `service` commands.
- Severities 0 to 7: emergencies, alerts, critical, errors, warnings, notifications, informational, debugging; a level includes all lower numbers.
- Defaults: console and monitor `debugging`, syslog servers `informational`, facility `local7`; `logging trap` concerns syslog servers, not SNMP.
