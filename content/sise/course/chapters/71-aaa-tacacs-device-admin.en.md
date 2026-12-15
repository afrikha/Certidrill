Topic 7.1 asks you to describe the AAA protocols, RADIUS and TACACS+, and topic 7.2 to configure TACACS+ device administration with Cisco ISE 3.5: who may log in to a switch or router, at which privilege level, which commands each administrator may run, and how every session and command is recorded. Exam items ask why a command is refused, why a user lands at the wrong privilege level, or what records the commands typed. Examples use switch SW1 and the PSN ISE-PSN1 (10.10.10.21).

<!-- section: radius-vs-tacacs | objectives: 7.1.1 -->
## RADIUS and TACACS+ compared

| Item | RADIUS | TACACS+ |
| --- | --- | --- |
| Standard | RFC 2865 (authentication and authorization), RFC 2866 (accounting) | RFC 8907 |
| Transport | UDP; 1812 authentication, 1813 accounting (early deployments used 1645) | TCP, server port 49 |
| What is protected | Only the User-Password attribute is hidden (MD5-based method); other attributes are in clear | The whole packet body is obfuscated with the shared secret |
| AAA structure | Authentication and authorization combined: the Access-Accept carries the configuration for the service | Authentication, authorization and accounting are separate exchanges ("a suite of three protocols") |
| Per-command control | Cisco's RADIUS implementation does not support command accounting | Command authorization (one request per command) and command accounting |
| Typical ISE use | Network access: 802.1X, MAB, web authentication, VPN | Device administration: logins to network devices and the commands typed |

RFC 8907 calls the body protection **obfuscation**, not encryption: it does not meet modern standards for integrity or privacy. Cisco IOS XE documentation still says TACACS+ exchanges are "encrypted"; the ISE 3.5 guide notes that RADIUS and TACACS+ rely on MD5 and offers IPsec between the network device and ISE for stronger protection. ISE 3.5 also accepts **TACACS+ over TLS** (TLS 1.3, RFC 9887) on port **6049**; the IOS XE 17.18 client (`tls` under `tacacs server`) defaults to port **2083**, so Cisco's example sets `tls port 6049` on the device.

> **Exam trap.** "Encrypts the entire payload" is the classic TACACS+ answer in a RADIUS versus TACACS+ comparison, and "encrypts only the password" is RADIUS. The RFC 8907 nuance (obfuscation, not real encryption) is why TACACS+ belongs on a protected management network or over TLS.

<!-- section: tacacs-protocol | objectives: 7.1.1 -->
## How a TACACS+ session works

| Exchange | Packets | Results |
| --- | --- | --- |
| Authentication | START from the client, REPLY from the server, CONTINUE from the client, repeated as needed | PASS, FAIL, ERROR, plus prompts such as GETUSER and GETPASS |
| Authorization | One REQUEST and one RESPONSE | PASS_ADD (authorized; returned arguments added), PASS_REPL (client uses the returned arguments instead of its own), FAIL, ERROR |
| Accounting | One REQUEST and one REPLY | Record flags START, STOP or WATCHDOG (update) |

Authorization arguments are attribute-value pairs: `service=shell`, `cmd=`, `cmd-arg=`, `priv-lvl=`, `acl=`, `autocmd=`... An `=` separator marks a **mandatory** argument and `*` an **optional** one. For **session-based shell authorization** (the EXEC login) the `cmd` argument is empty and the server returns the session attributes, such as `priv-lvl`. For **command-based authorization**, the device sends one request per command with `cmd` set to the command name and each argument in `cmd-arg`.

The IOS XE switch receives **ACCEPT**, **REJECT**, **ERROR** or **CONTINUE** (prompt for more information). ERROR (server or network problem) makes the switch try the next method of the method list; REJECT stops the process. With **single connection mode**, negotiated by a flag, one TCP connection carries many sessions.

<!-- section: ise-device-admin | objectives: 7.2.1 -->
## Enabling device administration in ISE

TACACS+ needs a **Device Administration license**; the Work Centers > Device Administration menu appears only when it is installed.

| Step | Where | Key facts |
| --- | --- | --- |
| Enable the service on PSNs | Administration > System > Deployment > node > **Enable Device Admin Service**, or Work Centers > Device Administration > Overview > Deployment | Disabled by default (None); All Policy Service Nodes or Specific Nodes; up to four TACACS ports, default 49; TACACS over TLS port 6049, disabled by default |
| Add the network device | Work Centers > Device Administration > Network Resources > Network Devices | **TACACS Authentication Settings** with the shared secret; an old secret can be retired for 1 to 99 days while the new one is active; **Enable Single Connect Mode** (Legacy Cisco Devices or TACACS+ Draft Compliance Single Connect Support) |
| Group devices | Network Device Groups (Device Type, Location) | Used as policy set conditions, for example `DEVICE:Device Type EQUALS All Device Types#IOS XE` |
| Identities | Internal users and groups, or an external store such as an Active Directory join point | Internal users can have a separate **enable password** |
| Build results and policy | Policy Elements > Results (TACACS Profiles, TACACS Command Sets, Allowed Protocols); Device Admin Policy Sets | See the next sections |

A **device admin policy set** is either **Regular** (an authentication rule table and an authorization rule table, each with exceptions) or **Proxy Sequence** (requests sent to remote TACACS+ servers). PAP/ASCII, CHAP and MS-CHAPv1 for TACACS+ are allowed under Work Centers > Device Administration > Policy Elements > Results > Allowed Protocols (with FIPS mode, only Default Device Admin can be used). An **authorization rule** returns **one shell profile and any number of command sets**.

> **Exam trap.** A network device defined with RADIUS settings only is not enough: enable its **TACACS Authentication Settings** with the same shared secret as the device, and enable the Device Admin Service on the PSN the device queries.

<!-- section: profiles-command-sets | objectives: 7.2.1 -->
## TACACS profiles and command sets

A **TACACS profile** (shell profile) controls the login session. Its Task Attribute View offers common task types **Shell**, **Cisco WLC** (All, Monitor, Lobby, Selected tabs), **Cisco Nexus** (network role and VDC role: None, Operator, Administrator) and **Generic**, plus custom attributes; the Raw View accepts `attribute=value` (mandatory) and `attribute*value` (optional).

| Shell setting | Values | Meaning |
| --- | --- | --- |
| Default Privilege | 0 to 15, or an identity store attribute | Privilege level at login (the `priv-lvl` returned at EXEC authorization) |
| Maximum Privilege | 0 to 15 | Highest level reachable with enable authentication |
| Timeout, Idle Time | 0 to 9999 | Session and idle timers |

Access Control List, Auto Command (run at login) and No Escape complete the Shell task type.

A **TACACS command set** lists rules with a **Grant** (Permit, Deny or **Deny Always**), a **Command** and an **Argument**, plus the check box **Permit any command that is not listed below**.

| Matching rule | Detail |
| --- | --- |
| Command | Wildcards, case-insensitive: `?` matches exactly one existing character, `*` zero or more (`Sh??` matches `show`, `Sho??` does not) |
| Arguments | Unix regular expressions, position-significant; extra arguments in the request are ignored; an empty Argument matches all arguments |
| Within one set | Deny Always anywhere wins; otherwise the **first** matching line decides (Permit or Deny) |
| Across the rule's sets | Any set marked Deny Always denies; else any set marked Permit permits; else the command is denied, unless the unmatched-command check box permits it |

A full-access set is an empty set with the check box selected. A Cisco example pairs Default Privilege 15 with a set that permits only `show` and `exit`: the user reaches privileged EXEC, but every other command is refused:

```text
SW1#show running-config | include hostname
hostname SW1
SW1#configure terminal
Command authorization failed.
```

In ISE, the TACACS live log for that attempt fails with reason 13025, Command failed to match a Permit rule; check which command sets the authorization rule selected.

> **Exam trap.** Privilege level and command authorization are separate. Default Privilege 15 lets the session start in privileged EXEC; the command sets still decide each command. And a Deny in one set does not beat a Permit in another set of the same rule: only Deny Always does.

<!-- section: ios-xe-tacacs | objectives: 7.2.1 -->
## IOS XE configuration

TACACS+ and AAA are disabled by default; `aaa new-model` enables AAA. A configuration modeled on Cisco's IOS XE example for ISE:

```text
SW1(config)# aaa new-model
SW1(config)# tacacs server ISE-PSN1
SW1(config-server-tacacs)# address ipv4 10.10.10.21
SW1(config-server-tacacs)# key 0 Ex4mple-TAC-Key
SW1(config-server-tacacs)# single-connection
SW1(config-server-tacacs)# exit
SW1(config)# aaa group server tacacs+ ISE-TAC
SW1(config-sg-tacacs+)# server name ISE-PSN1
SW1(config-sg-tacacs+)# ip tacacs source-interface Loopback0
SW1(config-sg-tacacs+)# exit
SW1(config)# aaa authentication login default group ISE-TAC local
SW1(config)# aaa authentication login CONSOLE local
SW1(config)# aaa authentication enable default group ISE-TAC enable
SW1(config)# aaa authorization exec default group ISE-TAC local if-authenticated
SW1(config)# aaa authorization commands 1 default group ISE-TAC local if-authenticated
SW1(config)# aaa authorization commands 15 default group ISE-TAC
SW1(config)# aaa authorization config-commands
SW1(config)# aaa accounting exec default start-stop group ISE-TAC
SW1(config)# aaa accounting commands 1 default start-stop group ISE-TAC
SW1(config)# aaa accounting commands 15 default start-stop group ISE-TAC
SW1(config)# line console 0
SW1(config-line)# login authentication CONSOLE
```

| Command | Role |
| --- | --- |
| `aaa authentication login` | Who may log in; `default` applies to every line without a named list |
| `aaa authentication enable default` | Enable authentication against ISE, up to the Maximum Privilege |
| `aaa authorization exec` | Requests the shell profile at login: without it, the `priv-lvl` from ISE is never applied |
| `aaa authorization commands` `level` | Sends each command of that privilege level (0 to 15) to ISE |
| `aaa authorization config-commands` | Includes configuration-mode commands in command authorization (`no aaa authorization config-commands` stops it) |
| `aaa accounting exec` / `commands` `level` | EXEC session records and per-command records; `start-stop` or `stop-only` |

Method lists follow one rule: the next method is tried **only when the previous one does not respond** (ERROR); a REJECT from ISE or a local denial stops the list. `if-authenticated` grants the function to any authenticated user; with `none`, no authorization is performed. A **named** list does nothing until applied under the lines (`login authentication`, `authorization exec`, `authorization commands`); a `default` list applies wherever no named list is. AAA authorization is **disabled on the console by default**, which keeps console access usable during an outage.

Verify with `show tacacs`, `debug tacacs` and `debug aaa`.

> **Exam trap.** "The ISE shell profile sets privilege 15 but the administrator lands at the `>` prompt" means the device never asked for EXEC authorization: `aaa authorization exec` is missing, or a named list is not applied to the VTY lines. "The command set denies `reload` but the administrator can still reload" means command authorization for level 15 is not configured or not applied.

<!-- section: accounting-monitoring | objectives: 7.2.1 -->
## Accounting and monitoring

| Type | Records |
| --- | --- |
| EXEC | Start and stop of each terminal session (user, line, address, elapsed time) |
| Commands `level` | Each command of that privilege level with date, time and user; configuration commands included |

`start-stop` sends a start record at the beginning and a stop record at the end; `stop-only` only the stop record; with no default list and no applied named list, no accounting takes place. Command accounting needs TACACS+, since Cisco's RADIUS implementation does not support it.

| View | Path | Content |
| --- | --- | --- |
| TACACS Live Logs | Operations > TACACS > Live Logs (Primary PAN only) | Authentication and authorization events with Authentication Policy, Authorization Policy, Matched Command Set, Shell Profile, Failure Reason, network device and device port |
| Device administration reports | Work Centers > Device Administration > Reports, or Operations > Reports | Authentication Summary, TACACS Accounting, TACACS Authentication, TACACS Authorization, **TACACS Command Accounting**, Top N reports by failure reason, network device or user |

Work Centers > Device Administration > Settings holds the connection settings (timeouts, single connect support, authorization cache timeout, default 0 meaning disabled), password change control and the **session key assignment** that groups requests into one session (by default NAS-Address, Port, Remote-Address and User).

> **Exam tip.** "Prove which administrator changed the trunk configuration yesterday" is answered by TACACS+ command accounting (`aaa accounting commands 15 ... start-stop group`) and the TACACS Command Accounting report, not by authorization logs and not by RADIUS.

<!-- section: key-points -->
## Key points

- RADIUS: UDP 1812/1813, password hidden, authentication and authorization combined. TACACS+: TCP 49, body obfuscated, separate exchanges, per-command authorization and accounting; over TLS, ISE listens on 6049 while the IOS XE client defaults to 2083.
- Shell login sends an empty `cmd`; command authorization sends one request per command; `=` mandatory, `*` optional.
- ISE: Device Administration license, Device Admin Service enabled per PSN, TACACS settings and secret on the device, one shell profile plus command sets per rule.
- Default Privilege at login, Maximum Privilege for enable; first match per set, Deny Always beats everything.
- IOS XE needs exec and commands authorization for ISE results to apply; next method only on ERROR.
- Audit with TACACS Live Logs (Primary PAN) and the TACACS Command Accounting report.
