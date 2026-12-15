Security monitoring depends on telemetry: counters, events, flow records and streamed operational data that show what the network is doing. The same management channels that carry this telemetry are attack targets, so SCOR pairs topic 2.2 (describe the telemetry technologies) with topic 2.7 (configure SNMPv3, NETCONF, RESTCONF, secure syslog and authenticated NTP). The examples use R1, a Catalyst 8000 router on IOS XE 17.15, managed from the 10.20.0.0/24 management network.

<!-- section: telemetry-technologies | objectives: 2.2.1 -->
## Security monitoring and telemetry technologies

| Technology | What it delivers | Direction and transport | Security use |
| --- | --- | --- | --- |
| SNMP | Counters and status from MIBs (polling); traps and informs on events | Manager polls the agent on UDP 161; notifications go to UDP 162 | Interface errors, CPU, configuration-change and authentication-failure notifications |
| Syslog | Event messages with a severity from 0 (emergencies) to 7 (debugging) | Device pushes to a collector: UDP 514 by default, TLS on TCP 6514 for secure syslog | Logins, ACL hits, port security violations, configuration changes |
| NetFlow v9 / IPFIX | Flow records: who talked to whom, when, how much, on which ports | Exporter pushes to a collector; IPFIX uses port 4739 (4740 when secured) | Scans, data exfiltration volumes, command-and-control beacons, lateral movement |
| Model-driven telemetry | YANG-modeled operational data streamed periodically or on change | Dial-in (the collector subscribes) or dial-out (the device connects to the receiver, gRPC) | Near-real-time state at scale, without polling |
| Packet capture, SPAN | Full packets | Copy of traffic to an analyzer or IDS | Payload evidence, signatures; costly to store |

Flow telemetry answers "who talked to whom" without payload; syslog answers "what happened on this device"; SNMP answers "how much and in what state"; packet capture answers "what exactly was sent". A traffic surge on one interface is visible in SNMP counters, but only flow records say which host sent it.

**IPFIX** (RFC 7011) is the IETF standard built from NetFlow v9 (RFC 3954): both are template-based, so the exporter first sends a template (an ordered list of field types and lengths), then data records that follow it. IPFIX collectors listen on SCTP, TCP or UDP port 4739, and port 4740 for TLS or DTLS sessions.

**Cisco Secure Network Analytics** (formerly Stealthwatch) consumes NetFlow, IPFIX and sFlow. Its required components are the Manager, the Flow Collector and the flow rate license; the Flow Sensor, the Cisco Telemetry Broker and the Data Store are optional. It baselines normal behavior and flags deviations such as command-and-control traffic or ransomware spreading. Its encrypted traffic analysis detects threats inside encrypted traffic **without decryption** and checks cryptographic compliance.

> **Exam trap.** SNMP traps are not acknowledged; informs are acknowledged and resent, so they are more reliable. And NetFlow carries no payload: a question that needs the content of a packet calls for a packet capture, not flow records.

<!-- section: model-driven-telemetry | objectives: 2.2.1, 2.7.1 -->
## Model-driven telemetry

Model-driven telemetry streams YANG-modeled data to a collector. A **dial-in** (dynamic) subscription is created by a collector over NETCONF or gNMI and lives as long as that session. A **configured** (dial-out) subscription is defined on the device, which opens the connection to the receiver over gRPC. This Cisco example streams memory statistics every 60 seconds (periods are in hundredths of a second):

```text
telemetry ietf subscription 101
  encoding encode-kvgpb
  filter xpath /memory-ios-xe-oper:memory-statistics/memory-statistic
  stream yang-push
  update-policy periodic 6000
  source-vrf Mgmt-intf
  receiver ip address 10.28.35.45 57555 protocol grpc-tcp
```

`grpc-tcp` sends the stream in clear text. For a protected stream, use the `grpc-tls` receiver protocol with a TLS profile; the host part of the receiver must then match the distinguished name of the receiver's certificate. An on-change update policy sends data only when it changes. Check with `show telemetry ietf subscription all` and `show telemetry receiver all`.

<!-- section: snmpv3 | objectives: 2.7.1 -->
## SNMPv3

SNMPv1 and v2c authenticate with a community string sent in clear text. SNMPv3 adds users and three security levels:

| Level | Authentication | Encryption |
| --- | --- | --- |
| `noAuthNoPriv` (keyword `noauth`) | Username match only | None |
| `authNoPriv` (keyword `auth`) | HMAC with MD5, SHA or SHA-2 | None |
| `authPriv` (keyword `priv`) | HMAC with MD5, SHA or SHA-2 | DES, 3DES or AES 128 or 192 (AES 256 is in the syntax, but Cisco's 17.x guide states that such users do not persist or function) |

A **view** limits the OIDs, a **group** sets the security level and the read, write and notify views, a **user** belongs to a group and carries the keys:

```text
R1(config)# ip access-list standard NMS
R1(config-std-nacl)# permit host 10.20.0.10
R1(config-std-nacl)# exit
R1(config)# snmp-server view NOC-VIEW 1.3.6.1.2.1 included
R1(config)# snmp-server group NOC-GROUP v3 priv read NOC-VIEW access NMS
R1(config)# snmp-server user nocuser NOC-GROUP v3 auth sha-2 256 Auth-Pa55w0rd priv aes 128 Priv-Pa55w0rd
R1(config)# snmp-server host 10.20.0.10 version 3 priv nocuser
R1(config)# snmp-server enable traps
```

The group has no write view, so the NMS can read but not change the configuration; the standard ACL `NMS` limits who may query. SNMP attaches only standard ACLs. A forgotten SNMPv3 password cannot be recovered: the user must be configured again. SHA-2 user authentication exists from IOS XE 17.10.1a and supports only AES for privacy. Informs need more than traps: the remote engine ID (`snmp-server engineID remote`) must be configured before the remote user, because it is used to compute the authentication and privacy digests.

Since IOS XE 17.11.1a, MD5 authentication and DES or 3DES encryption are refused for SNMP users by default (field notice FN72509): after an upgrade, users that still use them are disabled, and polling, traps and informs stop. Find them with `show snmp user`:

```text
R1# show snmp user
User name: legacyuser
Authentication Protocol: MD5
Privacy protocol: None
Group name: LEGACY-GROUP
```

The fix is to recreate the user with `auth sha` or `auth sha-2` and `priv aes`. `crypto engine compliance shield disable` re-allows the weak algorithms after a reload, but Cisco calls it a last resort.

> **Exam trap.** `auth` means authenticated but readable: only `priv` (authPriv) encrypts the SNMP payload. And `noauth` in SNMPv3 is no better than a community string: a username match only.

<!-- section: netconf-restconf | objectives: 2.7.1 -->
## NETCONF, RESTCONF and APIs

| Interface | Enable with | Transport | Data |
| --- | --- | --- | --- |
| NETCONF | `netconf-yang` | SSH, port 830 by default | XML, YANG models |
| RESTCONF (RFC 8040) | `restconf` plus `ip http secure-server` | HTTPS; resources under `/restconf/data` | `application/yang-data+json` or `application/yang-data+xml` |

Both require a user with privilege level 15. If `aaa new-model` is configured, AAA authentication and authorization apply to these sessions as well, local or through TACACS+ or RADIUS. Each service also accepts a named ACL that limits its clients:

```text
R1(config)# aaa new-model
R1(config)# aaa authentication login default local
R1(config)# aaa authorization exec default local
R1(config)# username netops privilege 15 secret Api-Pa55w0rd
R1(config)# ip access-list standard MGMT-HOSTS
R1(config-std-nacl)# permit 10.20.0.0 0.0.0.255
R1(config-std-nacl)# exit
R1(config)# netconf-yang
R1(config)# netconf-yang ssh ipv4 access-list name MGMT-HOSTS
R1(config)# ip http secure-server
R1(config)# no ip http server
R1(config)# restconf
R1(config)# restconf ipv4 access-list name MGMT-HOSTS
```

Service-level ACLs must be named ACLs; numbered ones are not supported. `no ip http server` removes the clear-text HTTP server that RESTCONF does not need. Security appliance APIs follow the same rules: HTTPS only, a dedicated account with the least privilege, credentials kept out of scripts, and access only from management addresses.

> **Exam tip.** NETCONF problem, think SSH and TCP 830; RESTCONF problem, think HTTPS server, privilege 15 and the `restconf` command.

<!-- section: secure-syslog | objectives: 2.7.1 -->
## Secure syslog

Classic syslog over UDP has no confidentiality, integrity or authentication: messages can be read, forged or dropped. RFC 5425 maps syslog onto **TLS**, with TCP port 6514 as the default; both the sender and the receiver must implement certificate-based authentication, and mutual authentication is the recommended default.

TLS protects each hop between a sender and the next receiver: a relay that forwards the messages on over UDP removes the protection for the rest of the path.

On IOS XE, the device needs a trustpoint holding the CA that signed the syslog server's certificate. Cisco's TLS syslog tech note (written for SD-WAN IOS XE routers) defines a TLS profile with `logging tls-profile SYSLOG-TLS` (in it, `tls-version TLSv1.2` pins the version), points the server to it with `logging host 10.20.0.50 transport tls profile SYSLOG-TLS`, and sets `logging source-interface` so that messages leave from a fixed address the server expects; `service timestamps log datetime msec` adds precise timestamps for correlation.

On Cisco Secure Firewall (FTD), syslog uses UDP 514 by default; for TCP, port 1470 must be configured by hand. **Enable Secure Syslog** encrypts the connection with TLS over TCP, requires TCP with a port from 1025 to 65535 and the certificate needed to talk to the server uploaded on the device, supports one-way TLS, and is not supported on the device management interface.

<!-- section: ntp-authentication | objectives: 2.7.1 -->
## NTP with authentication

Logs, certificates, Kerberos tickets and one-time passwords all depend on correct time. An attacker who feeds a device false time can make certificates look expired or valid and break event correlation. NTP authentication makes the device synchronize only with sources that prove knowledge of a trusted key:

```text
R1(config)# ntp authentication-key 1 hmac-sha2-256 N7p-K3y-2026
R1(config)# ntp authenticate
R1(config)# ntp trusted-key 1
R1(config)# ntp server 10.20.0.123 key 1
```

| Command | Role |
| --- | --- |
| `ntp authentication-key` | Defines a key: `md5`, `cmac-aes-128`, `hmac-sha1`, `hmac-sha2-256`, or `sha1`/`sha2` for chrony and ntpd interoperability |
| `ntp authenticate` | Turns authentication on |
| `ntp trusted-key` | Marks the keys this device accepts from a time source |
| `ntp server ... key` | Uses that key toward the server |

All four are needed: a key that is defined but not trusted, or a server configured without `key`, leaves the device unsynchronized. `show ntp associations detail` marks an association `authenticated` and names its `authtype`; `show ntp status` shows whether the clock is synchronized and its stratum. IOS XE runs NTP version 4 by default. `ntp access-group` restricts who may use the device's NTP service, from `peer` (full access) through `serve` and `serve-only` to `query-only`.

> **Exam trap.** `ntp authenticate` alone changes nothing visible until keys are trusted and tied to servers. Cisco calls the scheme "encrypted NTP authentication", but its purpose is to prove the source of time: a key-based cryptographic checksum travels in each NTP packet, and packets without a matching trusted key are ignored.

<!-- section: key-points -->
## Key points

- SNMP: polling UDP 161, notifications UDP 162, informs acknowledged; syslog: events by severity 0 to 7; NetFlow v9 and IPFIX: template-based flow records, IPFIX port 4739 (4740 secured); model-driven telemetry: YANG data, dial-in or dial-out over gRPC.
- Secure Network Analytics (formerly Stealthwatch) baselines flows; its encrypted traffic analysis finds threats without decryption.
- SNMPv3: `noauth`, `auth`, `priv`; only `priv` encrypts; IOS XE 17.11.1a and later refuse MD5, DES and 3DES users by default.
- NETCONF over SSH 830, RESTCONF over HTTPS (`ip http secure-server`), privilege 15, named service-level ACLs.
- Secure syslog: TLS, TCP 6514, certificates on both sides, protection hop by hop; FTD secure syslog needs TCP.
- SNMPv3 informs need the remote engine ID; avoid AES 256 users on IOS XE 17.x.
- NTP authentication: key, `ntp authenticate`, `ntp trusted-key`, `ntp server ... key`.
