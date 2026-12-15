A device that forwards traffic securely can still be taken over through its own management plane. Topic 2.5 asks you to describe how CIS benchmarks turn hardening into a checklist for Cisco IOS XE and Cisco Secure Firewall Threat Defense (FTD); topic 2.6 asks you to troubleshoot the AAA that controls who manages those devices (TACACS+) and who connects to the network (RADIUS, 802.1X, MAB). The examples use R1 (IOS XE 17.15), the access switch SW1, and Cisco ISE at 10.9.9.10.

<!-- section: cis-benchmarks | objectives: 2.5.1 -->
## CIS benchmarks

The Center for Internet Security (CIS) publishes **CIS Benchmarks**: best practices for the secure configuration of a target system, written by volunteer subject matter experts and published once the benchmark community reaches consensus. They are distributed free of charge in PDF; Word and XML formats are for CIS SecureSuite members.

| Profile | Meaning |
| --- | --- |
| Level 1 | Base recommendations that can be implemented fairly promptly |
| Level 2 | "Defense in depth", for environments where security is paramount |
| STIG | Replaces the former Level 3 profile |

The CIS Cisco page lists, among others, benchmarks for **Cisco IOS XE 17.x**, IOS XE 16.x, IOS 17.x, IOS XR 7.x, NX-OS, ASA 9.x and **Cisco Firepower Threat Defense**. "Firepower" is the benchmark's own title; the product is now Cisco Secure Firewall Threat Defense. **CIS-CAT Pro Assessor** scans a device against a benchmark and reports its conformance, and **CIS Build Kits** apply benchmark settings.

A benchmark is used as a cycle: pick the benchmark that matches the platform and release, choose the profile, assess the current configuration (CIS-CAT or manual audit), remediate, document justified exceptions (for example SNMP kept because the NMS needs it), then reassess after every upgrade or change.

> **Exam trap.** A CIS benchmark is a configuration baseline, not a vulnerability scanner or a patch list: it does not tell you which CVEs affect the release. And Level 2 is not "the version for larger networks": it is the defense-in-depth profile for environments where security is paramount.

<!-- section: ios-xe-hardening | objectives: 2.5.1 -->
## Hardening Cisco IOS XE by plane

Cisco's hardening guide sorts controls by plane, a useful way to read a benchmark's recommendations. The **management plane** handles traffic sent to the device to manage it (SSH, SNMP); the **control plane** processes the protocols that keep the network running (routing, ARP); the **data plane** forwards traffic through the device.

| Plane | Typical controls |
| --- | --- |
| Management | SSH version 2 only and `transport input ssh` on VTY lines; `exec-timeout`; `enable secret`; AAA with TACACS+ and a local fallback; SNMPv3 `priv` instead of communities; authenticated NTP; logging to a remote server with timestamps; unused services off (`no ip http server`, `no service pad`, `no ip bootp server`, `no cdp run` where CDP is not needed); Management Plane Protection |
| Control | Control plane policing (CoPP) to rate-limit traffic punted to the CPU; routing protocol authentication |
| Data | Infrastructure ACLs that deny traffic to the device's own addresses except from trusted sources; disabling IP source routing, ICMP redirects and directed broadcasts |

```text
R1(config)# ip ssh version 2
R1(config)# line vty 0 4
R1(config-line)# transport input ssh
R1(config-line)# exec-timeout 10 0
```

Management Plane Protection, configured under `control-plane host` with `management-interface GigabitEthernet0/0/1 allow ssh https`, accepts management protocols only on the named interface. MPP, like Control Plane Protection (CPPr), is restricted to the IPv4 input path and does not filter IPv6: Cisco recommends CoPP in mixed IPv4/IPv6 environments. An infrastructure ACL such as `permit tcp host 10.20.0.10 any eq 22` followed by a deny to the infrastructure address space, applied on interfaces facing non-infrastructure devices, enforces the same idea in the data path.

> **Exam tip.** "Which plane?" questions: SSH, SNMP, syslog and AAA are management plane; routing adjacencies and CoPP are control plane; transit filtering is data plane.

<!-- section: ftd-hardening | objectives: 2.5.1 -->
## Hardening Cisco Secure Firewall Threat Defense

On FTD, the management center (FMC) pushes the equivalent settings through the threat defense **platform settings** policy. Benchmark-style checks map to them:

| Platform setting | Hardening point |
| --- | --- |
| SSH Access | Allow SSH only from listed hosts on listed interfaces; SSH is enabled by default on the Management interface, and this setting governs data interfaces; three failed SSH logins in a row end the connection |
| External Authentication | Authenticate management (CLI) users against LDAP or RADIUS instead of shared local accounts |
| SNMP | Use SNMPv3: FTD supports read-only users with 3DES or AES (DES is deprecated) |
| Syslog | Remote logging; secure syslog over TLS needs TCP |
| Time Synchronization | NTP (NTPv4), directly or through the FMC |
| UCAPL/CC Compliance | Common Criteria mode puts the device in a highly restricted security state |

> **Exam trap.** The FTD benchmark is checked against FTD platform settings and the FMC policies that deploy them, not against IOS XE commands: `transport input ssh` has no place on an FTD.

<!-- section: aaa-protocols | objectives: 2.6.1 -->
## TACACS+ and RADIUS

| Item | TACACS+ | RADIUS |
| --- | --- | --- |
| Typical use | Device administration: who manages R1, which commands they may run | Network access: 802.1X, MAB, VPN users |
| Transport | TCP port 49 (RFC 8907) | UDP 1812 authentication, 1813 accounting (older ports 1645 and 1646) |
| Protection | Whole body protected with the shared key | Only the password is hidden with the shared key |
| AAA functions | Separate authentication, authorization and accounting; per-command authorization | Authentication and authorization combined in the Access-Accept |

Cisco documentation says all TACACS+ exchanges are encrypted; RFC 8907 calls this protection **obfuscation**, says it does not meet modern security requirements, and requires TACACS+ to run over a network separated from other traffic. That is one more reason for a dedicated management network.

A Catalyst 9300 guide gives 1645 and 1646 as defaults of the `auth-port` and `acct-port` keywords in one step and 1812 and 1813 in another: set the ports explicitly so they match the server.

<!-- section: troubleshoot-device-aaa | objectives: 2.6.1 -->
## Troubleshooting device administration AAA

```text
R1(config)# aaa new-model
R1(config)# tacacs server ISE-1
R1(config-server-tacacs)# address ipv4 10.9.9.10
R1(config-server-tacacs)# key T4c-Sh4red-K3y
R1(config-server-tacacs)# exit
R1(config)# aaa group server tacacs+ ADMIN-TAC
R1(config-sg-tacacs+)# server name ISE-1
R1(config-sg-tacacs+)# ip tacacs source-interface Loopback0
R1(config-sg-tacacs+)# exit
R1(config)# aaa authentication login VTY-AUTH group ADMIN-TAC local
R1(config)# aaa authorization exec VTY-AUTH group ADMIN-TAC local
R1(config)# line vty 0 4
R1(config-line)# login authentication VTY-AUTH
R1(config-line)# authorization exec VTY-AUTH
```

A method list is tried left to right. The next method is used **only if the previous one does not respond** (an ERROR: server unreachable or timing out). If the server answers and rejects the user (a FAIL), the process stops: `local` is never consulted. TACACS+ and AAA are disabled by default.

| Symptom | Likely cause |
| --- | --- |
| Local password refused while the TACACS+ server is up | Expected: the server's reject is a FAIL |
| Nobody can log in when the server is down | No `local` method at the end of the list, or no local user |
| Server logs show no request, or an unknown device | Routing or a filter on TCP 49, or the request comes from an address the server does not know: fix it with `ip tacacs source-interface` |
| Server logs a bad secret | Shared key differs between R1 and the server's device entry |
| User authenticates but lands in user EXEC | No `aaa authorization exec` applied to the line, so the privilege level from the server is never requested |
| Named list ignored | `login authentication VTY-AUTH` missing on the lines used; the `default` list applies |

Verify with `show tacacs` (server statistics), `show aaa servers` (status and packet counts) and `debug aaa authentication` (which method list was picked and which methods were tried).

> **Exam trap.** A local fallback is for unreachable servers, not for unknown users. To keep the console usable during a server outage, give it its own list with `local`.

<!-- section: troubleshoot-network-aaa | objectives: 2.6.1 -->
## Troubleshooting network access AAA

SW1 authenticates endpoints with 802.1X, and with MAB for devices that have no supplicant:

```text
SW1(config)# aaa new-model
SW1(config)# aaa authentication dot1x default group radius
SW1(config)# aaa authorization network default group radius
SW1(config)# dot1x system-auth-control
SW1(config)# interface GigabitEthernet1/0/10
SW1(config-if)# switchport mode access
SW1(config-if)# authentication port-control auto
SW1(config-if)# dot1x pae authenticator
SW1(config-if)# mab
```

| Point | Behavior |
| --- | --- |
| Global switch | Without `dot1x system-auth-control`, 802.1X is not enabled even if interfaces are configured |
| Device tracking | On the Catalyst 9300 (17.15 guide), SISF-based device tracking must be enabled to use 802.1X authentication, and it is disabled by default |
| Port state | Ports are force-authorized by default: traffic flows without authentication until `authentication port-control auto` |
| MAB | Used when 802.1X times out waiting for EAPOL (Cisco pages give different default timer values, so do not rely on one); `authentication order mab dot1x` changes the order |
| Authorization | `aaa authorization network` is needed to apply a VLAN or an ACL returned by RADIUS |
| Server down | Critical (inaccessible) authentication bypass can authorize the port in a critical VLAN with `authentication event server dead action` |
| Dead detection | A RADIUS server is marked dead only if `radius-server deadtime` is configured, and when both the `dead-criteria` time and tries conditions are met |

On the switch, `show authentication sessions interface GigabitEthernet1/0/10` shows the method (dot1x or mab) and the authorization result; `show aaa servers` and `show aaa dead-criteria` show the server state; `debug radius` shows the exchange. `test aaa group RAD-GRP user1 Pa55 new-code` sends a test request from the device to a server group and shows whether the user was accepted or rejected (a reject still proves the server is reachable). Cisco tech notes show it working for TACACS+ groups as well as RADIUS groups. Cisco also calls the utility deprecated: on Catalyst 9000 switches it is a hidden command that prints a `%PARSER-5-HIDDEN` warning, so use it for a quick reachability check, not as a supported tool.

On ISE, the RADIUS Live Logs give a failure reason for each attempt:

| ISE failure reason | Meaning and fix |
| --- | --- |
| 11007 Could not locate Network Device or AAA Client | The request comes from an address that ISE does not have as a network device: add the device with the address its requests use |
| 22040 Wrong password or invalid shared secret | Wrong credentials, or a RADIUS shared secret that differs between the switch and ISE |
| 22056 Subject not found in the applicable identity store(s) | The user or endpoint is unknown to the identity sources the policy checks |

> **Exam trap.** A request that never reaches ISE (routing, ACL, UDP port, wrong server address) leaves no failure reason in ISE at all. When ISE logs a failure reason, the request arrived, and the reason says which side to fix: the device entry (11007), the secret or password (22040), or the identity store (22056).

<!-- section: key-points -->
## Key points

- CIS Benchmarks: consensus-based secure configuration guidelines; Level 1 base, Level 2 defense in depth, STIG profile replaces Level 3; CIS-CAT Pro assesses conformance; benchmarks exist for IOS XE 17.x and Firepower Threat Defense (now Cisco Secure Firewall Threat Defense).
- Harden by plane: management (SSH v2, AAA, SNMPv3, NTP authentication, MPP), control (CoPP), data (infrastructure ACLs); MPP and CPPr do not filter IPv6, so use CoPP in dual-stack networks; on FTD through platform settings.
- TACACS+: TCP 49, separate AAA, per-command authorization, obfuscated body (RFC 8907). RADIUS: UDP 1812/1813, password hidden, network access.
- Next method only on ERROR; a reject (FAIL) stops the list.
- 802.1X needs `dot1x system-auth-control`, `authentication port-control auto`, SISF-based device tracking (Catalyst 9300) and `aaa authorization network` for VLAN or ACL assignment; MAB after 802.1X times out. `test aaa group` works for RADIUS and TACACS+ but is deprecated.
- ISE 11007: unknown network device; 22040: wrong password or shared secret; 22056: subject not found.
