IOS AAA decides who may log in to a router, what they may do once connected and what is recorded about it, using TACACS+ servers, RADIUS servers and the local user database, in the order that **method lists** define. ENARSI tests AAA as a troubleshooting topic: an administrator is locked out, lands at the wrong privilege level, cannot run configuration commands, or is authenticated by the wrong source; a server is reachable but ignores the router; a backup method is never used. The key to most items is the difference between a method that **fails** and a method that returns an **error**.

<!-- section: aaa-method-lists | objectives: 3.1.1 -->
## How method lists choose a method

`aaa new-model` enables AAA. From then on, authentication, authorization and accounting each use method lists:

```text
R1(config)# aaa new-model
R1(config)# aaa authentication login VTY-AUTH group ADMIN-TAC local
R1(config)# aaa authentication login CON-AUTH local
R1(config)# line vty 0 15
R1(config-line)# login authentication VTY-AUTH
R1(config-line)# exit
R1(config)# line console 0
R1(config-line)# login authentication CON-AUTH
```

| Rule | Detail |
| --- | --- |
| `default` list | Applied automatically to every line and interface that has no named list |
| Named list | Does nothing until it is applied (`login authentication VTY-AUTH` on the lines); it then overrides the default list there |
| Order | Methods are tried left to right |
| Next method | Used **only when the previous one returns an ERROR**: no response from the server or servers |
| FAIL | The server or the local database answers and denies the user: the process stops, no other method is tried |
| Limit | Up to 250 AAA method lists |

| Login method | Meaning |
| --- | --- |
| `group tacacs+` / `group radius` | All configured TACACS+ or RADIUS servers |
| `group ADMIN-TAC` | A server group defined with `aaa group server tacacs+` or `aaa group server radius` |
| `local` / `local-case` | Local username database; `local-case` makes usernames case-sensitive |
| `enable` | The enable password or secret |
| `line` | The line password |
| `none` | Always succeeds: Cisco says to use it only as a last backup method |

In a server group, servers are tried in the order configured: a second server is a failover for the first, not a second opinion. The same ERROR rule applies to servers inside a group.

> **Exam trap.** "The TACACS+ server is up, the administrator types the local password and is refused": expected. The server answered (FAIL), so `local` is never consulted. `local` after a server group is a fallback for unreachable servers, not for unknown users.

<!-- section: aaa-servers | objectives: 3.1.1 -->
## TACACS+ and RADIUS servers and groups

```text
R1(config)# tacacs server ISE-1
R1(config-server-tacacs)# address ipv4 10.9.9.10
R1(config-server-tacacs)# key T4c-Sh4red-K3y
R1(config-server-tacacs)# exit
R1(config)# aaa group server tacacs+ ADMIN-TAC
R1(config-sg-tacacs+)# server name ISE-1
R1(config-sg-tacacs+)# ip tacacs source-interface Loopback0
R1(config-sg-tacacs+)# exit
R1(config)# radius server ISE-RAD
R1(config-radius-server)# address ipv4 10.9.9.11 auth-port 1812 acct-port 1813
R1(config-radius-server)# key R4d-Sh4red-K3y
R1(config-radius-server)# exit
R1(config)# aaa group server radius ADMIN-RAD
R1(config-sg-radius)# server name ISE-RAD
R1(config-sg-radius)# ip radius source-interface Loopback0
```

| Item | TACACS+ | RADIUS |
| --- | --- | --- |
| Transport | TCP, server port 49 (RFC 8907) | UDP; RFC 2865 assigns 1812 (authentication), RFC 2866 1813 (accounting); 1645 and 1646 are the old ports |
| Protection | The whole packet body is protected with the shared key (Cisco says encrypted, RFC 8907 says obfuscated) | The password is hidden with the shared key |
| Functions | Authentication, authorization and accounting are separate; per-command authorization | Authentication and authorization combined |
| Timeout | `tacacs-server timeout` default 5 seconds; per-server `timeout` overrides it | `radius-server timeout` and `retransmit`, or per server |
| Options | `single-connection` keeps one TCP session open (the daemon must support it) | Dead-server detection: `radius-server deadtime minutes` and `radius-server dead-criteria time seconds tries n` |

Points that break AAA without any error on the router:

- **Ports.** The Catalyst 9300 IOS XE 17.15 guide gives 1645 and 1646 as the defaults of `address ipv4 ... auth-port ... acct-port`, while current servers listen on 1812 and 1813: set the ports explicitly and make them match the server.
- **Source address.** The server accepts requests only from a known network device address. `ip tacacs source-interface` or `ip radius source-interface`, globally or inside the server group (the group setting wins), pins the address to a loopback.
- **Shared key.** It must be identical on the router and on the server's network device entry.
- **Dead servers.** A RADIUS server is marked dead only if `radius-server deadtime` is configured; both the time and the tries criteria must be met, and only retransmissions count. A dead server is skipped immediately for the deadtime, so the next server or method answers faster.

> **Exam tip.** Per-command authorization and command accounting for administrators point to TACACS+. Network access for users and endpoints points to RADIUS.

<!-- section: aaa-local-database | objectives: 3.1.1 -->
## The local database as primary method and fallback

```text
R1(config)# username netadmin privilege 15 algorithm-type scrypt secret Adm1n-Pa55
R1(config)# username helpdesk privilege 1 algorithm-type scrypt secret H3lp-Pa55
R1(config)# aaa authentication enable default group ADMIN-TAC enable
```

| Design rule | Why |
| --- | --- |
| Keep at least one local user with privilege 15 and `local` last in the login list | When every server is unreachable (ERROR), the local database still lets an administrator in |
| Give the console its own list (`CON-AUTH local`) | The `default` list applies to the console too: a server-only default list can lock out the console during a WAN outage |
| `privilege 15` on the username | The level that local EXEC authorization (`aaa authorization exec ... local`) gives this user |
| `enable` as last method for `aaa authentication enable` | Keeps the enable secret usable when the servers are unreachable |
| Avoid `none` | Any user is accepted when the previous methods error out |

Cisco documents one mixed-source case: with `aaa authentication login default group radius local` and `aaa authorization exec default group radius local`, EXEC authorization using RADIUS fails for a user authenticated by the local database, because no data was saved from a RADIUS authentication. The method list then uses the local database to find an autocommand; if there is none, the user becomes the EXEC user. Authentication source and authorization source must make sense together.

> **Exam trap.** A local fallback only helps if it can actually be reached: `group ADMIN-TAC local` with no local user defined, or a console bound to a server-only `default` list, still locks administrators out during a server outage.

<!-- section: aaa-authorization-accounting | objectives: 3.1.1 -->
## Authorization and accounting

```text
R1(config)# aaa authorization exec VTY-AUTH group ADMIN-TAC local
R1(config)# aaa authorization commands 15 VTY-AUTH group ADMIN-TAC local
R1(config)# aaa accounting exec default start-stop group ADMIN-TAC
R1(config)# aaa accounting commands 15 default start-stop group ADMIN-TAC
R1(config)# line vty 0 15
R1(config-line)# authorization exec VTY-AUTH
R1(config-line)# authorization commands 15 VTY-AUTH
```

| Authorization type | Controls |
| --- | --- |
| `exec` | Whether a shell starts, and attributes such as the privilege level and autocommands returned by the server |
| `commands level` | Each EXEC command of that level, configuration commands included, is sent to the server before it runs |
| `config-commands` | Per the IOS XE 17 configuration guide, command authorization covers global configuration commands too, and `no aaa authorization config-commands` stops it |
| `console` | AAA authorization is **disabled on the console by default**; `aaa authorization console` enables it |

| Method | Behaviour |
| --- | --- |
| `group ...` | The server decides, from the user's attribute-value pairs |
| `local` | The `username` entries decide (a limited set of functions) |
| `if-authenticated` | Any authenticated user gets the function |
| `none` | No authorization on that line |
| No default authorization list | Local authorization takes place by default |

Accounting records are `start-stop` (record at start and end) or `stop-only`; `exec`, `commands level` and `system` choose what is recorded. If no default accounting list is defined, no accounting takes place on lines without a named list.

> **Exam trap.** "The TACACS+ profile gives privilege 15, yet the administrator lands at `R1>`": EXEC authorization is not configured (or not applied to the VTY lines), so the privilege attribute from the server is never requested.

<!-- section: aaa-troubleshooting | objectives: 3.1.1 -->
## Troubleshooting AAA

| Command | Shows |
| --- | --- |
| `show aaa servers` | Each server's state and the number of packets sent and received |
| `show tacacs` | TACACS+ server statistics |
| `show aaa dead-criteria` | The dead criteria used for a RADIUS server |
| `debug aaa authentication` | Which method list was picked and which methods were tried |
| `debug aaa authorization` | The attribute-value pairs sent and the final status |
| `debug radius`, `debug aaa accounting` | Protocol exchanges and accounting records |
| `test aaa group ADMIN-RAD user1 Pa55 new-code` | Sends a test RADIUS request from the router |

Administrators report that VTY logins ignore the TACACS+ servers:

```text
R1# debug aaa authentication
Dec 15 09:12:40.805 UTC: AAA/BIND(0000000F): Bind i/f
Dec 15 09:12:40.805 UTC: AAA/AUTHEN/LOGIN (0000000F): Pick method list 'default'
```

The login used the `default` list, not `VTY-AUTH`: `login authentication VTY-AUTH` is missing on the lines the session arrived on (for example, configured on `line vty 0 4` while the session used line 5 or above).

Another administrator authenticates successfully, but the session closes at once:

```text
R1# debug aaa authorization
2:23:21: AAA/AUTHOR (0): user='netops1'
2:23:21: AAA/AUTHOR (0): send AV service=shell
2:23:21: AAA/AUTHOR (0): send AV cmd*
2:23:21: AAA/AUTHOR (342885561): Method=TACACS+
2:23:21: AAA/AUTHOR/TAC+ (342885561): user=netops1
2:23:21: AAA/AUTHOR/TAC+ (342885561): send AV service=shell
2:23:21: AAA/AUTHOR/TAC+ (342885561): send AV cmd*
2:23:21: AAA/AUTHOR (342885561): Post authorization status = FAIL
```

EXEC (shell) authorization went to TACACS+ and the server refused it: the fix is on the server (the user's shell authorization), not in a router fallback, because a refusal is a FAIL.

| Symptom | Cause |
| --- | --- |
| Nobody can log in after `aaa new-model`, servers unreachable | Server-only method list, no `local` fallback or no local user |
| Local password refused while servers are up | Expected: FAIL stops the list |
| Server never sees the requests, or logs an unknown client | Routing to the server, filtered TCP 49 or UDP 1812/1645, wrong source address (`source-interface`) |
| RADIUS works on one router, not on another | Port mismatch (1645/1646 versus 1812/1813) or shared key |
| Users land at user EXEC | No `aaa authorization exec`, or no privilege attribute in the server profile |
| Configuration commands rejected, show commands work | `aaa authorization commands 15` with the server denying them, or no fallback when the server is down |
| Console login asks for a server account | The `default` list also governs the console |
| No accounting records | No accounting list for that type, or the list is not applied |

<!-- section: key-points -->
## Key points

- `aaa new-model`, then method lists: `default` applies everywhere a named list is not applied; named lists need `login authentication` or `authorization` on the line.
- Next method only on ERROR (no response); a FAIL (rejection) ends the process. Servers in a group are tried in configuration order.
- TACACS+: TCP 49, whole packet body protected with the key, separate AAA, per-command authorization, timeout default 5 seconds. RADIUS: UDP 1812/1813 (old 1645/1646, still the default port values in Cisco's 9300 guide), password hidden, authentication and authorization combined.
- Match key, ports and source address (`ip tacacs source-interface`, `ip radius source-interface`) with the server.
- RADIUS dead detection needs `radius-server deadtime`; `dead-criteria` time and tries must both be met.
- Keep a privilege 15 local user, `local` last, a separate console list, and avoid `none`.
- EXEC authorization delivers the privilege level; console authorization is off by default; no default accounting list means no accounting.
- Debug with `debug aaa authentication` (method list picked), `debug aaa authorization` (status PASS or FAIL); check `show aaa servers`.
