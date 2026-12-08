Device access control decides who can open a session on a router or switch, from where, and what that person may type once connected. ENCOR tests two layers: the **local** layer (privilege levels, password types, console and VTY lines, the local user database) and the **AAA** layer, where TACACS+ or RADIUS servers authenticate, authorize and account through method lists. Questions show a configuration and ask which credential is checked, which method is used when a server is down, why an administrator lands at the wrong prompt or is locked out.

<!-- section: privilege-passwords | objectives: 5.1.1 -->
## Privilege levels and password types

IOS XE has 16 privilege levels, 0 to 15. By default only two are used: **level 1** (user EXEC, `R1>`) and **level 15** (privileged EXEC, `R1#`). The levels in between are empty until commands are moved into them.

```text
R1(config)# enable algorithm-type scrypt secret En4ble-Pa55
R1(config)# privilege exec level 5 clear counters
R1(config)# enable secret level 5 L5-Pa55
R1(config)# end
R1> enable 5
Password:
R1# show privilege
```

| Item | Rule |
| --- | --- |
| `enable secret` | Hashed (non-reversible). If both are set, it takes precedence over `enable password` |
| `enable password` | Stored in clear text, or as type 7 with `service password-encryption`. Avoid it |
| Default level | `enable secret` and `enable password` protect level 15 unless `level` is given |
| `privilege exec level 5 clear counters` | Moves the command to level 5; users at level 5 or higher can run it |
| `enable 5` / `disable 1` | Move up to or down to a given level in the session |

When a command is set to a level, the commands whose syntax is a subset of it move too: setting `show ip traffic` to level 15 also sets `show` and `show ip` to level 15, unless they are set individually.

| Type | Meaning | Use |
| --- | --- | --- |
| 0 | Clear text | Only as input; never stored this way on a hardened device |
| 5 | MD5 hash | Legacy; Cisco asks to migrate type 5 secrets to type 8 or 9 |
| 6 | Reversible AES-128 encryption with a master key | For secrets the device must reuse in clear (for example TACACS+ and RADIUS keys): `key config-key password-encrypt` then `password encryption aes` |
| 7 | Weak reversible encoding from `service password-encryption` | Only hides passwords from casual view; the Catalyst 9300 guide says type 0 and 7 passwords used for administrator logins must be migrated to type 6 |
| 8 | PBKDF2 with SHA-256 (`algorithm-type sha256`) | Strong hash |
| 9 | scrypt (`algorithm-type scrypt`) | Recommended hash; a plain-text `secret` is stored as type 9 since IOS XE 16.10.1 |

> **Exam trap.** `service password-encryption` does not hash anything: it applies type 7, which is reversible. A `secret` is a hash; a `password` is reversible or clear, whatever the keyword after it.

<!-- section: lines-local-users | objectives: 5.1.1 -->
## Console and VTY lines with local users

Without AAA, each line chooses its authentication source with the `login` command.

```text
R1(config)# hostname R1
R1(config)# ip domain name example.com
R1(config)# crypto key generate rsa modulus 2048
R1(config)# ip ssh version 2
R1(config)# username netadmin privilege 15 algorithm-type scrypt secret Adm1n-Pa55
R1(config)# username helpdesk privilege 1 algorithm-type scrypt secret H3lp-Pa55
R1(config)# access-list 10 permit 10.10.10.0 0.0.0.255
R1(config)# line console 0
R1(config-line)# login local
R1(config-line)# exec-timeout 5 0
R1(config-line)# exit
R1(config)# line vty 0 15
R1(config-line)# login local
R1(config-line)# transport input ssh
R1(config-line)# access-class 10 in
R1(config-line)# exec-timeout 10 0
```

| Line command | Effect |
| --- | --- |
| `login` | Checks the line `password`; no username is asked |
| `login local` | Checks the local username database (`username ... secret ...`) |
| `transport input ssh` | Only SSH is accepted on the line; `transport input all` also accepts Telnet |
| `access-class 10 in` | Filters which **source addresses** may open a session on the line (standard or extended ACL). Cisco documents **numbered** ACLs here: the Catalyst 9300 guide says named ACLs cannot be applied to lines. IPv6 uses `ipv6 access-class` with a named IPv6 ACL |
| `exec-timeout 10 0` | Idle session timeout in minutes and seconds; the default is 10 minutes; `no exec-timeout` (shown as `exec-timeout 0 0`) removes it |
| `privilege level 15` (line mode) | Users of that line start at level 15 without typing `enable`; they can still move with `enable` and `disable` |
| `username ... privilege 15` | That user lands directly at `R1#`; level 1 users need the enable secret |

SSH needs a hostname, a domain name and an RSA key pair: generating the key enables the SSH server (`show ip ssh` shows the version and the default 120-second authentication timeout with 3 retries). On a switch, `line vty 0 15` covers sixteen sessions; the 9300 guide shows that up to 99 VTY lines (0 to 98) exist.

**Brute-force protection.** `login block-for` must come first: Cisco states that it must be issued before any other login command (`login delay`, `login quiet-mode access-class`...). It enables the login enhancements with a default one-second delay between attempts; `login delay seconds` sets a longer delay between successive login attempts. Here, three failures within 60 seconds block logins for 120 seconds:

```text
R1(config)# login block-for 120 attempts 3 within 60
R1(config)# end
R1# show login
A default login delay of 1 seconds is applied.
No Quiet-Mode access list has been configured.
All successful login is logged and generate SNMP traps.
All failed login is logged and generate SNMP traps.
Router enabled to watch for login Attacks.
If more than 2 login failures occur in 60 seconds or less, logins will be disabled for 120 seconds.
R1# configure terminal
R1(config)# login quiet-mode access-class 10
```

During quiet mode every Telnet and SSH login is refused. Without `login quiet-mode access-class`, no source is exempt; with it, the stations permitted by the ACL (here the management subnet) can still log in.

> **Exam trap.** `access-class` on a VTY line filters who may log in to the device; `ip access-group` on an interface filters traffic through it. And `access-class` matches the **source** of the session: a standard ACL is enough.

<!-- section: aaa-servers | objectives: 5.1.2 -->
## AAA servers: TACACS+ and RADIUS

`aaa new-model` turns on AAA. From then on lines no longer use `login` or `login local`: they use **method lists**. The device is a client of one or more servers (for example Cisco ISE) that share a key with it.

| Item | TACACS+ | RADIUS |
| --- | --- | --- |
| Transport | TCP, server port 49 (RFC 8907) | UDP; IANA ports 1812 authentication and 1813 accounting (RFC 2865, 2866); older servers use 1645 and 1646 |
| Protection | Whole packet body obfuscated with the shared key | Only the `User-Password` attribute is hidden |
| AAA separation | Authentication, authorization and accounting are separate exchanges | Authentication and authorization combined in the Access-Accept |
| Per-command authorization | Yes | No |
| Typical use | Administrators' device access | Network access (802.1X, VPN), also device login |

```text
R1(config)# aaa new-model
R1(config)# tacacs server ISE-1
R1(config-server-tacacs)# address ipv4 10.9.9.10
R1(config-server-tacacs)# key T4c-Sh4red-K3y
R1(config-server-tacacs)# exit
R1(config)# tacacs server ISE-2
R1(config-server-tacacs)# address ipv4 10.9.9.11
R1(config-server-tacacs)# key T4c-Sh4red-K3y
R1(config-server-tacacs)# exit
R1(config)# aaa group server tacacs+ ADMIN-TAC
R1(config-sg-tacacs+)# server name ISE-1
R1(config-sg-tacacs+)# server name ISE-2
R1(config-sg-tacacs+)# ip tacacs source-interface Loopback0
R1(config-sg-tacacs+)# exit
R1(config)# radius server ISE-RAD
R1(config-radius-server)# address ipv4 10.9.9.10 auth-port 1812 acct-port 1813
R1(config-radius-server)# key R4d-Sh4red-K3y
R1(config-radius-server)# exit
R1(config)# aaa group server radius NET-RAD
R1(config-sg-radius)# server name ISE-RAD
```

The RADIUS ports are set explicitly because older servers still listen on 1645 and 1646, and Cisco's Catalyst 9300 guide is not consistent about the default; make them match the server. Servers in a group are tried in the order listed when one does not answer. The **source interface** fixes the address the server sees, which must match the network device entry on the server; a loopback keeps it stable when a physical link fails. Check with `show aaa servers` (state, counters) and `show tacacs`.

> **Exam tip.** "Authorize each configuration command an administrator types and log it" means TACACS+. "Authenticate 802.1X endpoints" means RADIUS.

<!-- section: aaa-method-lists | objectives: 5.1.2 -->
## Method lists: authentication, authorization and accounting

A method list names the methods in order. The `default` list applies to every line without a named list; a named list applies only where a line references it.

```text
R1(config)# username netadmin privilege 15 algorithm-type scrypt secret Adm1n-Pa55
R1(config)# aaa authentication login VTY-AUTH group ADMIN-TAC local
R1(config)# aaa authentication login CONSOLE-AUTH local
R1(config)# aaa authentication enable default group ADMIN-TAC enable
R1(config)# aaa authorization exec VTY-AUTH group ADMIN-TAC local
R1(config)# aaa authorization commands 15 VTY-AUTH group ADMIN-TAC local
R1(config)# aaa accounting exec default start-stop group ADMIN-TAC
R1(config)# aaa accounting commands 15 default start-stop group ADMIN-TAC
R1(config)# line vty 0 15
R1(config-line)# login authentication VTY-AUTH
R1(config-line)# authorization exec VTY-AUTH
R1(config-line)# authorization commands 15 VTY-AUTH
R1(config-line)# exit
R1(config)# line console 0
R1(config-line)# login authentication CONSOLE-AUTH
```

| Method | Meaning |
| --- | --- |
| `group ADMIN-TAC`, `group tacacs+`, `group radius` | A server group (named, or all configured servers of that protocol) |
| `local` | The local username database |
| `enable` | The enable secret |
| `line` | The line password |
| `none` | Always succeeds; only as a last resort |
| `if-authenticated` (authorization) | Grants the function to any authenticated user |

The key behaviour: the next method is tried **only when the previous one returns an error** (no server answers). If a server answers and rejects the user, authentication fails and no other method is tried.

| Authorization type | What it controls |
| --- | --- |
| `exec` | Whether the user may start a shell, and attributes such as the privilege level returned by the server |
| `commands 15` | Each command of level 15 is sent to the server before it runs (TACACS+) |
| `config-commands` | Includes configuration-mode commands in command authorization; `no aaa authorization config-commands` stops it |
| `console` | AAA authorization on the console port is disabled by default; `aaa authorization console` enables it |

| Accounting record | Meaning |
| --- | --- |
| `start-stop` | A start record when the session or command begins, a stop record at the end |
| `stop-only` | Only the stop record |
| `exec` / `commands 15` / `system` | Shell sessions / commands at level 15 / system events such as reloads |

> **Exam trap.** "The TACACS+ servers are reachable, the administrator types the local password and is refused": expected. `local` after a server group is a fallback for unreachable servers, not a second chance after a rejection.

<!-- section: aaa-troubleshooting | objectives: 5.1.1, 5.1.2 -->
## Troubleshooting device access

| Symptom | Cause |
| --- | --- |
| Nobody can log in over SSH after `aaa new-model` and a server-only default list | Servers unreachable and no `local` method, or no local user: keep `local` last and keep a local admin |
| Login works, user lands at `R1>` instead of `R1#` | No `aaa authorization exec`, or the server does not return privilege 15; with local users, `privilege 15` missing on the `username` |
| Login refused only from some subnets | `access-class` on the VTY lines, or quiet mode of `login block-for` |
| Telnet refused, SSH works | `transport input ssh` on the lines (as intended) |
| SSH refused, Telnet works | No RSA key pair, or no domain name when the key was generated |
| Server logs show requests from the wrong address | No source interface: set `ip tacacs source-interface` or `ip radius source-interface` |
| Commands rejected after login although the user is admin | `aaa authorization commands 15` points to a server that does not authorize the command set |
| Console asks for a server account | The `default` login list applies to the console too; give the console its own list |

`show aaa servers`, `show aaa sessions`, `show users`, `show ssh` and `show login failures` cover most of these cases.

<!-- section: key-points -->
## Key points

- Levels 0 to 15; level 1 is user EXEC, level 15 privileged EXEC; `privilege exec level n command` moves a command and its shorter forms.
- Prefer `secret` with `algorithm-type scrypt` (type 9); type 7 from `service password-encryption` is reversible; type 6 needs a master key.
- `login` = line password, `login local` = local users; `transport input ssh`, `access-class 10 in` (numbered ACL), `exec-timeout` (default 10 minutes).
- `login block-for seconds attempts n within seconds` first (default delay 1 second), then `login delay` and `login quiet-mode access-class` against brute force.
- TACACS+: TCP 49, body obfuscated, separate AAA, per-command authorization. RADIUS: UDP 1812/1813, password hidden only, authentication and authorization combined.
- `aaa new-model`, servers, groups, then `aaa authentication login`, `aaa authorization exec` and `commands`, `aaa accounting ... start-stop`, applied with `login authentication` and `authorization` on lines.
- The next method is used only on error, never after a rejection; keep `local` last and a local admin account.
